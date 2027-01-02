/* Shared IT Help Desk lab widgets — evidence-upload tile and ticket-queue.
 *
 * These render pure HTML strings from plain data; each module file still
 * owns its own state (LabRuntime load/save/reset) and wires its own
 * delegated event listeners on its own root element, exactly like every
 * SOC module does. Sharing lives here only because the Module 1 and 2 lab
 * specs explicitly call for building these two interactions once instead
 * of re-building them per module (Modules 1, 2, and 12 all use one or
 * both). Every exported class name is prefixed itsw- (IT Support Widget).
 */

function itswFormatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function itswFormatTimestamp(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  } catch (_) {
    return iso;
  }
}

/* ---------- Evidence files ----------
 * A picked file is uploaded at once to the private 'lab-evidence' bucket, in
 * the lab's draft folder <track>/<user>/<module>/<lab>/<draft id>/, so it is
 * on the student's account before any sign-out and on every device. The
 * lab's saved state (module_progress.case_state) holds the draft id and each
 * file's name, size, time and path; no file bytes stay in the browser.
 * Submit inserts the attempt with the draft id, so the files become the
 * attempt's without a second upload (itsSubmitLabAttempt below). Staff can
 * read a file only once that attempt exists, and from then on nobody can
 * add, replace or delete it (20261015120000_lab_evidence_storage.sql). The
 * bucket enforces the same types and size; this check only explains a
 * refusal before anything is sent. */
const ITSW_EVIDENCE_TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
const ITSW_EVIDENCE_MAX_BYTES = 10 * 1024 * 1024;
const ITS_EVIDENCE_BUCKET = 'lab-evidence';
const ITS_ATTEMPT_RUBRIC_VERSION = 'it-support-practice-v1';
const ITS_ATTEMPT_ENGINE_VERSION = 'it-support-practice-capture-v1';

// Every evidence field's label, shared by the tiles and the faculty panel.
const ITSW_EVIDENCE_LABELS = {
  evidence1: 'Sandbox desktop screenshot',
  evidence2: 'LMS sign-in screenshot',
  evDesktop: 'Finished Windows desktop',
  evVmSettings: 'VM settings summary',
  evSnapshot: 'Snapshot list',
  evPing1: 'Ping: client → server',
  evPing2: 'Ping: server → client',
};

const itswPickedFiles = new Map(); // `${userId}|${field}` -> File not yet stored on the account
const itswEvidenceErrors = new Map(); // `${userId}|${field}` -> message

// Why a file can't be used, or '' when it can.
function itswEvidenceFileError(file) {
  if (!ITSW_EVIDENCE_TYPES[file.type]) return `“${file.name}” wasn’t added: it isn’t a PNG, JPEG or WebP image. Only PNG, JPEG or WebP up to 10 MB is accepted.`;
  if (file.size > ITSW_EVIDENCE_MAX_BYTES) return `“${file.name}” wasn’t added: it is ${itswFormatBytes(file.size)}. Only PNG, JPEG or WebP up to 10 MB is accepted.`;
  return '';
}

/* Reads a <input type="file"> change event's selected file: { file }, or
 * { error } when the file can't be used. */
function itswReadEvidenceFile(fileInput) {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return null;
  const error = itswEvidenceFileError(file);
  return error ? { error } : { file };
}

/* ---------- Draft evidence files on the account ----------
 * state.evidenceDraft[labKey] = { id, after }: the lab's draft folder id and
 * the newest attempt's completedAt when the folder was made. Once a newer
 * attempt exists the folder belongs to that attempt, so the draft stops
 * counting and the next pick starts a new folder; nothing has to be cleared
 * after Submit. itswPickedFiles holds a File only until it is stored. */
const itswUploads = new Map(); // `${userId}|${field}` -> the upload running now

// Before 2027-01-01 picked files were copied into this browser's IndexedDB.
try { if (typeof indexedDB !== 'undefined' && indexedDB) indexedDB.deleteDatabase('mnt-hdesk-evidence-drafts'); } catch (_) { /* nothing to remove */ }

function itswDraftFolder(user, labKey, state) {
  const draft = state && state.evidenceDraft && state.evidenceDraft[labKey];
  const lab = typeof LABS !== 'undefined' ? LABS.find((item) => item.key === labKey) : null;
  const attempt = itsLabAttempt(user, labKey);
  if (!user || !lab || !draft || !draft.id || draft.after !== ((attempt && attempt.completedAt) || null)) return null;
  return `${[user.trackCode, user.userId, lab.module, labKey, draft.id].join('/')}/`;
}

// The field's file is stored in the lab's current draft folder.
function itswEvidenceSaved(user, labKey, state, field) {
  const folder = itswDraftFolder(user, labKey, state);
  const file = state && state[field];
  return Boolean(folder && file && typeof file.path === 'string' && file.path.startsWith(`${folder}${field}.`));
}

// What Submit records: { id, files }, or null unless every file is stored.
function itswDraftFiles(user, labKey, state, fields) {
  if (!fields.every((field) => itswEvidenceSaved(user, labKey, state, field))) return null;
  return {
    id: state.evidenceDraft[labKey].id,
    files: fields.map((field) => ({ field, label: ITSW_EVIDENCE_LABELS[field] || field, path: state[field].path, name: state[field].name, size: state[field].size, type: state[field].type })),
  };
}

/* True when Storage holds every file Submit is about to record. A file
 * replaced or removed in another tab or on another device is missing: its
 * path is dropped from the lab's state and its tile asks for it again
 * (the caller saves the state). A failed check is not a pass. */
async function itswDraftStored(user, labKey, upload, getState) {
  try {
    const folder = upload.files[0].path.split('/').slice(0, -1).join('/');
    const { data, error } = await mntSupabase.storage.from(ITS_EVIDENCE_BUCKET).list(folder);
    if (error || !Array.isArray(data)) {
      console.error('lab evidence check failed', labKey, error);
      return false;
    }
    const names = new Set(data.map((item) => item && item.name));
    const missing = upload.files.filter((file) => !names.has(file.path.split('/').pop()));
    const state = getState();
    missing.forEach((file) => {
      if (state && state[file.field] && state[file.field].path === file.path) {
        const { path, ...rest } = state[file.field];
        state[file.field] = rest;
      }
      itswEvidenceErrors.set(`${user.userId}|${file.field}`, `“${file.name}” is no longer saved to your account. Choose it again.`);
    });
    return !missing.length;
  } catch (err) {
    console.error('lab evidence check failed', labKey, err);
    return false;
  }
}

// This student's screenshots that aren't stored on the account, for the Sign
// Out box (itsSaveSimulatorDrafts waits for the running uploads first).
function itswUnsavedEvidence(user) {
  return [...itswPickedFiles.keys()].filter((key) => key.startsWith(`${user.userId}|`))
    .map((key) => `Screenshot: ${ITSW_EVIDENCE_LABELS[key.split('|')[1]] || 'evidence file'}`);
}

/* Uploads the field's picked file into the lab's draft folder. getState
 * returns the lab's state as it is now (the page loads it again on every
 * draw), or null once that student has left. Nobody may change a stored
 * file, so a replacement is delete, then add. onChange saves the state and
 * re-renders. Resolves true once the file is stored; never rejects. */
function itswUploadEvidence(user, labKey, field, getState, onChange) {
  const key = `${user.userId}|${field}`;
  if (itswUploads.has(key)) return itswUploads.get(key);
  const file = itswPickedFiles.get(key);
  const state = getState();
  // Not while Submit runs: it is about to record the files as they are now.
  if (!file || !state || itsLabSubmitting(user, labKey)) return Promise.resolve(false);
  if (!itswDraftFolder(user, labKey, state) && typeof crypto !== 'undefined' && crypto.randomUUID) {
    const attempt = itsLabAttempt(user, labKey);
    state.evidenceDraft = { ...(state.evidenceDraft || {}), [labKey]: { id: crypto.randomUUID(), after: (attempt && attempt.completedAt) || null } };
  }
  const folder = itswDraftFolder(user, labKey, state);
  const previous = state[field];
  const meta = { name: file.name, sizeLabel: itswFormatBytes(file.size), uploadedAt: new Date().toISOString(), size: file.size, type: file.type };
  state[field] = meta; // its path is added once the file is stored
  itswEvidenceErrors.delete(key);
  const upload = (async () => {
    await null; // so itswUploads holds this upload before it can end
    const path = `${folder}${field}.${ITSW_EVIDENCE_TYPES[file.type]}`;
    let error = folder && typeof mntSupabase !== 'undefined' && mntSupabase.storage ? null : new Error('storage unavailable');
    try {
      if (!error) {
        const bucket = mntSupabase.storage.from(ITS_EVIDENCE_BUCKET);
        const old = previous && typeof previous.path === 'string' && previous.path.startsWith(folder) ? [previous.path] : [];
        ({ error } = await bucket.remove([...new Set([path, ...old])]));
        if (!error) ({ error } = await bucket.upload(path, file, { contentType: file.type, upsert: false }));
      }
    } catch (err) {
      error = err;
    }
    // Signed out meanwhile (itswWatchSignOut emptied the map): save and
    // redraw nothing, so no state is written back into the browser.
    if (itswUploads.get(key) !== upload) return false;
    itswUploads.delete(key);
    const now = getState();
    const current = Boolean(now && now[field] && now[field].uploadedAt === meta.uploadedAt && itswPickedFiles.get(key) === file);
    if (error) {
      console.error('lab evidence draft upload failed', labKey, field, error);
      if (current) itswEvidenceErrors.set(key, `“${file.name}” wasn’t saved to your account. Check your connection, then press Try Again.`);
    } else if (current) {
      now[field] = { ...meta, path };
      itswPickedFiles.delete(key);
    }
    onChange();
    return !error && current;
  })();
  itswUploads.set(key, upload);
  onChange();
  return upload;
}

/* A student's picked files leave this page's memory when they sign out. The
 * Sign Out button, the idle timeout, a session the portal no longer accepts,
 * and an expired login all end in Supabase Auth's SIGNED_OUT event, which
 * other open tabs receive too. Help Desk listens to the Auth client directly,
 * so app.js's sign-out code needs no change. */
let itswSignOutWatched = false;

function itswWatchSignOut() {
  if (itswSignOutWatched || typeof mntSupabase === 'undefined' || !mntSupabase.auth || typeof mntSupabase.auth.onAuthStateChange !== 'function') return;
  itswSignOutWatched = true;
  mntSupabase.auth.onAuthStateChange((event, session) => {
    if (event !== 'SIGNED_OUT' && !(event === 'INITIAL_SESSION' && !session)) return;
    itswPickedFiles.clear();
    itswEvidenceErrors.clear();
    itswUploads.clear();
    if (typeof itsProveResetStaffCaches === 'function') itsProveResetStaffCaches();
  });
}

itswWatchSignOut();

/* Takes a picked file for one field and uploads it (itswUploadEvidence). A
 * refused pick replaces the field's earlier file too, so the old screenshot
 * can't be submitted in its place: the field is emptied, its stored draft
 * file is removed, and the tile shows why. */
function itswTakeEvidence(user, labKey, field, picked, getState, onChange) {
  const state = getState();
  if (!user || !picked || !state) return Promise.resolve(false);
  const key = `${user.userId}|${field}`;
  // The tile's picker is off while its file is saving or the lab is submitting.
  if (itswUploads.has(key) || itsLabSubmitting(user, labKey)) return Promise.resolve(false);
  if (!picked.error && picked.file) {
    itswPickedFiles.set(key, picked.file);
    return itswUploadEvidence(user, labKey, field, getState, onChange);
  }
  const stored = itswEvidenceSaved(user, labKey, state, field) ? state[field].path : null;
  const hadFile = Boolean(state[field] || itswPickedFiles.has(key));
  itswPickedFiles.delete(key);
  state[field] = null;
  itswEvidenceErrors.set(key, `${picked.error || 'That file wasn’t added.'} ${hadFile ? 'Your earlier file was removed. ' : ''}Choose a file again.`);
  if (stored && typeof mntSupabase !== 'undefined' && mntSupabase.storage) {
    // Kept in itswUploads so the picker stays off until the removal ends: a
    // late removal could otherwise delete the next file picked for this path.
    const removal = Promise.resolve().then(() => mntSupabase.storage.from(ITS_EVIDENCE_BUCKET).remove([stored]))
      .then((res) => { if (res && res.error) console.error('lab evidence draft removal failed', labKey, field, res.error); })
      .catch((err) => console.error('lab evidence draft removal failed', labKey, field, err))
      .then(() => {
        if (itswUploads.get(key) !== removal) return false; // signed out meanwhile
        itswUploads.delete(key);
        onChange();
        return false;
      });
    itswUploads.set(key, removal);
  }
  onChange();
  return Promise.resolve(false);
}

// "Added", not "Uploaded": the file is on the student's account but the
// instructor gets it only with Submit. Files are shown as uploaded only after
// the attempt is saved (itsUploadedEvidenceHtml).
function itswEvidenceTile({ id, user, labKey, state, field, hint }) {
  const label = ITSW_EVIDENCE_LABELS[field];
  const key = user ? `${user.userId}|${field}` : '';
  const file = state && state[field];
  const error = itswEvidenceErrors.get(key) || '';
  const saving = itswUploads.has(key);
  const busy = saving || itsLabSubmitting(user, labKey);
  const saved = !saving && itswEvidenceSaved(user, labKey, state, field);
  const failed = !saving && !saved && itswPickedFiles.has(key);
  const status = saving && file
    ? `<div class="itsw-evidence-status" role="status"><i class="ri-loader-4-line" aria-hidden="true"></i><span class="itsw-evidence-file">Saving “${esc(file.name)}” to your account…</span></div>`
    : saved
      ? `<div class="itsw-evidence-status itsw-evidence-done"><i class="ri-checkbox-circle-fill" aria-hidden="true"></i><span class="itsw-evidence-file"><strong>Added</strong> — ${esc(file.name)} · ${esc(file.sizeLabel)}<time>${esc(itswFormatTimestamp(file.uploadedAt))}</time></span></div>`
    : file && !failed
      ? `<div class="itsw-evidence-status"><i class="ri-refresh-line" aria-hidden="true"></i><span class="itsw-evidence-file">Choose “${esc(file.name)}” again. It isn’t saved to your account for this submission.</span></div>`
      : `<div class="itsw-evidence-status"><i class="ri-time-line" aria-hidden="true"></i><span>Not uploaded yet</span></div>`;
  return `<div class="itsw-evidence" data-itsw-evidence="${esc(id)}">
    <div class="itsw-evidence-head"><span class="itsw-evidence-icon"><i class="ri-upload-cloud-2-line" aria-hidden="true"></i></span><div><strong>${esc(label)}</strong><p>${esc(hint)}</p></div></div>
    ${status}
    ${error ? `<p class="itsw-evidence-error" role="alert"><i class="ri-error-warning-line" aria-hidden="true"></i> ${esc(error)}</p>` : ''}
    ${failed ? `<button type="button" class="itsw-evidence-button" data-itsw-evidence-retry="${esc(id)}"><i class="ri-refresh-line" aria-hidden="true"></i> Try Again</button>` : ''}
    <label class="itsw-evidence-button${failed ? ' itsw-evidence-button-second' : ''}"${busy ? ' aria-disabled="true" style="opacity:.55;cursor:not-allowed"' : ''}><i class="ri-upload-2-line" aria-hidden="true"></i> ${saved ? 'Replace File' : 'Choose File'}<input type="file" accept="${Object.keys(ITSW_EVIDENCE_TYPES).join(',')}" data-itsw-evidence-input="${esc(id)}"${busy ? ' disabled' : ''} /></label>
    ${saved ? `<span class="itsw-evidence-open"><button type="button" class="itsw-evidence-button itsw-evidence-button-second" data-its-evidence-open="${esc(file.path)}"><i class="ri-external-link-line" aria-hidden="true"></i> Open File</button> <span data-its-evidence-open-status></span></span>` : ''}
  </div>`;
}

function itswTicketListItem(ticket, isActive, isAnswered) {
  return `<button type="button" class="itsw-ticket-item ${isActive ? 'itsw-ticket-active' : ''}" data-itsw-ticket-select="${esc(ticket.id)}" role="listitem" aria-current="${isActive}">
    <span class="itsw-ticket-num">${esc(ticket.id)}</span>
    <span class="itsw-ticket-item-body"><strong>${esc(ticket.from)}</strong><small>${esc(ticket.message)}</small></span>
    ${isAnswered ? '<i class="ri-checkbox-circle-fill itsw-ticket-done" aria-label="Answered"></i>' : ''}
  </button>`;
}

/* config: { tickets, activeId, responses (id -> {priority?, category, firstStep, decision, reasoning}),
 *   categoryOptions: [{value, label}], showPriority?: boolean, priorityCount?: number,
 *   locked?: boolean (answer fields disabled; tickets can still be opened) } */
function itswTicketQueue(config) {
  const { tickets, activeId, responses, categoryOptions, showPriority, priorityCount, locked } = config;
  const off = locked ? ' disabled' : '';
  const ticket = tickets.find((item) => item.id === activeId) || tickets[0];
  const response = responses[ticket.id] || {};
  return `<div class="itsw-tickets">
    <div class="itsw-ticket-list" role="list" aria-label="Ticket queue">
      ${tickets.map((item) => itswTicketListItem(item, item.id === ticket.id, Boolean(responses[item.id] && responses[item.id].decision))).join('')}
    </div>
    <div class="itsw-ticket-body">
      <div class="itsw-ticket-detail">
        <div class="itsw-ticket-meta"><span>${esc(ticket.id)}</span>${ticket.tag ? `<span>${esc(ticket.tag)}</span>` : ''}</div>
        <p class="itsw-ticket-message">&ldquo;${esc(ticket.message)}&rdquo;</p>
        <p class="itsw-ticket-from">&mdash; ${esc(ticket.from)}</p>
      </div>
      <form class="itsw-ticket-form" data-itsw-ticket-form="${esc(ticket.id)}">
        ${showPriority ? `<label>Priority rank (1 = work first)
          <select name="priority" data-itsw-field="priority"${off}>
            <option value="">Choose a rank&hellip;</option>
            ${Array.from({ length: priorityCount || tickets.length }, (_, i) => i + 1).map((n) => `<option value="${n}" ${Number(response.priority) === n ? 'selected' : ''}>${n}</option>`).join('')}
          </select>
        </label>` : ''}
        <label>Category
          <select name="category" data-itsw-field="category"${off}>
            <option value="">Choose a category&hellip;</option>
            ${categoryOptions.map((opt) => `<option value="${esc(opt.value)}" ${response.category === opt.value ? 'selected' : ''}>${esc(opt.label)}</option>`).join('')}
          </select>
        </label>
        <label>First diagnostic step
          <textarea name="firstStep" data-itsw-field="firstStep" rows="2"${off} placeholder="What’s the first thing you’d check or ask?">${esc(response.firstStep || '')}</textarea>
        </label>
        <div class="itsw-ticket-decision" role="radiogroup" aria-label="Resolve or escalate">
          <label><input type="radio" name="decision" value="resolve" data-itsw-field="decision"${off} ${response.decision === 'resolve' ? 'checked' : ''} /> Resolve</label>
          <label><input type="radio" name="decision" value="escalate" data-itsw-field="decision"${off} ${response.decision === 'escalate' ? 'checked' : ''} /> Escalate</label>
        </div>
        <label>Reasoning
          <textarea name="reasoning" data-itsw-field="reasoning" rows="2"${off} placeholder="Why that category and that call?">${esc(response.reasoning || '')}</textarea>
        </label>
      </form>
    </div>
  </div>`;
}

/* ---------- Returned for revision (every Help Desk module) ----------
 * Faculty "send back" marks a lab's newest attempt redo_requested. At sign-in
 * the portal loads each lab's newest attempt into user.latestLabAttemptByKey
 * and the instructor's notes into user.openLabRedoFeedbackByLabKey; these
 * helpers read only those. A returned lab takes exactly one new attempt:
 * itsSubmitLabAttempt() mirrors the database's one-pending rule
 * (20261005210000_one_pending_prove_it_submission.sql) and answers false to a
 * repeat call while the first save is still in flight; a repeat walkthrough
 * Finish gets the first save's answer instead (itsSubmitWalkthroughLabs). */

function itsLabAttempt(user, labKey) {
  return ((user && user.latestLabAttemptByKey) || {})[labKey] || null;
}

// The newest attempt was returned with a critical error (loaded at sign-in
// with its grade, or by itsProveRefreshAttempt).
function itsLabCritical(user, labKey) {
  return itsLabReturned(user, labKey) && itsLabAttempt(user, labKey).criticalError === true;
}

// After an await: true only while the student the work started for is still
// the one signed in, so a late save never points the page at the wrong account.
async function itsStillSignedIn(user) {
  const now = typeof currentUser === 'function' ? await currentUser() : null;
  return Boolean(user && now && now.userId === user.userId);
}

function itsLabReturned(user, labKey) {
  const attempt = itsLabAttempt(user, labKey);
  return !!(attempt && attempt.completedAt && !attempt.supersededAt && attempt.redoRequested === true);
}

// A lab takes a new attempt only when it has none yet or its newest was
// returned; while one waits on faculty, or once approved, the database
// refuses the insert anyway.
function itsLabAcceptsAttempt(user, labKey) {
  const attempt = itsLabAttempt(user, labKey);
  return !attempt || !attempt.completedAt || !!attempt.supersededAt || attempt.redoRequested === true;
}

function itsLabTitle(labKey) {
  const lab = typeof LABS !== 'undefined' ? LABS.find((item) => item.key === labKey) : null;
  return lab ? lab.title : labKey;
}

/* This student's simulator work that exists only in this browser. The keys
 * and flags are the simulator's own: prove.editedAt (hdProveEdited, removed
 * once the server has the attempt), practiceSaved (hdPracticeReport) and the
 * virtual machines' .unsynced mark, all in ui/helpdesk.js, and the guided
 * lab's in-progress record (RESUME_KEY in ui/coach.js). An opened, untouched
 * practice set counts: an extra question is better than lost work. */
const ITS_SIM_STATE_KEY = 'defender-lab.helpdesk.state.v1';
const ITS_COACH_RESUME_KEY = 'mnt.coach.resume';
const ITS_COACH_ID = /^hd-m(\d\d)(-[a-z]+)?$/;

function itsReadStored(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (_) { return null; }
}

// Coach hd-mNN (and hd-mNN-vm, ...) belongs to module its-NN.
function itsCoachModuleKey(coachId) {
  const match = ITS_COACH_ID.exec(coachId || '');
  return match ? `its-${match[1]}` : '';
}

function itsSimulatorDrafts(user) {
  const own = itsOwnStudentIds(user);
  const program = PROGRAMS.find((item) => item.slug === 'it-support');
  const numberOf = (moduleKey) => program.modules[moduleKey]?.number || 0;
  const found = [];
  Object.keys(localStorage).forEach((key) => {
    const match = /^defender-lab\.helpdesk\.(prove|practice|vm)\.v1\.([^.]+)\.([^.]+)(\.unsynced)?$/.exec(key);
    if (!match || !own.includes(match[3])) return;
    const [, kind, moduleKey, , unsynced] = match;
    if (kind === 'vm' ? !unsynced : unsynced) return;
    const base = unsynced ? key.slice(0, -unsynced.length) : key;
    const draft = itsReadStored(base);
    if (kind === 'prove' && !(draft && draft.prove && draft.prove.editedAt)) return;
    if (kind === 'practice' && (!draft || draft.practiceSaved === true)) return;
    const number = numberOf(moduleKey);
    const name = { prove: 'Prove It', practice: 'Practice Tickets', vm: 'Virtual Machine Lab' }[kind];
    found.push({ kind, moduleKey, number, key: base, raw: localStorage.getItem(base), draft, label: number ? `Module ${number} ${name}` : name });
  });
  found.sort((a, b) => a.number - b.number);
  // The in-progress record outlives a sign-out; the work itself (state.v1)
  // doesn't. An older launch's record names no student.
  const resume = itsReadStored(ITS_COACH_RESUME_KEY);
  const state = localStorage.getItem(ITS_SIM_STATE_KEY);
  if (resume && (!resume.student || own.includes(resume.student)) && state) {
    found.push({ kind: 'guided', moduleKey: itsCoachModuleKey(resume.id), raw: JSON.stringify({ id: resume.id, step: resume.step, state }), label: 'Guided Lab' });
  }
  return found;
}

// The drafts' labels, for the Sign Out warning.
function itsUnsubmittedSimulatorWork(user) {
  return itsSimulatorDrafts(user).map((item) => item.label);
}

/* ---------- Simulator drafts saved to the account ----------
 * Signing out deletes the drafts from the browser, so they are first copied to
 * module_progress.case_state and written back at the next sign-in, on any
 * device: case_state[module]['hdesk-sim-drafts'] = { labId, prove?,
 * practice?, practiceAt?, guided?, guidedAt? }, each draft the simulator's own
 * JSON text. A time is when the simulator was last used in the browser that
 * saved that kind (a Prove It draft has its own editedAt). The row is
 * student-writable, so what comes back is checked like any stored draft.
 * Virtual machines go to the account slot they already have. */
const ITS_SIM_DRAFTS_ID = 'hdesk-sim-drafts';
// Untouched drafts measure up to 115,000 characters (2027-01-01).
const ITS_SIM_DRAFT_MAX_CHARS = 512 * 1024;
const ITS_SIM_SAVE_MS = 8000;
let itsSimSave = null;

function itsSavedDrafts(user, moduleKey) {
  return user.remoteCaseState?.[moduleKey]?.[ITS_SIM_DRAFTS_ID] || null;
}

// persistModuleCaseState leaves the session's older copy of a slot in place.
function itsRememberCaseState(user, moduleKey, id, value) {
  const all = user.remoteCaseState || {};
  user.remoteCaseState = { ...all, [moduleKey]: { ...all[moduleKey], [id]: value } };
}

// A stored draft's text as the object the simulator would load, or null.
function itsParseDraft(raw) {
  if (typeof raw !== 'string' || raw.length > ITS_SIM_DRAFT_MAX_CHARS) return null;
  try {
    const draft = JSON.parse(raw);
    return draft && draft.version === 1 && Array.isArray(draft.tickets) ? draft : null;
  } catch (_) { return null; }
}

function itsProveEditedAt(raw) {
  const at = Date.parse(itsParseDraft(raw)?.prove?.editedAt);
  return Number.isNaN(at) ? 0 : at;
}

function itsProveLabKey(moduleKey) {
  const rubrics = typeof HDESK_PROVE_RUBRICS !== 'undefined' ? HDESK_PROVE_RUBRICS : {};
  return Object.keys(rubrics).find((labKey) => rubrics[labKey].moduleKey === moduleKey) || '';
}

// An attempt sent after the draft's last edit already holds that work.
function itsProveSubmittedSince(user, moduleKey, raw) {
  const completedAt = itsLabAttempt(user, itsProveLabKey(moduleKey))?.completedAt;
  return !!completedAt && Date.parse(completedAt) >= itsProveEditedAt(raw);
}

// Practice and guided drafts have no time of their own, so this browser's last
// simulator activity stands in (noted about once a minute; 0 when none).
function itsSimulatorUsedAt() {
  return Number(localStorage.getItem(SIMULATOR_ACTIVITY_KEY)) || 0;
}
function itsUsedSince(at) {
  return itsSimulatorUsedAt() + 60000 > (Date.parse(at) || 0);
}

// Set when a sign-in with no local drafts could not read the saved copies: a
// practice or guided draft made after that may be a fresh start, so it doesn't
// replace a saved one.
function itsDraftsUnreadKey(user) {
  return `defender-lab.helpdesk.drafts-unread.${LabRuntime.anonymousStudentId(user)}`;
}

// row: the module's case_state as the server holds it now.
async function itsSaveVmDraft(user, item, row) {
  const vm = itsCleanVmState(item.draft);
  if (!vm || item.moduleKey !== 'its-02') return false;
  const slot = row[ITS02_VM_STATE_ID];
  const serverAt = slot?.vm?.savedAt;
  // The simulator's own rule at launch: the newer save wins.
  if (serverAt && !(vm.savedAt > serverAt)) return true;
  const state = { ...LabRuntime.load(ITS02_VM_STATE_ID, user, { vm: null }), ...slot, vm, savedAt: new Date().toISOString() };
  if (!(await persistModuleCaseState(user, item.moduleKey, ITS02_VM_STATE_ID, state))) return false;
  itsRememberCaseState(user, item.moduleKey, ITS02_VM_STATE_ID, state);
  if (localStorage.getItem(`${item.key}.unsynced`) === item.draft.savedAt) localStorage.removeItem(`${item.key}.unsynced`);
  return true;
}

// One write per module: what is already saved, plus this browser's drafts,
// less work this browser shows as finished. A draft that is only missing here
// stays saved (it may be another device's).
async function itsSaveModuleDrafts(user, moduleKey, items, unsaved, row) {
  const mine = items.filter((item) => item.moduleKey === moduleKey);
  for (const item of mine.filter((entry) => entry.kind === 'vm')) {
    if (await itsSaveVmDraft(user, item, row)) unsaved.delete(item);
  }
  const saved = row[ITS_SIM_DRAFTS_ID] || {};
  const unread = localStorage.getItem(itsDraftsUnreadKey(user)) !== null;
  const next = { ...saved, labId: ITS_SIM_DRAFTS_ID };
  const own = itsOwnStudentIds(user);
  const local = (kind) => own.map((id) => itsReadStored(`defender-lab.helpdesk.${kind}.v1.${moduleKey}.${id}`)).filter(Boolean);
  if (next.prove && itsProveSubmittedSince(user, moduleKey, next.prove)) delete next.prove;
  if (next.practice && !unread && itsUsedSince(saved.practiceAt) && local('practice').some((draft) => draft.practiceSaved === true)) delete next.practice;
  // Finished or reset: the shift is still here without its in-progress record.
  // Another module's guided lab: the browser holds only one.
  const guided = items.find((item) => item.kind === 'guided');
  if (next.guided && !unread && itsUsedSince(saved.guidedAt) && (guided ? guided.moduleKey && guided.moduleKey !== moduleKey
    : localStorage.getItem(ITS_SIM_STATE_KEY) && !localStorage.getItem(ITS_COACH_RESUME_KEY))) delete next.guided;
  const writing = [];
  const current = LabRuntime.anonymousStudentId(user);
  mine.filter((item) => item.kind !== 'vm')
    // Saved under both an older and the current id: the current one wins.
    .sort((a, b) => Number(String(a.key).endsWith(current)) - Number(String(b.key).endsWith(current)))
    .forEach((item) => {
      const { kind, raw } = item;
      if (raw.length > ITS_SIM_DRAFT_MAX_CHARS) return;
      // A newer copy saved from another device is kept, and counts as saved.
      let keep = false;
      if (kind === 'prove') keep = itsProveEditedAt(saved.prove) > itsProveEditedAt(raw);
      else if (saved[kind] && saved[kind] !== raw) {
        if (unread) return;
        keep = !itsUsedSince(saved[`${kind}At`]);
      }
      writing.push(item);
      if (keep || next[kind] === raw) return;
      next[kind] = raw;
      if (kind !== 'prove') next[`${kind}At`] = new Date(itsSimulatorUsedAt()).toISOString();
    });
  if (['prove', 'practice', 'guided'].some((kind) => next[kind] !== saved[kind])) {
    if (!(await persistModuleCaseState(user, moduleKey, ITS_SIM_DRAFTS_ID, next))) return;
    itsRememberCaseState(user, moduleKey, ITS_SIM_DRAFTS_ID, next);
  }
  writing.forEach((item) => unsaved.delete(item));
}

/* Resolves to the labels of the drafts that did not reach the account within
 * the time limit; empty means everything landed. Never rejects. */
function itsSaveSimulatorDrafts(user) {
  if (itsSimSave && itsSimSave.userId === user.userId) return itsSimSave.done;
  const done = (async () => {
    let items = [];
    let unsaved = new Set();
    let giveUp;
    try {
      items = itsSimulatorDrafts(user);
      unsaved = new Set(items);
      if (user.trackCode === 'HDESK' && !user.isAdmin && !user.isInstructor) {
        const modules = Object.keys(PROGRAMS.find((item) => item.slug === 'it-support').modules);
        const work = (async () => {
          // Screenshots still uploading first: each saves its path when it ends.
          await Promise.all([...itswUploads.values()]);
          await settlePendingCaseStateWrites();
          if (!items.length && !modules.some((moduleKey) => itsSavedDrafts(user, moduleKey))) return;
          // The server's rows, not this session's copy: another device may have
          // saved since sign-in, and a failed VM save still shows in the copy.
          const { data, error } = await mntSupabase.from('module_progress')
            .select('module_key, case_state').eq('user_id', user.userId).eq('track_code', user.trackCode);
          if (error) { console.error('saving simulator drafts: case_state read failed', error); return; }
          const rows = Object.fromEntries((data || []).map((row) => [row.module_key, row.case_state || {}]));
          await Promise.all(modules.map((moduleKey) => itsSaveModuleDrafts(user, moduleKey, items, unsaved, rows[moduleKey] || {})));
        })();
        await Promise.race([work, new Promise((resolve) => { giveUp = setTimeout(resolve, ITS_SIM_SAVE_MS); })]);
      }
    } catch (err) {
      console.error('saving simulator drafts failed', err);
    } finally {
      clearTimeout(giveUp);
    }
    return items.filter((item) => unsaved.has(item)).map((item) => item.label).concat(itswUnsavedEvidence(user));
  })().finally(() => { itsSimSave = null; });
  itsSimSave = { userId: user.userId, done };
  return done;
}

// A recorded submit, practice completion or finished walkthrough: its saved
// draft must not come back on another device. Only that kind is removed from
// the server's slot, which another device may have changed since sign-in.
async function itsForgetSavedDraft(user, moduleKey, source) {
  const kind = { [ITS_PROVE_SUBMIT]: 'prove', 'mnt-practice-complete': 'practice', 'mnt-coach-complete': 'guided' }[source];
  if (!kind) return;
  try {
    const { data, error } = await mntSupabase.from('module_progress').select('case_state')
      .eq('user_id', user.userId).eq('track_code', user.trackCode).eq('module_key', moduleKey).maybeSingle();
    if (error) { console.error('clearing a saved simulator draft: read failed', moduleKey, error); return; }
    const saved = data?.case_state?.[ITS_SIM_DRAFTS_ID];
    if (!saved || !saved[kind]) return;
    const next = { ...saved };
    delete next[kind];
    // First, so the write's merge with the session copy can't bring it back.
    itsRememberCaseState(user, moduleKey, ITS_SIM_DRAFTS_ID, next);
    await persistModuleCaseState(user, moduleKey, ITS_SIM_DRAFTS_ID, next);
  } catch (err) { console.error('clearing a saved simulator draft failed', moduleKey, err); }
}

/* At sign-in: write each saved draft back where this browser has none, or an
 * older one. */
function itsRestoreSimulatorDrafts(user) {
  const student = LabRuntime.anonymousStudentId(user);
  // Only an empty browser can go on to hold a fresh start that hides a saved copy.
  if (!itsSimulatorDrafts(user).length) {
    if (user.caseStateLoaded === false) localStorage.setItem(itsDraftsUnreadKey(user), '1');
    else localStorage.removeItem(itsDraftsUnreadKey(user));
  }
  const guided = [];
  Object.keys(PROGRAMS.find((item) => item.slug === 'it-support').modules).forEach((moduleKey) => {
    const saved = itsSavedDrafts(user, moduleKey);
    if (!saved) return;
    if (saved.guided) guided.push({ moduleKey, at: String(saved.guidedAt || ''), raw: saved.guided });
    const key = (kind) => `defender-lab.helpdesk.${kind}.v1.${moduleKey}.${student}`;
    const prove = itsParseDraft(saved.prove);
    const labKey = itsProveLabKey(moduleKey);
    // Without the attempts, there is no telling whether the lab still takes one.
    if (prove && prove.mode === 'prove' && prove.moduleKey === moduleKey && itsProveEditedAt(saved.prove)
      && labKey && user.labAttemptsLoaded && itsLabAcceptsAttempt(user, labKey) && !itsProveSubmittedSince(user, moduleKey, saved.prove)) {
      const local = itsReadStored(key('prove'));
      if (!local || (!local.prove?.waiting && (Date.parse(local.prove?.editedAt) || 0) < itsProveEditedAt(saved.prove))) localStorage.setItem(key('prove'), saved.prove);
    }
    const practice = itsParseDraft(saved.practice);
    if (practice && practice.mode !== 'prove' && practice.practiceSet === moduleKey
      && (localStorage.getItem(key('practice')) === null || !itsUsedSince(saved.practiceAt))) {
      localStorage.setItem(key('practice'), saved.practice);
    }
  });
  // One slot in the browser: the newest guided lab.
  const newest = guided.sort((a, b) => b.at.localeCompare(a.at))[0];
  if (!newest || (localStorage.getItem(ITS_SIM_STATE_KEY) !== null && itsUsedSince(newest.at))) return;
  let record = null;
  try { record = JSON.parse(newest.raw); } catch (_) { return; }
  const state = itsParseDraft(record?.state);
  if (!state || state.mode === 'prove' || state.practiceSet || itsCoachModuleKey(record.id) !== newest.moduleKey) return;
  localStorage.setItem(ITS_SIM_STATE_KEY, record.state);
  localStorage.setItem(ITS_COACH_RESUME_KEY, JSON.stringify({ id: record.id, step: Number(record.step) || 0, student }));
}

const itsLabSubmissionsInFlight = new Set();

/* Back from the simulator: once a lab's save has worked, scroll the module
 * page to the next lab and say what happened. The message stays until closed,
 * because this tab is behind the simulator when the save lands. "Next" is the
 * lab after the one whose button was last used; unknown after a reload. */
// By kind (coach, practice, prove), so opening a second lab can't make the
// first one's save name it as done.
const itsLaunchedSections = {};
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('click', (event) => {
    // Simulator launch links only, so another click can't change which lab it was.
    const launch = event.target.closest && event.target.closest('a[href*="?coach="], a[href*="?practice="], a[href*="?prove="]');
    const section = launch && launch.closest('.its01-lab-section');
    if (section) itsLaunchedSections[/\?(coach|practice|prove)=/.exec(launch.getAttribute('href'))[1]] = section.id;
  }, true);
  window.addEventListener('hashchange', () => itsCloseToast());
}
function itsCloseToast() {
  const old = typeof document !== 'undefined' && document.querySelector && document.querySelector('[data-its-toast]');
  if (old) old.remove();
}
function itsReturnMessage(source, doneTitle, nextTitle) {
  if (source === ITS_PROVE_SUBMIT) return 'Prove It submitted. Your instructor reviews within 24 hours, not counting weekends and holidays.';
  const done = `${doneTitle || 'Lab'} ${source === 'mnt-practice-complete' ? 'complete (not graded)' : 'complete'}.`;
  return nextTitle ? `${done} Next: ${nextTitle}` : done;
}
function itsAnnounceLabReturn(source) {
  if (typeof document === 'undefined' || !document.querySelectorAll) return;
  // The caller re-renders after a save and render() is async, so wait until the
  // lab sections are on the page and have stayed the same nodes for a moment.
  let seen = null;
  let tries = 0;
  const settle = () => {
    const sections = [...document.querySelectorAll('.its01-lab-section')];
    if (!sections.length || sections[0] !== seen) {
      seen = sections[0] || null;
      if (++tries < 20) setTimeout(settle, 500);
      return;
    }
    const title = (section) => ((section && document.getElementById(`${section.id}-title`)) || {}).textContent || '';
    const kind = source === ITS_PROVE_SUBMIT ? 'prove' : source === 'mnt-practice-complete' ? 'practice' : 'coach';
    const index = sections.findIndex((section) => section.id === itsLaunchedSections[kind]);
    const done = sections[index];
    const next = done && source !== ITS_PROVE_SUBMIT ? sections[index + 1] : null;
    const target = next || done;
    if (target) target.scrollIntoView({ block: 'start' });
    itsCloseToast();
    const toast = document.createElement('div');
    toast.className = 'its-toast';
    toast.setAttribute('data-its-toast', '');
    toast.innerHTML = '<p role="status"></p><button type="button" aria-label="Close message">×</button>';
    document.body.appendChild(toast);
    toast.querySelector('button').addEventListener('click', itsCloseToast);
    // Filled after it is on the page, so screen readers announce it.
    setTimeout(() => { toast.querySelector('p').textContent = itsReturnMessage(source, title(done).trim(), title(next).trim()); }, 50);
  };
  setTimeout(settle, 500);
}

/* evidence: { getState, fields } for an evidence lab. Its files are already
 * in the lab's draft folder (itswUploadEvidence), so nothing is uploaded
 * here: once Storage confirms every file is there (itswDraftStored), the
 * attempt is inserted with that folder's id. If the insert is refused the
 * files stay as the draft, for another try. */
function itsSubmitLabAttempt(user, moduleKey, labKey, fields, evidence = null) {
  if (!user || typeof recordLabAttempt !== 'function') return Promise.resolve(false);
  const inFlightKey = `${user.userId}|${labKey}`;
  if (itsLabSubmissionsInFlight.has(inFlightKey) || !itsLabAcceptsAttempt(user, labKey)) return Promise.resolve(false);
  const upload = evidence ? itswDraftFiles(user, labKey, evidence.getState(), evidence.fields) : null;
  if (evidence && !upload) return Promise.resolve(false);
  itsLabSubmissionsInFlight.add(inFlightKey);
  // Help Desk defaults; a caller's own versions (the capstone's) win.
  const attemptMetadata = { rubricVersion: ITS_ATTEMPT_RUBRIC_VERSION, scoringEngineVersion: ITS_ATTEMPT_ENGINE_VERSION };
  const send = !upload
    ? recordLabAttempt(user, labKey, { ...attemptMetadata, ...fields })
    : itswDraftStored(user, labKey, upload, evidence.getState)
      .then((stored) => stored && recordLabAttempt(user, labKey, { ...attemptMetadata, ...fields, id: upload.id, result: { ...(fields.result || {}), evidence_files: upload.files } }))
      .then((saved) => {
        if (saved) itsUploadedEvidence.set(inFlightKey, upload.files);
        return saved;
      });
  return send
    .then((saved) => {
      if (saved && fields.state === 'complete') {
        // The new attempt is now the newest one: waiting on faculty.
        user.latestLabAttemptByKey = { ...(user.latestLabAttemptByKey || {}), [labKey]: { completedAt: new Date().toISOString(), reviewedAt: null, redoRequested: false, supersededAt: null } };
        if (user.openLabRedoFeedbackByLabKey) delete user.openLabRedoFeedbackByLabKey[labKey];
        const open = user.openLabRedosByModuleKey && user.openLabRedosByModuleKey[moduleKey];
        if (open && open.labKey === labKey) delete user.openLabRedosByModuleKey[moduleKey];
      }
      const source = saved && fields.result && fields.result.source;
      if (source) {
        itsForgetSavedDraft(user, moduleKey, source);
        itsAnnounceLabReturn(source);
      }
      return saved;
    })
    .finally(() => itsLabSubmissionsInFlight.delete(inFlightKey));
}

// Files saved with an attempt on this page load, shown under the lab's status.
const itsUploadedEvidence = new Map(); // `${userId}|${labKey}` -> evidence_files

function itsUploadedEvidenceHtml(user, labKey) {
  const files = user ? itsUploadedEvidence.get(`${user.userId}|${labKey}`) : null;
  if (!files || !itsLabSubmitted(user, labKey)) return '';
  return `<ul class="itsw-uploaded" data-its-uploaded="${esc(labKey)}">${files.map((file) => `<li><i class="ri-checkbox-circle-fill" aria-hidden="true"></i> <strong>Uploaded</strong> — ${esc(file.label)}: ${esc(file.name)} · ${esc(itswFormatBytes(file.size))}</li>`).join('')}</ul>`;
}

// A guided walkthrough finished: submit each of its labs that can take an
// attempt (never submitted, or returned). Waiting/approved labs send nothing.
// Resolves true when the portal has the work: every lab that could take an
// attempt saved one (a lab already waiting or approved has nothing to save).
// A repeat Finish while a lab's save still runs (the simulator stops waiting
// after 8 seconds) gets that save's own answer, never a second attempt.
const itsWalkthroughSaves = new Map(); // `${userId}|${labKey}` -> the running save
// parts (2026-12-27): the ticket ids this finish completed, for labs that have
// more than one part (Module 12's gate reads result.parts).
function itsSubmitWalkthroughLabs(user, moduleKey, labKeys, work = null, parts = null) {
  const accepting = labKeys.map((labKey) => itsLabAcceptsAttempt(user, labKey));
  return Promise.all(labKeys.map((labKey) => {
    const key = `${user.userId}|${labKey}`;
    if (itsWalkthroughSaves.has(key)) return itsWalkthroughSaves.get(key);
    const save = itsSubmitLabAttempt(user, moduleKey, labKey, {
      state: 'complete', result: { source: 'mnt-coach-complete', ...(work ? { work } : {}), ...(parts ? { parts } : {}) },
    }).finally(() => itsWalkthroughSaves.delete(key));
    itsWalkthroughSaves.set(key, save);
    return save;
  })).then((saved) => saved.every((ok, i) => ok === true || !accepting[i]));
}

// The simulator keeps a finished walkthrough's work until this page confirms
// it was saved (ui/coach.js finishWithReceipt), so every completion message
// gets an answer: saved, or not (signed out, wrong student, or the save
// failed). `reason` lets the simulator say which.
function itsConfirmCoachReceipt(event, saved, reason) {
  if (!event.source || typeof event.source.postMessage !== 'function') return;
  event.source.postMessage({ type: 'mnt-coach-received', id: event.data.id, nonce: event.data.nonce, saved: saved === true, ...(reason ? { reason } : {}) }, event.origin);
}

// Every anonymous id this student may be saved under: the current one and,
// where LabRuntime knows it, the older one still in open links and storage.
function itsOwnStudentIds(user) {
  return typeof LabRuntime.studentIdsFor === 'function' ? LabRuntime.studentIdsFor(user) : [LabRuntime.anonymousStudentId(user)];
}

// Finished work belongs to the student whose launch link opened it (the
// anonymous id it carried). Saving it for whoever is signed in now could
// credit another student, so a missing or different id saves nothing.
// Returns null when the id is one of the student's own, else the reason to send back.
function itsCoachStudentMismatch(event, user) {
  const student = event.data && typeof event.data.student === 'string' ? event.data.student : '';
  if (!student) return 'no-student';
  return itsOwnStudentIds(user).includes(student) ? null : 'other-student';
}

// The walkthrough link names the student by the anonymous id (a hash, never
// the email), so the simulator resumes an unfinished lab only for the same
// student on a shared browser.
function itsCoachLaunchHref(coachId, user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?coach=${encodeURIComponent(coachId)}&restart=1&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}

// HD-2101's investigation (Module 1 Practice It, ui/helpdesk.js
// hdM01Investigation): outcomes, how they were reached and the command/action
// log in the Prove It event shape. Known fields only, every value bounded.
const ITS_INVESTIGATION_OUTCOMES = ['identityVerified', 'sourceFound', 'taskInspected', 'credentialFixed', 'unlockedAfterFix', 'verified', 'noteComplete'];
const ITS_INVESTIGATION_EVENTS = ['command_run', 'evidence_opened', 'identity_checked', 'account_unlocked', 'task_run', 'task_credential_updated', 'verified', 'hint_shown', 'event_filter'];
const ITS_INVESTIGATION_EVENT_TEXT = { at: 40, command: 200, computer: 24, result: 200, source: 40, label: 120, choice: 20, via: 60, trigger: 40, task: 60, clock: 12, credential: 12, outcome: 30 };
function itsCleanInvestigation(input) {
  if (!input || typeof input !== 'object' || input.version !== 1 || input.ticketId !== 'HD-2101') return null;
  const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
  const list = (value, max, size) => Array.isArray(value) ? value.slice(0, max).map((item) => text(item, size)).filter(Boolean) : [];
  const count = (value) => Number.isInteger(value) && value >= 0 ? Math.min(value, 999) : 0;
  const outcomes = {};
  ITS_INVESTIGATION_OUTCOMES.forEach((key) => { outcomes[key] = input.outcomes && input.outcomes[key] === true; });
  const identity = input.identity && typeof input.identity === 'object' ? input.identity : {};
  const end = input.end && typeof input.end === 'object' ? input.end : {};
  const events = Array.isArray(input.events) ? input.events.slice(-80).filter((event) => event && ITS_INVESTIGATION_EVENTS.includes(event.type)).map((event) => {
    const clean = { type: event.type };
    Object.entries(ITS_INVESTIGATION_EVENT_TEXT).forEach(([key, max]) => { if (typeof event[key] === 'string') clean[key] = event[key].slice(0, max); });
    if (typeof event.relocked === 'boolean') clean.relocked = event.relocked;
    if (Number.isInteger(event.level)) clean.level = Math.min(Math.max(event.level, 0), 9);
    return clean;
  }) : [];
  return {
    version: 1, ticketId: 'HD-2101', outcomes,
    sourceFoundVia: list(input.sourceFoundVia, 4, 80),
    identity: { choice: text(identity.choice, 20), tries: list(identity.tries, 10, 20) },
    credentialFixedBy: text(input.credentialFixedBy, 40), credentialFixedAt: text(input.credentialFixedAt, 12),
    unlocks: Array.isArray(input.unlocks) ? input.unlocks.slice(0, 20).map((unlock) => ({
      at: text(unlock && unlock.at, 12), credentialCurrent: Boolean(unlock && unlock.credentialCurrent === true), via: text(unlock && unlock.via, 40),
    })) : [],
    relocks: count(input.relocks), verifiedBy: text(input.verifiedBy, 80), verifiedAt: text(input.verifiedAt, 12),
    passwordTyped: input.passwordTyped === true, passwordWritten: input.passwordWritten === true, hintsUsed: count(input.hintsUsed),
    end: { accountLocked: end.accountLocked === true, taskCredential: ['current', 'old'].includes(end.taskCredential) ? end.taskCredential : '', taskLastResult: text(end.taskLastResult, 16) },
    events,
  };
}

// A console ticket's work (Module 1 Guided Lab 1, HD-2150; ui/helpdesk.js
// hdConsoleProgress): how the caller was verified, the unlock, the chat, the
// KB searches and what the ticket still lacked. Known fields only, bounded.
const ITS_CONSOLE_OUTCOMES = ['verified', 'unlocked', 'confirmed', 'comment', 'note', 'code'];
function itsCleanConsoleWork(input) {
  if (!input || typeof input !== 'object') return null;
  const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
  const list = (value, max, size) => Array.isArray(value) ? value.slice(-max).map((item) => text(item, size)).filter(Boolean) : [];
  const count = (value) => Number.isInteger(value) && value >= 0 ? Math.min(value, 999) : 0;
  const verification = input.verification && typeof input.verification === 'object' ? input.verification : {};
  const outcomes = input.outcomes && typeof input.outcomes === 'object' ? input.outcomes : null;
  return {
    kbSearches: list(input.kbSearches, 10, 80), kbOpened: list(input.kbOpened, 10, 16), chatAsked: list(input.chatAsked, 12, 24),
    verification: { choice: text(verification.choice, 24), tries: list(verification.tries, 10, 24), passed: verification.passed === true, criticalErrors: list(verification.criticalErrors, 5, 24) },
    accountUnlocked: input.accountUnlocked === true, unlocks: count(input.unlocks),
    comments: count(input.comments), lastCommentJargon: list(input.lastCommentJargon, 10, 40), commentRepeatLine: input.commentRepeatLine === true,
    noteMissing: list(input.noteMissing, 6, 24), resolutionCode: text(input.resolutionCode, 60),
    passwordWritten: input.passwordWritten === true, passwordAsked: input.passwordAsked === true,
    outcomes: outcomes ? Object.fromEntries(ITS_CONSOLE_OUTCOMES.map((key) => [key, outcomes[key] === true])) : null,
    ...itsCleanMatrixWork(input),
    ...itsCleanCommsWork(input),
    ...itsCleanAssetsWork(input),
  };
}
// Module 2 (key its-10) asset and request-tool work (ui/helpdesk.js
// hdToolsProgress, 2026-12-28): asset changes, checklist, purchase request and
// tasks. Each key only when the ticket sent it, so older work keeps its shape.
function itsCleanAssetsWork(input) {
  const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
  const list = (value, max, size) => Array.isArray(value) ? value.slice(-max).map((item) => text(item, size)).filter(Boolean) : [];
  const object = (value) => value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  const rows = (value, max) => Array.isArray(value) ? value.slice(-max).filter((row) => object(row)) : [];
  const count = (value) => Number.isInteger(value) && value >= 0 ? Math.min(value, 9999) : 0;
  const pairs = (value, size) => Object.fromEntries(Object.entries(object(value) || {}).slice(0, 8).map(([key, item]) => [key.slice(0, 24), text(item, size)]));
  const out = {};
  const assets = object(input.assets);
  if (assets) {
    out.assets = {
      opened: list(assets.opened, 12, 40),
      records: rows(assets.records, 12).map((row) => ({ id: text(row.id, 40), assignedTo: text(row.assignedTo, 80), status: text(row.status, 30), location: text(row.location, 60) })),
      stock: rows(assets.stock, 10).map((row) => ({ item: text(row.item, 60), from: count(row.from), to: count(row.to) })),
      licenses: rows(assets.licenses, 6).map((row) => ({ name: text(row.name, 60), assigned: list(row.assigned, 6, 80), released: list(row.released, 6, 80) })),
    };
  }
  const checklist = object(input.checklist);
  if (checklist) out.checklist = { opened: checklist.opened === true, ticked: list(checklist.ticked, 10, 24), notes: pairs(checklist.notes, 200) };
  if ('purchase' in input) {
    const purchase = object(input.purchase);
    out.purchase = purchase ? {
      number: text(purchase.number, 16), catalog: text(purchase.catalog, 60), item: text(purchase.item, 120), quantity: count(purchase.quantity),
      reason: text(purchase.reason, 200), approver: text(purchase.approver, 80), approval: text(purchase.approval, 20),
    } : null;
  }
  if ('tasks' in input) out.tasks = rows(input.tasks, 4).map((task) => ({ group: text(task.group, 60), text: text(task.text, 200), kb: text(task.kb, 16), fields: pairs(task.fields, 120) }));
  return out;
}
// Module 3 (key its-11) call and handoff work (ui/helpdesk.js
// hdCommsProgress): the call's progress, caller details, holds, the
// plain-words explanation, evidence cards opened, the handoff check, warm
// handoffs, the follow-up, the comment time checks, team messages and the
// duplicate move. Each key only when the ticket sent it, so Module 1's and
// Module 2's saved work keep their shape. The mood meter is never sent and
// never kept.
function itsCleanCommsWork(input) {
  const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
  const list = (value, max, size) => Array.isArray(value) ? value.slice(-max).map((item) => text(item, size)).filter(Boolean) : [];
  const object = (value) => value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  const count = (value, max) => Number.isInteger(value) && value >= 0 ? Math.min(value, max) : 0;
  const out = {};
  const call = object(input.call);
  if (call) out.call = { stage: count(call.stage, 20), done: call.done === true, interruptions: count(call.interruptions, 99), wrong: list(call.wrong, 20, 30) };
  const intake = object(input.intake);
  if (intake) out.intake = { caller: text(intake.caller, 80), callback: text(intake.callback, 40) };
  const hold = object(input.hold);
  if (hold) {
    out.hold = {
      asked: hold.asked === true, onHold: hold.onHold === true, unasked: hold.unasked === true,
      holds: Array.isArray(hold.holds) ? hold.holds.slice(-20).filter((entry) => object(entry)).map((entry) => ({ seconds: count(entry.seconds, 86400), asked: entry.asked === true, over: entry.over === true })) : [],
    };
  }
  const explain = object(input.explain);
  if (explain) out.explain = { passed: explain.passed === true, tries: count(explain.tries, 99), flagged: list(explain.flagged, 10, 40), text: text(explain.text, 2000) };
  if ('evidenceOpened' in input) out.evidenceOpened = list(input.evidenceOpened, 10, 40);
  if ('handoffMissing' in input) out.handoffMissing = Array.isArray(input.handoffMissing) ? list(input.handoffMissing, 6, 24) : null;
  if ('warmHandoffs' in input) out.warmHandoffs = Array.isArray(input.warmHandoffs) ? input.warmHandoffs.slice(-10).filter((entry) => object(entry)).map((entry) => ({ group: text(entry.group, 60), at: text(entry.at, 40) })) : [];
  const followUp = object(input.followUp);
  if (followUp) out.followUp = { at: text(followUp.at, 40), visited: followUp.visited === true, updated: followUp.updated === true, kept: followUp.kept === true };
  if ('commentChecks' in input) out.commentChecks = Array.isArray(input.commentChecks) ? input.commentChecks.slice(-20).filter((entry) => object(entry)).map((entry) => ({ hasTime: entry.hasTime === true, promise: entry.promise === true })) : [];
  if ('teamMessages' in input) out.teamMessages = list(input.teamMessages, 10, 30);
  if ('duplicateTried' in input) out.duplicateTried = input.duplicateTried === true;
  return out;
}
// Module 2 (key its-10) queue work on a matrix ticket (ui/helpdesk.js
// hdMatrixProgress): triage, the request, the link, knowledge, contact
// attempts and the rewrite check. Each key only when the ticket sent it, so
// Module 1's saved work keeps its shape.
function itsCleanMatrixWork(input) {
  const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
  const list = (value, max, size) => Array.isArray(value) ? value.slice(-max).map((item) => text(item, size)).filter(Boolean) : [];
  const object = (value) => value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  const out = {};
  const matrix = object(input.matrix);
  if (matrix) {
    out.matrix = {
      impact: text(matrix.impact, 2), urgency: text(matrix.urgency, 2), priority: text(matrix.priority, 4), status: text(matrix.status, 60),
      holdReason: text(matrix.holdReason, 40), assignmentGroup: text(matrix.assignmentGroup, 60), responded: matrix.responded === true,
      sla: text(matrix.sla, 40), slaPhase: text(matrix.slaPhase, 20),
    };
  }
  const classification = object(input.classification);
  if (classification) out.classification = { category: text(classification.category, 60), subcategory: text(classification.subcategory, 60), ci: text(classification.ci, 60), contactType: text(classification.contactType, 30) };
  if ('request' in input) {
    const request = object(input.request);
    out.request = request ? {
      item: text(request.item, 80), requestedFor: text(request.requestedFor, 80), approval: text(request.approval, 60), state: text(request.state, 30),
      // 24 fields of 300 characters: the change request form (Module 7) has 18, typed up to 300.
      fields: Array.isArray(request.fields) ? request.fields.slice(0, 24).map((field) => ({ id: text(field && field.id, 30), label: text(field && field.label, 60), value: text(field && field.value, 300) })) : [],
    } : null;
  }
  if ('parent' in input) out.parent = text(input.parent, 16);
  if ('arrived' in input) out.arrived = list(input.arrived, 6, 30);
  if ('kbAttached' in input) out.kbAttached = list(input.kbAttached, 6, 16);
  if ('kbDraft' in input) out.kbDraft = text(input.kbDraft, 20);
  if ('contactAttempts' in input) out.contactAttempts = Number.isInteger(input.contactAttempts) && input.contactAttempts >= 0 ? Math.min(input.contactAttempts, 99) : 0;
  if ('rewriteMissing' in input) out.rewriteMissing = Array.isArray(input.rewriteMissing) ? list(input.rewriteMissing, 8, 30) : null;
  if ('lastCommentInternal' in input) out.lastCommentInternal = list(input.lastCommentInternal, 10, 60);
  return out;
}

// Part letters A to H, uppercased, each once.
function itsCleanPartLetters(input) {
  const letters = (Array.isArray(input) ? input : []).filter((value) => typeof value === 'string' && /^[a-h]$/i.test(value)).map((value) => value.toUpperCase());
  return [...new Set(letters)].slice(0, 8);
}
// The ids a lab saves in result.parts (Module 12's gate reads it): the ticket
// ids, then part-<letter> for each ticketless part that is finished.
function itsPartIds(ticketIds, letters, ticketless) {
  const done = itsCleanPartLetters(letters);
  return [...ticketIds, ...ticketless.filter((letter) => done.includes(letter)).map((letter) => `part-${letter}`)];
}

// postMessage data is student-controlled. Store only the small, known work
// fields needed by the instructor sheet; never persist simulator fixture keys.
// coachId (optional): a VM lab coach (ITS_VM_COACHES) keeps the student's VM
// summary, and may send no tickets at all. Every other caller is unchanged.
function itsCleanCoachWork(input, coachId) {
  if (!input || typeof input !== 'object' || input.version !== 1 || !Array.isArray(input.tickets)) return null;
  const vm = ITS_VM_COACHES.includes(coachId) ? itsCleanVmState(input.vm) : null;
  const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
  // Up to 12 tickets: Module 11's Lab 11.15 sends nine (three tickets and the
  // six that belong to its major-incident drill), in the simulator's own order.
  const tickets = input.tickets.slice(0, 12).filter((ticket) => ticket && typeof ticket === 'object' && /^[A-Z]{2,4}-\d{4}$/.test(ticket.id || '')).map((ticket) => ({
    id: text(ticket.id, 16),
    requester: text(ticket.requester, 120), category: text(ticket.category, 80), subcategory: text(ticket.subcategory, 120),
    description: text(ticket.description, 500), businessImpact: text(ticket.businessImpact, 240), sla: text(ticket.sla, 80),
    symptoms: Array.isArray(ticket.symptoms) ? ticket.symptoms.slice(0, 8).map((value) => text(value, 180)).filter(Boolean) : [],
    systemState: Array.isArray(ticket.systemState) ? ticket.systemState.slice(0, 8).map((value) => text(value, 180)).filter(Boolean) : [],
    logs: Array.isArray(ticket.logs) ? ticket.logs.slice(0, 8).map((value) => text(value, 280)).filter(Boolean) : [],
    expectedDiagnosis: text(ticket.expectedDiagnosis, 300), expectedResolution: text(ticket.expectedResolution, 1000),
    expectedPath: Array.isArray(ticket.expectedPath) ? ticket.expectedPath.slice(0, 8).map((value) => text(value, 200)).filter(Boolean) : [],
    expectedStatus: ['Resolved', 'Escalated'].includes(ticket.expectedStatus) ? ticket.expectedStatus : '',
    priority: text(ticket.priority, 8),
    assignedTechnician: text(ticket.assignedTechnician, 100),
    status: text(ticket.status, 40),
    diagnosis: text(ticket.diagnosis, 240),
    diagnosisCorrect: typeof ticket.diagnosisCorrect === 'boolean' ? ticket.diagnosisCorrect : null,
    linkedProblem: text(ticket.linkedProblem, 40),
    checkedSteps: Array.isArray(ticket.checkedSteps) ? ticket.checkedSteps.slice(0, 20).map((value) => text(value, 300)).filter(Boolean) : [],
    notes: Array.isArray(ticket.notes) ? ticket.notes.slice(-8).map((note) => ({
      author: text(note && note.author, 80), time: text(note && note.time, 40), text: text(note && note.text, 1500),
    })).filter((note) => note.text) : [],
    statusHistory: Array.isArray(ticket.statusHistory) ? ticket.statusHistory.slice(-20).map((entry) => ({
      time: text(entry && entry.time, 40), action: text(entry && entry.action, 180),
    })).filter((entry) => entry.action) : [],
    resolution: text(ticket.resolution, 1200),
    closureCode: text(ticket.closureCode, 120),
    // Module 2: the number the student saw, and their rewrite and knowledge
    // draft, word for word (only when the coach sent them).
    ...(typeof ticket.number === 'string' ? { number: text(ticket.number, 16) } : {}),
    // Module 7: a ticket the student raised from another (HD-2190 from HD-2189).
    ...(typeof ticket.raisedFrom === 'string' && /^[A-Z]{2,4}-\d{4}$/.test(ticket.raisedFrom) ? { raisedFrom: ticket.raisedFrom } : {}),
    ...(ticket.writing && typeof ticket.writing === 'object' ? { writing: {
      shortDescription: text(ticket.writing.shortDescription, 160), description: text(ticket.writing.description, 4000),
      kbDraftTitle: text(ticket.writing.kbDraftTitle, 160), kbDraftText: text(ticket.writing.kbDraftText, 4000),
    } } : {}),
    ...(ticket.console && typeof ticket.console === 'object' ? {
      console: itsCleanConsoleWork(ticket.console),
      customerComments: Array.isArray(ticket.customerComments) ? ticket.customerComments.slice(-8).map((comment) => ({
        author: text(comment && comment.author, 80), time: text(comment && comment.time, 40), text: text(comment && comment.text, 2000),
      })).filter((comment) => comment.text) : [],
    } : {}),
  }));
  if (!tickets.length && !vm) return null;
  const work = { version: 1, selectedTicketId: text(input.selectedTicketId, 16), tickets };
  if (vm) work.vm = vm;
  // Module 2's guided queue: the student's work order and what Check order said.
  if (Array.isArray(input.workOrder)) {
    work.workOrder = input.workOrder.slice(0, 8).filter((id) => typeof id === 'string' && /^[A-Z]{2,4}-\d{4}$/.test(id));
    work.workOrderResult = text(input.workOrderResult, 200);
  }
  const investigation = itsCleanInvestigation(input.investigation);
  if (investigation) work.investigation = investigation;
  // 2026-12-28: the finished parts of a lab that have no ticket (Module 4's
  // Training Bench), one letter each, A to H. Kept only when sent.
  const parts = itsCleanPartLetters(input.parts);
  if (parts.length) work.parts = parts;
  // Keep attempts comfortably below PostgREST's practical JSON payload limits.
  // The investigation's oldest events go first, then every ticket's history,
  // then every ticket's customer comments, and only then the student's notes.
  // A ticket's last work note stays: Lab 11.15 and Lab 10.10 need one note on
  // some tickets to count as finished (2026-11-30).
  const tooBig = () => JSON.stringify(work).length > 48 * 1024;
  while (tooBig() && work.investigation && work.investigation.events.length) work.investigation.events.shift();
  const trimOrder = [(t) => t.statusHistory, (t) => t.customerComments || [], (t) => (t.notes.length > 1 ? t.notes : [])];
  for (const list of trimOrder) {
    let ticket;
    while (tooBig() && (ticket = work.tickets.find((t) => list(t).length))) list(ticket).shift();
  }
  return work;
}

/* ---------- Module 4 (key its-02): the student's VMs ----------
 * The simulator's VM screen (ui/helpdesk.js "VM screen") saves the student's
 * practice VMs to their account through the course page that opened it:
 * mnt-vm-save (answered by mnt-vm-received) on each change, and mnt-vm-state
 * (answered by mnt-vm-state-reply) at launch. They are kept in
 * module_progress.case_state under their own id (LabRuntime), beside the
 * page's own state, so a refresh, a browser restart or a new sign-in keeps
 * them. The message is student-controlled: only the known, bounded fields
 * below are kept, and anything malformed or over the size limit is refused.
 * Checked, not graded: nothing here is a score or a completion. */
const ITS_VM_COACHES = ['hd-m02-vm', 'hd-m02-server'];
const ITS_VM_MODES = ['NAT', 'Bridged', 'Internal', 'Host-only'];
const ITS_VM_MAX_CHARS = 8192;
// Windows Setup and repair inside a client VM (added 2026-12-28): the same
// values the simulator keeps (ui/helpdesk.js hdVmSetupFields).
const ITS_VM_STAGES = ['boot', 'language', 'edition', 'license', 'type', 'where', 'parts', 'installing', 'region', 'keyboard', 'device', 'account', 'updating', 'repairing'];
const ITS_VM_EDITIONS = ['Home', 'Pro', 'Enterprise'];
const ITS_VM_VERSIONS = ['23H2', '24H2'];
const ITS_VM_SEEN = ['about', 'update', 'storage', 'compat', 'files', 'reset', 'diskmgmt'];
// Each field only when set, so a VM from before them is stored unchanged.
function itsVmSetupFields(vm) {
  const out = {};
  if (ITS_VM_EDITIONS.includes(vm.edition)) out.edition = vm.edition;
  if (ITS_VM_VERSIONS.includes(vm.version)) out.version = vm.version;
  if (vm.partitionStyle === 'GPT') out.partitionStyle = 'GPT';
  if (ITS_VM_STAGES.includes(vm.setupStage)) out.setupStage = vm.setupStage;
  if (typeof vm.account === 'string' && /^[A-Za-z0-9-]{1,20}$/.test(vm.account)) out.account = vm.account;
  ['repairInstalled', 'pxeTried', 'upgradeTried', 'loadDriverSeen'].forEach((key) => { if (vm[key] === true) out[key] = true; });
  const seen = Array.isArray(vm.seen) ? ITS_VM_SEEN.filter((item) => vm.seen.includes(item)) : [];
  if (seen.length) out.seen = seen;
  return out;
}
function itsCleanVmState(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) || input.version !== 1 || !Array.isArray(input.vms) || input.vms.length > 4) return null;
  let size = 0;
  try { size = JSON.stringify(input).length; } catch (_) { return null; }
  if (size > ITS_VM_MAX_CHARS) return null;
  const text = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
  const int = (value, min, max, fallback) => Number.isInteger(value) && value >= min && value <= max ? value : fallback;
  const name = (value) => typeof value === 'string' && /^[A-Za-z0-9-]{1,15}$/.test(value) ? value : '';
  const image = (value) => typeof value === 'string' && /^[a-z0-9-]{1,20}$/.test(value) ? value : '';
  const mode = (value) => ITS_VM_MODES.includes(value) ? value : '';
  const vms = [];
  for (const vm of input.vms) {
    if (!vm || typeof vm !== 'object' || !name(vm.name) || vms.some((item) => item.name.toLowerCase() === vm.name.toLowerCase())) return null;
    vms.push({
      name: vm.name, image: image(vm.image),
      memoryGb: int(vm.memoryGb, 1, 64, 1), cores: int(vm.cores, 1, 16, 1), diskGb: int(vm.diskGb, 1, 2048, 64),
      diskType: vm.diskType === 'fixed' ? 'fixed' : 'dynamic', network: mode(vm.network) || 'NAT',
      state: ['Off', 'Installing', 'Running'].includes(vm.state) ? vm.state : 'Off', installed: vm.installed === true,
      installStartedAt: Number.isFinite(vm.installStartedAt) ? vm.installStartedAt : 0, shortcut: vm.shortcut !== false,
      snapshots: Array.isArray(vm.snapshots) ? vm.snapshots.slice(0, 5).filter((item) => item && typeof item.name === 'string' && item.name.trim())
        .map((item) => ({ name: text(item.name, 40), shortcut: item.shortcut !== false, at: text(item.at, 40), ...(ITS_VM_VERSIONS.includes(item.version) ? { version: item.version } : {}) })) : [],
      pings: Array.isArray(vm.pings) ? vm.pings.slice(-20).filter((item) => item && typeof item.to === 'string')
        .map((item) => ({ to: text(item.to, 40), ok: item.ok === true, mode: mode(item.mode) })) : [],
      restored: int(vm.restored, 0, 99, 0), shortcutDeleted: vm.shortcutDeleted === true,
      ...itsVmSetupFields(vm),
    });
  }
  const form = input.form && typeof input.form === 'object' && !Array.isArray(input.form) ? {
    name: text(input.form.name, 15).replace(/[^A-Za-z0-9-]/g, ''), image: image(input.form.image),
    memoryGb: int(input.form.memoryGb, 1, 64, 2), cores: int(input.form.cores, 1, 16, 1), diskGb: int(input.form.diskGb, 1, 2048, 32),
    diskType: ['dynamic', 'fixed'].includes(input.form.diskType) ? input.form.diskType : '', network: mode(input.form.network),
    lowRamSeen: input.form.lowRamSeen === true,
  } : null;
  return {
    version: 1, lab: text(input.lab, 20), vms, form, selected: text(input.selected, 15),
    modesViewed: Array.isArray(input.modesViewed) ? ITS_VM_MODES.filter((item) => input.modesViewed.includes(item)) : [],
    viewMode: mode(input.viewMode), cpuSeen: input.cpuSeen === true, savedAt: text(input.savedAt, 40),
  };
}
// The saved VMs (LabRuntime state { vm }), or null.
function itsVmSaved(user, moduleKey, stateId) {
  const saved = LabRuntime.loadCaseState(stateId, moduleKey, user, { vm: null });
  return saved && saved.vm ? itsCleanVmState(saved.vm) : null;
}
// Answers both messages. Resolves once the answer is sent.
async function itsVmReceiveMessage(event, { moduleKey, stateId }) {
  const data = event && event.data;
  if (!data || !['mnt-vm-save', 'mnt-vm-state'].includes(data.type) || data.id !== moduleKey) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  const replyType = data.type === 'mnt-vm-save' ? 'mnt-vm-received' : 'mnt-vm-state-reply';
  const reply = (fields) => {
    if (!event.source || typeof event.source.postMessage !== 'function') return;
    event.source.postMessage({ type: replyType, id: moduleKey, nonce: data.nonce, ...fields }, event.origin);
  };
  const user = await currentUser();
  if (!user) { reply({ saved: false, reason: 'signed-out' }); return; }
  const wrongStudent = itsCoachStudentMismatch(event, user);
  if (wrongStudent) { reply({ saved: false, reason: wrongStudent }); return; }
  if (data.type === 'mnt-vm-state') { reply({ saved: true, state: itsVmSaved(user, moduleKey, stateId) }); return; }
  const vm = itsCleanVmState(data.state);
  if (!vm) { reply({ saved: false, reason: 'invalid' }); return; }
  // A save names the saved copy it started from (base). Another tab saved
  // since then: refuse, and hand back the newer copy instead of losing it.
  const current = itsVmSaved(user, moduleKey, stateId);
  if (typeof data.base === 'string' && current && current.savedAt && current.savedAt !== data.base) {
    reply({ saved: false, reason: 'stale', state: current });
    return;
  }
  const state = { ...LabRuntime.load(stateId, user, { vm: null }), vm };
  const saved = await new Promise((resolve) => {
    LabRuntime.saveCaseState(stateId, moduleKey, user, state, { debounceMs: 1, onResult: (ok) => resolve(ok === true) });
  });
  reply(saved ? { saved: true } : { saved: false, reason: 'unconfirmed' });
}

/* ---------- Prove It: the simulator's Submit ----------
 * Same handoff as a walkthrough's Finish: a message from the simulator tab
 * this page opened, answered with its nonce. The message is student-controlled,
 * and so is this page's JavaScript, so these checks keep honest mistakes out
 * (a stale tab, another student signed in on a shared browser); they aren't
 * what makes the attempt count. Only an instructor's review does, and no score
 * is ever sent: the answer key isn't in this public repository. */
const ITS_PROVE_REPLY = 'mnt-prove-received';
const ITS_PROVE_STATUS = 'mnt-prove-status';
const ITS_PROVE_SUBMIT = 'mnt-prove-submit';
const ITS_PROVE_MAX_BYTES = 96 * 1024;
// kb_search: the words searched (value). action_taken: an action done on a
// screen rather than by command, e.g. adding a printer from Settings (label).
// A queue shift (Module 2) adds field_set (a ticket's field, in label, and
// its value), order_changed (the new place) and ticket_arrived; source holds
// the ticket's INC number.
// Module 3 adds warm_handoff: a call to the assignment group (value) logged
// on the ticket (label). Module 6 adds caller_question: a question asked in
// the chat with the user (value: its neutral id; label: its text).
// Module 10 adds the remote session's records: remote_say (a "Say to the user"
// line: text and time), remote_ask (a prompt and the user's answer),
// remote_session (the tool, the mode, who allowed it and when) and
// remote_session_end (the session log line). Their text is student writing or
// the session log, so it is kept in full (ITS_PROVE_REMOTE_FIELDS) and these
// events are the last to be trimmed (itsCleanProveWork).
// Module 12 (the capstone shift, shape 'capstone') adds: printer_queue (a print
// server queue action), the major incident's records (linked, major_*,
// monitoring_opened), comment_added and comment_copied, clock_advanced,
// order_confirmed and kb_source. They are kept only on a capstone package
// (ITS_PROVE_CAPSTONE_EVENT_TYPES), so every other Prove It is cleaned as before.
const ITS_PROVE_EVENT_TYPES = ['evidence_opened', 'command_run', 'diagnosis_chosen', 'step_chosen', 'step_cleared', 'decision_chosen', 'kb_search', 'action_taken',
  'field_set', 'order_changed', 'ticket_arrived', 'warm_handoff', 'caller_question',
  'remote_say', 'remote_ask', 'remote_session', 'remote_session_end'];
const ITS_PROVE_CAPSTONE_EVENT_TYPES = ITS_PROVE_EVENT_TYPES.concat(['printer_queue', 'linked', 'major_proposed', 'major_lead_called', 'major_children_added',
  'major_child_priority', 'major_update_copied', 'major_resolved', 'major_problem_raised', 'monitoring_opened', 'comment_added', 'comment_copied',
  'clock_advanced', 'order_confirmed', 'kb_source']);
const ITS_PROVE_REMOTE_TYPES = ['remote_say', 'remote_ask', 'remote_session', 'remote_session_end'];
// Field name and its longest kept text.
const ITS_PROVE_REMOTE_FIELDS = { id: 40, text: 500, time: 20, answer: 400, log: 300, tool: 24, mode: 16, control: 8, start: 20, end: 20, allowedBy: 60, screen: 16 };
// The assignment groups a Prove ticket can go to (ui/helpdesk.js HD_ASSIGNMENT_GROUPS).
const ITS_PROVE_GROUPS = ['Service Desk (Tier 1)', 'Desktop Support (Tier 2)', 'Network Operations', 'Server & Identity', 'Messaging & Collaboration', 'Security Operations (SOC)', 'Facilities'];
// Seconds since the attempt started, as the simulator counted them; never
// negative and at most a week.
function itsProveElapsed(value) {
  const elapsed = Number(value);
  return Number.isFinite(elapsed) && elapsed >= 0 ? Math.min(Math.round(elapsed), 7 * 24 * 3600) : 0;
}

// A Follow-up date and time exactly as Date.toISOString writes it (the only
// form the page sends), or '' for anything else.
function itsProveFollowUp(value) {
  const ms = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value) ? Date.parse(value) : NaN;
  return Number.isNaN(ms) ? '' : new Date(ms).toISOString();
}

// The recorded actions and the laptop's end state, cleaned the same way for a
// submit (itsCleanProveWork) and for a returned attempt's prefill.
function itsProveShort(value, max) { return typeof value === 'string' ? value.slice(0, max) : ''; }
// One typed command. blocked: a view-only remote session refused it (only a real true is kept).
function itsProveCleanCommand(entry) {
  return { command: itsProveShort(entry.command, 200), computer: itsProveShort(entry.computer, 40), at: itsProveShort(entry.at, 40), ...(entry.blocked === true ? { blocked: true } : {}) };
}
// A command as the instructor sheet lists it.
function itsProveCommandLine(entry) {
  return `${entry.command}${entry.computer ? ` (on ${entry.computer})` : ''}${entry.blocked === true ? ' (blocked, view-only)' : ''}`;
}
// capstone: true is the Module 12 shift. Its events also carry the ticket they
// were recorded on and the action's own short values (which queue, which
// add-in, which ticket was linked), so each is kept, bounded: letters-only
// names, short text, numbers and true or false, at most 14 of them.
const ITS_PROVE_CAPSTONE_BASE_FIELDS = ['type', 'at', 'source', 'label', 'command', 'computer', 'value', 'step'];
// A capstone log keeps the remote session's records and every screen opened
// (evidence_opened) whole; only the other events are windowed to the newest
// `limit`. `info.dropped` is set when anything was left out.
const ITS_PROVE_WINDOW_EXEMPT = ITS_PROVE_REMOTE_TYPES.concat(['evidence_opened']);
function itsProveWindowEvents(list, limit, info) {
  const loose = list.filter((entry) => !ITS_PROVE_WINDOW_EXEMPT.includes(entry.type)).length;
  if (loose <= limit) return list;
  if (info) info.dropped = true;
  let skip = loose - limit;
  return list.filter((entry) => {
    if (ITS_PROVE_WINDOW_EXEMPT.includes(entry.type)) return true;
    if (skip > 0) { skip -= 1; return false; }
    return true;
  });
}
function itsProveCleanEvents(value, { capstone = false, limit = 400, info = null } = {}) {
  const short = itsProveShort;
  const types = capstone ? ITS_PROVE_CAPSTONE_EVENT_TYPES : ITS_PROVE_EVENT_TYPES;
  const own = (entry) => {
    if (!capstone) return {};
    const kept = {};
    Object.keys(entry).filter((key) => !ITS_PROVE_CAPSTONE_BASE_FIELDS.includes(key) && !ITS_PROVE_REMOTE_FIELDS[key] && /^[A-Za-z]{1,20}$/.test(key) && key !== 'constructor' && key !== 'prototype')
      .slice(0, 14).forEach((key) => {
        const item = entry[key];
        if (typeof item === 'string') kept[key] = item.slice(0, key === 'ticket' ? 16 : 160);
        else if (typeof item === 'boolean' || (typeof item === 'number' && Number.isFinite(item))) kept[key] = item;
      });
    return kept;
  };
  const objects = (Array.isArray(value) ? value : []).filter((entry) => entry && typeof entry === 'object');
  // Other Prove Its: the newest `limit` entries, then the type filter, as before.
  // The capstone: the type filter, then a window that spares the remote
  // session's records and the screens opened.
  const windowed = capstone ? itsProveWindowEvents(objects.filter((entry) => types.includes(entry.type)), limit, info) : objects.slice(-limit);
  return windowed.filter((entry) => types.includes(entry.type)).map((entry) => ({
    ...own(entry),
    type: entry.type, at: short(entry.at, 40), source: short(entry.source, 80), label: short(entry.label, 120), command: short(entry.command, 200),
    computer: short(entry.computer, 40), value: short(entry.value, 300), step: short(entry.step, 16),
    // A remote session's records keep their own fields, in full.
    ...(ITS_PROVE_REMOTE_TYPES.includes(entry.type) ? Object.fromEntries(Object.entries(ITS_PROVE_REMOTE_FIELDS).map(([field, max]) => [field, short(entry[field], max)])) : {}),
  }));
}
function itsProveCleanMachine(value) {
  try {
    if (value && typeof value === 'object' && !Array.isArray(value) && JSON.stringify(value).length <= 4096) return JSON.parse(JSON.stringify(value));
  } catch (_) { /* not readable: none */ }
  return {};
}

function itsProveLaunchHref(moduleKey, user) {
  const student = typeof LabRuntime !== 'undefined' ? LabRuntime.anonymousStudentId(user) : '';
  return `${SIM_ORIGIN}?prove=${encodeURIComponent(moduleKey)}&student=${encodeURIComponent(student)}#/helpdesk/tickets`;
}

// Resolves { work } with only the known fields, or { reason }. Writing that
// doesn't fit is refused, never cut; the recorded actions can be trimmed.
function itsCleanProveWork(input, moduleKey, labKey) {
  const invalid = { reason: 'invalid' };
  const tooLarge = { reason: 'too-large' };
  const rubric = typeof HDESK_PROVE_RUBRICS !== 'undefined' ? HDESK_PROVE_RUBRICS[labKey] : null;
  if (!rubric || !input || typeof input !== 'object' || input.version !== 1 || input.kind !== 'hdesk-prove') return invalid;
  if (input.moduleKey !== moduleKey || input.labKey !== labKey || input.rubricVersion !== rubric.version) return invalid;
  // A queue shift (rubric shape 'queue') has its own package; a package and
  // a rubric that disagree on the shape are refused.
  if ((rubric.shape === 'capstone') !== (input.shape === 'capstone')) return invalid;
  if (rubric.shape === 'capstone') return itsCleanProveCapstoneWork(input, rubric, moduleKey, labKey);
  if ((rubric.shape === 'queue') !== (input.shape === 'queue')) return invalid;
  if (rubric.shape === 'queue') return itsCleanProveQueueWork(input, rubric, moduleKey, labKey);
  const isText = (value, max) => typeof value === 'string' && value.length <= max;
  const filled = (value, max) => isText(value, max) && value.trim() !== '';
  const fields = input.fields;
  if (!/^[A-Z]{2,4}-\d{4}$/.test(String(input.ticketId || '')) || !isText(input.startedAt, 40) || !fields || typeof fields !== 'object') return invalid;
  // Module 3 (rubric matrixFields): Class, Category, Impact, Urgency and the
  // assignment group; the course page works out Priority itself (P1 to P5).
  // Module 1 keeps Category, Type and Priority (P1 to P4).
  const matrix = rubric.matrixFields === true;
  if (matrix) {
    if (!ITS_PROVE_QUEUE_CLASSES.includes(fields.ticketClass) || !filled(fields.category, 80) || !['1', '2', '3'].includes(fields.impact) || !['1', '2', '3'].includes(fields.urgency) || !ITS_PROVE_GROUPS.includes(fields.group)) return invalid;
  } else if (!filled(fields.category, 80) || !filled(fields.type, 80) || !['P1', 'P2', 'P3', 'P4'].includes(fields.priority)) return invalid;
  // Module 3's extra writing (rubric writing: { field: limit }): each one
  // required, and refused (never cut) above its limit.
  const extra = rubric.writing && typeof rubric.writing === 'object' ? rubric.writing : {};
  for (const [field, max] of Object.entries(extra)) {
    if (typeof input[field] !== 'string' || !input[field].trim()) return invalid;
    if (input[field].length > max) return tooLarge;
  }
  if (!filled(input.diagnosis, 300) || !['Resolve', 'Escalate'].includes(input.decision)) return invalid;
  // 30: a path pool can offer more than 20 steps (Module 5 has 21, 2026-12-28).
  if (!Array.isArray(input.steps) || !Array.isArray(input.stepTexts) || input.steps.length > 30 || input.steps.length !== input.stepTexts.length) return invalid;
  if (!input.steps.every((id) => /^[a-z0-9_-]{1,16}$/i.test(String(id))) || !input.stepTexts.every((text) => isText(text, 300))) return invalid;
  if (typeof input.resolutionNote !== 'string' || !input.resolutionNote.trim() || typeof input.userReply !== 'string' || !input.userReply.trim()) return invalid;
  if (!Array.isArray(input.workNotes) || !input.workNotes.every((note) => typeof note === 'string')) return invalid;
  if (input.resolutionNote.length > 4000 || input.userReply.length > 4000 || input.workNotes.length > 30 || input.workNotes.some((note) => note.length > 2000)) return tooLarge;

  const short = itsProveShort;
  const list = (value) => (Array.isArray(value) ? value.filter((entry) => entry && typeof entry === 'object') : []);
  const commands = list(input.commands).slice(-400).map(itsProveCleanCommand).filter((entry) => entry.command);
  const events = itsProveCleanEvents(input.events);
  const machine = itsProveCleanMachine(input.machine);
  const work = {
    version: 1, kind: 'hdesk-prove', moduleKey, labKey, rubricVersion: rubric.version, ticketId: input.ticketId, startedAt: input.startedAt,
    // The INC number the sheet shows; older simulator tabs send none.
    ...(/^[A-Z]{2,5}\d{4,10}$/.test(String(input.ticketNumber || '')) ? { ticketNumber: input.ticketNumber } : {}),
    // Pre-set fields (Module 1) are the rubric's, never the message's.
    fields: rubric.presetFields ? { ...rubric.presetFields }
      : matrix ? { ticketClass: fields.ticketClass, category: fields.category, impact: fields.impact, urgency: fields.urgency, priority: ITS_PROVE_MATRIX[fields.impact][fields.urgency], group: fields.group }
        : { category: fields.category, type: fields.type, priority: fields.priority },
    ...Object.fromEntries(Object.keys(extra).map((field) => [field, input[field]])),
    ...(matrix ? { elapsedSeconds: itsProveElapsed(input.elapsedSeconds) } : {}),
    // Module 3 (2026-12-28): the optional Follow-up, only when the page sends one.
    ...(typeof input.followUp === 'string' ? { followUp: itsProveFollowUp(input.followUp) } : {}),
    diagnosis: input.diagnosis, steps: input.steps.slice(), stepTexts: input.stepTexts.slice(), decision: input.decision,
    resolutionNote: input.resolutionNote, userReply: input.userReply, workNotes: input.workNotes.slice(),
    // Since 2026-11-20: the one Work notes box is resolutionNote, and the
    // ticket's assignment and close are recorded, never scored. Optional, so
    // a simulator tab opened before then still submits.
    noteIsResolution: input.noteIsResolution === true,
    assignedTo: short(input.assignedTo, 40), ticketState: short(input.ticketState, 40), resolutionCode: short(input.resolutionCode, 80),
    commands, events, machine, logTrimmed: false, passwordTyped: input.passwordTyped === true, passwordWritten: input.passwordWritten === true,
  };
  // Trims the oldest actions first. The remote session's Say lines and log are
  // student writing and the session record: they go last, never cut, and an
  // attempt that still doesn't fit is refused (too-large).
  while (JSON.stringify(work).length > ITS_PROVE_MAX_BYTES && (work.events.length || work.commands.length)) {
    work.logTrimmed = true;
    const trimmable = work.events.findIndex((entry) => !ITS_PROVE_REMOTE_TYPES.includes(entry.type));
    if (trimmable >= 0) work.events.splice(trimmable, 1); else if (work.commands.length) work.commands.shift(); else break;
  }
  return JSON.stringify(work).length > ITS_PROVE_MAX_BYTES ? tooLarge : { work };
}

/* A queue shift's package (Module 2), cleaned the same way: only known
 * fields, writing that doesn't fit is refused and never cut, and the
 * recorded actions can be trimmed. The course page works out each ticket's
 * Priority (Impact × Urgency) and its position (its place in order, 1 first)
 * itself; the browser's values are never kept. It checks the ticket count
 * and the id pattern, never which tickets: this public file names no Prove
 * It ticket. A reason is required on the top two and on every P1 or P2;
 * every reason sent is kept. */
const ITS_PROVE_QUEUE_CLASSES = ['Incident', 'Service request', 'Security incident'];
const ITS_PROVE_MATRIX = { 1: { 1: 'P1', 2: 'P2', 3: 'P3' }, 2: { 1: 'P2', 2: 'P3', 3: 'P4' }, 3: { 1: 'P3', 2: 'P4', 3: 'P5' } };
const ITS_PROVE_QUEUE_LIMITS = { reason: 1000, shortDescription: 160, description: 4000 };
function itsCleanProveQueueWork(input, rubric, moduleKey, labKey) {
  const invalid = { reason: 'invalid' };
  const tooLarge = { reason: 'too-large' };
  const tickets = input.tickets;
  if (typeof input.startedAt !== 'string' || input.startedAt.length > 40 || !tickets || typeof tickets !== 'object' || Array.isArray(tickets)) return invalid;
  const ids = Object.keys(tickets);
  if (ids.length !== rubric.ticketCount || !ids.every((id) => /^[A-Z]{2,4}-\d{4}$/.test(id))) return invalid;
  const order = Array.isArray(input.order) ? input.order : [];
  if (order.length !== ids.length || new Set(order).size !== ids.length || !order.every((id) => ids.includes(id))) return invalid;
  const clean = {};
  let long = false;
  for (const id of ids) {
    const ticket = tickets[id];
    if (!ticket || typeof ticket !== 'object') return invalid;
    if (!['1', '2', '3'].includes(ticket.impact) || !['1', '2', '3'].includes(ticket.urgency) || !ITS_PROVE_QUEUE_CLASSES.includes(ticket.ticketClass)) return invalid;
    if (!/^INC\d{7}$/.test(String(ticket.number || '')) || typeof ticket.reason !== 'string') return invalid;
    const parentId = ticket.parentId === '' || ticket.parentId == null ? '' : ticket.parentId;
    if (parentId !== '' && (!ids.includes(parentId) || parentId === id)) return invalid;
    if (ticket.reason.length > ITS_PROVE_QUEUE_LIMITS.reason) long = true;
    clean[id] = {
      number: ticket.number, impact: ticket.impact, urgency: ticket.urgency, priority: ITS_PROVE_MATRIX[ticket.impact][ticket.urgency],
      ticketClass: ticket.ticketClass, parentId, position: order.indexOf(id) + 1, reason: ticket.reason,
    };
    // Module 2 (rubric ticketFields: { field: limit }, 2026-12-28): the
    // Configuration item and the asset finding, each optional.
    for (const [field, max] of Object.entries(rubric.ticketFields || {})) {
      const value = ticket[field] ?? '';
      if (typeof value !== 'string') return invalid;
      if (value.length > max) long = true;
      clean[id][field] = value;
    }
  }
  // Two tickets each other's parent: not a link the simulator can make.
  if (ids.some((id) => clean[id].parentId && clean[clean[id].parentId].parentId === id)) return invalid;
  if (ids.some((id) => (clean[id].position <= 2 || ['P1', 'P2'].includes(clean[id].priority)) && !clean[id].reason.trim())) return invalid;
  const rewrite = input.rewrite;
  if (!rewrite || typeof rewrite !== 'object' || !ids.includes(rewrite.ticketId)) return invalid;
  if (typeof rewrite.shortDescription !== 'string' || !rewrite.shortDescription.trim() || typeof rewrite.description !== 'string' || !rewrite.description.trim()) return invalid;
  if (rewrite.shortDescription.length > ITS_PROVE_QUEUE_LIMITS.shortDescription || rewrite.description.length > ITS_PROVE_QUEUE_LIMITS.description) long = true;
  if (long) return tooLarge;
  const sent = input.interrupt;
  const interrupt = sent && typeof sent === 'object' && ids.includes(sent.ticketId)
    ? { ticketId: sent.ticketId, arrivedAt: itsProveShort(sent.arrivedAt, 40), reason: ['triaged', 'minutes', 'earlier-attempt'].includes(sent.reason) ? sent.reason : '' }
    : null;
  const elapsed = Number(input.elapsedSeconds);
  const work = {
    version: 1, kind: 'hdesk-prove', shape: 'queue', moduleKey, labKey, rubricVersion: rubric.version, startedAt: input.startedAt,
    elapsedSeconds: Number.isFinite(elapsed) && elapsed >= 0 ? Math.min(Math.round(elapsed), 7 * 24 * 3600) : 0,
    interrupt, tickets: clean, order: order.slice(),
    rewrite: { ticketId: rewrite.ticketId, shortDescription: rewrite.shortDescription, description: rewrite.description },
    events: itsProveCleanEvents(input.events), logTrimmed: false,
    passwordTyped: input.passwordTyped === true, passwordWritten: input.passwordWritten === true,
  };
  while (JSON.stringify(work).length > ITS_PROVE_MAX_BYTES && work.events.length) {
    work.logTrimmed = true;
    work.events.shift();
  }
  return JSON.stringify(work).length > ITS_PROVE_MAX_BYTES ? tooLarge : { work };
}

/* The Module 12 capstone shift's package (rubric shape 'capstone'): several
 * tickets, each with its own work, then the work order, one KB article and one
 * after-action review. Cleaned the same way: only known fields, writing that
 * doesn't fit is refused and never cut, and the recorded actions can be
 * trimmed (oldest first, and logTrimmed says so). The course page works out
 * each ticket's Priority itself. This public file checks the shape, the counts
 * and the id patterns, never which tickets, values or steps are right. */
const ITS_PROVE_CAPSTONE_MAX_BYTES = 160 * 1024;
// Which recorded events change nothing, and which change something (the byte trim goes in that order).
const ITS_PROVE_CAPSTONE_LOOK_TYPES = ['evidence_opened', 'kb_search', 'caller_question'];
const ITS_PROVE_CAPSTONE_CHANGE_TYPES = ['action_taken', 'warm_handoff', 'printer_queue', 'linked', 'major_proposed', 'major_lead_called', 'major_children_added',
  'major_update_copied', 'major_resolved', 'monitoring_opened'];
const ITS_PROVE_CAPSTONE_KB_LIMITS = { title: 160, symptom: 600, cause: 600, resolution: 1500, verification: 400, audience: 160, related: 160 };
const ITS_PROVE_CAPSTONE_AFTER_FIELDS = ['best', 'differently', 'lostTime', 'practise'];
const ITS_PROVE_CAPSTONE_AFTER_MAX = 1200;
function itsCleanProveCapstoneWork(input, rubric, moduleKey, labKey) {
  const invalid = { reason: 'invalid' };
  const tooLarge = { reason: 'too-large' };
  const short = itsProveShort;
  const isId = (id) => /^[A-Z]{2,4}-\d{4}$/.test(String(id || ''));
  const tickets = input.tickets;
  if (typeof input.startedAt !== 'string' || input.startedAt.length > 40 || !tickets || typeof tickets !== 'object' || Array.isArray(tickets)) return invalid;
  const ids = Object.keys(tickets);
  const [minTickets, maxTickets] = [Number(rubric.ticketCount && rubric.ticketCount.min) || 1, Number(rubric.ticketCount && rubric.ticketCount.max) || 12];
  if (ids.length < minTickets || ids.length > maxTickets || !ids.every(isId)) return invalid;
  const order = Array.isArray(input.order) ? input.order : [];
  if (order.length < 1 || order.length !== new Set(order).size || !order.every((id) => ids.includes(id))) return invalid;
  const kb = input.kb && typeof input.kb === 'object' && !Array.isArray(input.kb) ? input.kb : null;
  const after = input.afterAction && typeof input.afterAction === 'object' && !Array.isArray(input.afterAction) ? input.afterAction : null;
  if (!kb || !after) return invalid;
  // The KB article and the after-action review are required, each box filled.
  const kbFields = Object.keys(ITS_PROVE_CAPSTONE_KB_LIMITS);
  if (!kbFields.every((field) => typeof kb[field] === 'string' && kb[field].trim()) || typeof kb.source !== 'string' || !kb.source.trim()) return invalid;
  if (!ITS_PROVE_CAPSTONE_AFTER_FIELDS.every((field) => typeof after[field] === 'string' && after[field].trim())) return invalid;
  if (kbFields.some((field) => kb[field].length > ITS_PROVE_CAPSTONE_KB_LIMITS[field]) || ITS_PROVE_CAPSTONE_AFTER_FIELDS.some((field) => after[field].length > ITS_PROVE_CAPSTONE_AFTER_MAX)) return tooLarge;
  const text = (value, max) => (typeof value === 'string' ? value : '').slice(0, max);
  const clean = {};
  const trimInfo = { dropped: false };
  let long = false;
  for (const id of ids) {
    const ticket = tickets[id];
    if (!ticket || typeof ticket !== 'object' || Array.isArray(ticket)) return invalid;
    const fields = ticket.fields && typeof ticket.fields === 'object' ? ticket.fields : {};
    const impact = ['1', '2', '3'].includes(fields.impact) ? fields.impact : '';
    const urgency = ['1', '2', '3'].includes(fields.urgency) ? fields.urgency : '';
    const steps = Array.isArray(ticket.steps) ? ticket.steps : [];
    const stepTexts = Array.isArray(ticket.stepTexts) ? ticket.stepTexts : [];
    if (steps.length > 20 || steps.length !== stepTexts.length || !steps.every((step) => /^[a-z0-9_-]{1,16}$/i.test(String(step)))) return invalid;
    if (!['', 'Resolve', 'Escalate'].includes(ticket.decision)) return invalid;
    const notes = Array.isArray(ticket.workNotes) ? ticket.workNotes : [];
    if (!notes.every((note) => typeof note === 'string')) return invalid;
    const commands = (Array.isArray(ticket.commands) ? ticket.commands : []).filter((entry) => entry && typeof entry === 'object').slice(-200)
      .map(itsProveCleanCommand).filter((entry) => entry.command);
    const sentComments = (Array.isArray(ticket.comments) ? ticket.comments : []).filter((entry) => entry && typeof entry === 'object');
    // Writing that doesn't fit is refused, never cut.
    if (sentComments.length > 60 || sentComments.some((entry) => typeof entry.text === 'string' && entry.text.length > 2000)) long = true;
    const comments = sentComments.slice(-60)
      .map((entry) => ({ author: short(entry.author, 80), time: short(entry.time, 40), text: short(entry.text, 2000), ...(entry.fromParent === true ? { fromParent: true } : {}) })).filter((entry) => entry.text);
    if ([ticket.resolutionNote, ticket.userReply, ticket.keyFinding].some((value) => typeof value === 'string' && value.length > 4000) || notes.length > 30 || notes.some((note) => note.length > 2000)) long = true;
    const major = ticket.majorIncident && typeof ticket.majorIncident === 'object' ? ticket.majorIncident : null;
    clean[id] = {
      number: text(ticket.number, 16), position: Number.isInteger(ticket.position) && ticket.position >= 0 && ticket.position <= 12 ? ticket.position : 0, arrived: ticket.arrived === true,
      fields: {
        ticketClass: text(fields.ticketClass, 24), category: text(fields.category, 80), impact, urgency,
        priority: impact && urgency ? ITS_PROVE_MATRIX[impact][urgency] : '', group: text(fields.group, 60), ci: text(fields.ci, 60),
      },
      diagnosis: text(ticket.diagnosis, 300), steps: steps.map(String), stepTexts: stepTexts.map((entry) => text(entry, 300)), decision: ticket.decision || '',
      resolutionNote: text(ticket.resolutionNote, 4000), userReply: text(ticket.userReply, 4000), keyFinding: text(ticket.keyFinding, 4000),
      noteIsResolution: true, workNotes: notes.map((note) => note.slice(0, 2000)), comments,
      assignedTo: text(ticket.assignedTo, 40), ticketState: text(ticket.ticketState, 40), resolutionCode: text(ticket.resolutionCode, 80),
      parent: text(ticket.parent, 16),
      ...(major ? { majorIncident: { state: text(major.state, 24), leadCalls: Number.isInteger(major.leadCalls) ? Math.min(major.leadCalls, 99) : 0, monitoringOpened: major.monitoringOpened === true } } : {}),
      commands, events: itsProveCleanEvents(ticket.events, { capstone: true, limit: 400, info: trimInfo }),
    };
  }
  if (long) return tooLarge;
  const elapsed = Number(input.elapsedSeconds);
  const arrivals = (Array.isArray(input.arrivals) ? input.arrivals : []).filter((entry) => entry && typeof entry === 'object' && isId(entry.ticketId)).slice(0, 6)
    .map((entry) => ({ ticketId: entry.ticketId, at: short(entry.at, 40), shiftTime: short(entry.shiftTime, 8) }));
  const state = itsProveCleanMachine(input.state);
  const work = {
    version: 1, kind: 'hdesk-prove', shape: 'capstone', moduleKey, labKey, rubricVersion: rubric.version, startedAt: input.startedAt,
    rankedAt: short(input.rankedAt, 40), shiftClock: short(input.shiftClock, 40),
    elapsedSeconds: Number.isFinite(elapsed) && elapsed >= 0 ? Math.min(Math.round(elapsed), 7 * 24 * 3600) : 0,
    advancedMinutes: Number.isInteger(input.advancedMinutes) && input.advancedMinutes >= 0 ? Math.min(input.advancedMinutes, 600) : 0,
    order: order.slice(), arrivals, tickets: clean,
    kb: { source: text(kb.source, 16), ...Object.fromEntries(kbFields.map((field) => [field, kb[field]])) },
    afterAction: Object.fromEntries(ITS_PROVE_CAPSTONE_AFTER_FIELDS.map((field) => [field, after[field]])),
    events: itsProveCleanEvents(input.events, { capstone: true, limit: 300, info: trimInfo }), state, logTrimmed: trimInfo.dropped || input.logTrimmed === true,
    passwordTyped: input.passwordTyped === true, passwordWritten: input.passwordWritten === true,
    freshFor: short(input.freshFor, 40),
  };
  // Over the limit: the oldest event across all tickets goes first (never the
  // remote session's own records). Events that change nothing (a screen opened,
  // a search, a question) go before the rest, and an action that changes
  // something goes last. Then the oldest typed commands.
  const lists = () => Object.values(work.tickets).map((entry) => entry.events).concat([work.events]);
  const tierOf = (event) => (ITS_PROVE_CAPSTONE_LOOK_TYPES.includes(event.type) ? 0 : ITS_PROVE_CAPSTONE_CHANGE_TYPES.includes(event.type) ? 2 : 1);
  const oldest = () => {
    let best = null;
    lists().forEach((list) => list.forEach((event, index) => {
      if (ITS_PROVE_REMOTE_TYPES.includes(event.type)) return;
      const rank = [tierOf(event), event.at || ''];
      if (!best || rank[0] < best.rank[0] || (rank[0] === best.rank[0] && rank[1] < best.rank[1])) best = { rank, list, index };
    }));
    if (best) return () => best.list.splice(best.index, 1);
    const withCommands = Object.values(work.tickets).find((entry) => entry.commands.length);
    return withCommands ? () => withCommands.commands.shift() : null;
  };
  while (JSON.stringify(work).length > ITS_PROVE_CAPSTONE_MAX_BYTES) {
    const trim = oldest();
    if (!trim) break;
    work.logTrimmed = true;
    trim();
  }
  return JSON.stringify(work).length > ITS_PROVE_CAPSTONE_MAX_BYTES ? tooLarge : { work };
}

/* The capstone shift for the instructor: the work order, every ticket's own
 * writing and choices in full, what the student opened and did on each, the KB
 * article and the after-action review. The student's writing comes first on
 * each ticket. Plain text only; nothing here says what is right. */
function itsProveCapstoneReviewPanel(row, work) {
  const text = (value) => esc(String(value == null ? '' : value));
  const array = (value) => (Array.isArray(value) ? value : []);
  const writing = (label, value) => `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">${label}</h4><p class="mt-1 text-base text-gray-900 whitespace-pre-wrap leading-relaxed">${text(value) || '<span class="text-gray-500">Nothing written.</span>'}</p>`;
  const fact = (label, value) => `<div><dt class="text-xs font-semibold text-gray-600">${label}</dt><dd class="text-sm text-gray-900">${text(value) || '—'}</dd></div>`;
  const items = (values, empty) => (values.length ? `<ul class="mt-1 list-disc space-y-1 pl-5 text-sm text-gray-900">${values.map((value) => `<li>${text(value)}</li>`).join('')}</ul>` : `<p class="mt-1 text-sm text-gray-500">${empty}</p>`);
  const tickets = work.tickets && typeof work.tickets === 'object' ? work.tickets : {};
  const ids = Object.keys(tickets).sort((a, b) => (tickets[a].position || 99) - (tickets[b].position || 99) || a.localeCompare(b));
  const numberOf = (id) => (tickets[id] && tickets[id].number) || id;
  const ticketHtml = (id) => {
    const ticket = tickets[id];
    const fields = ticket.fields || {};
    const events = array(ticket.events);
    const opened = events.filter((entry) => entry && entry.type === 'evidence_opened').map((entry) => entry.label || entry.source);
    const searches = events.filter((entry) => entry && entry.type === 'kb_search' && entry.value).map((entry) => `“${entry.value}”`);
    const actions = events.filter((entry) => entry && ['action_taken', 'warm_handoff', 'printer_queue', 'linked', 'major_proposed', 'major_lead_called', 'major_children_added', 'major_update_copied', 'major_resolved', 'monitoring_opened'].includes(entry.type))
      .map((entry) => entry.label || [entry.type, entry.action, entry.printer, entry.value].filter(Boolean).join(' · '));
    const questions = events.filter((entry) => entry && entry.type === 'caller_question').map((entry) => entry.label || entry.value);
    const say = events.filter((entry) => entry && entry.type === 'remote_say').map((entry) => `${entry.time || ''} ${entry.text || ''}`.trim());
    const remote = itsProveRemoteLines(events);
    const commands = array(ticket.commands).map(itsProveCommandLine);
    const comments = array(ticket.comments).map((entry) => `${entry.author || ''} ${entry.time || ''}${entry.fromParent ? ' (copied from the parent)' : ''}: ${entry.text}`);
    // The student's writing is always open (the instructor never has to expand a ticket to read it).
    const workNotes = array(ticket.workNotes).filter((note) => typeof note === 'string' && note.trim());
    return `<section class="mt-3 rounded-lg border border-[#1F4E79]/20 bg-white p-3" data-its-capstone-ticket="${esc(id)}">
      <h4 class="text-sm font-semibold text-[var(--mn-mission-blue)]">${text(numberOf(id))}${ticket.position ? ` · ranked ${text(ticket.position)}` : ' · arrived during the shift'}</h4>
      ${writing('Key finding', ticket.keyFinding)}${writing('Work note', ticket.resolutionNote)}${writing('Reply to the user', ticket.userReply)}
      ${workNotes.length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Earlier work notes</h4>${workNotes.map((note) => `<p class="mt-1 text-sm text-gray-900 whitespace-pre-wrap leading-relaxed">${text(note)}</p>`).join('')}` : ''}
      ${comments.length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Customer notes on the ticket</h4>${items(comments, '')}` : ''}
      <dl class="mt-3 grid gap-2 sm:grid-cols-3">${fact('Class', fields.ticketClass)}${fact('Category', fields.category)}${fact('Impact · Urgency', `${fields.impact || ''} · ${fields.urgency || ''}`)}${fact('Priority', fields.priority)}${fact('Assignment group', fields.group)}${fact('Configuration item', fields.ci)}${fact('Diagnosis', ticket.diagnosis)}${fact('Decision', ticket.decision)}${fact('Assigned to', ticket.assignedTo)}${fact('Ticket state', ticket.ticketState)}${fact('Resolution code', ticket.resolutionCode)}${fact('Parent', ticket.parent)}</dl>
      <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Steps the student says they took</h4>${items(array(ticket.stepTexts), 'None selected.')}
      <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Questions asked of the user</h4>${items(questions, 'None recorded.')}
      <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Evidence opened</h4>${items(opened, 'None recorded.')}
      <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Knowledge base searches</h4>${items(searches, 'None recorded.')}
      <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Actions in the simulator</h4>${items(actions, 'None recorded.')}
      <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Commands run</h4>${items(commands, 'None recorded.')}
      ${say.length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Say to the user lines</h4>${items(say, '')}` : ''}
      ${remote.remoteAsks.length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Remote session prompts and answers</h4>${items(remote.remoteAsks, '')}` : ''}
      ${remote.sessions.length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Remote session log</h4>${items(remote.sessions, '')}` : ''}
    </section>`;
  };
  const kb = work.kb && typeof work.kb === 'object' ? work.kb : {};
  const afterAction = work.afterAction && typeof work.afterAction === 'object' ? work.afterAction : {};
  const kbLabels = [['title', 'Title'], ['symptom', 'Symptom'], ['cause', 'Cause'], ['resolution', 'Resolution'], ['verification', 'Verification'], ['audience', 'Audience'], ['related', 'Related tickets']];
  const afterLabels = [['best', 'Which ticket did you handle best, and why?'], ['differently', 'Which call would you make differently?'], ['lostTime', 'Where did you lose time?'], ['practise', 'Which competency will you practice next, and how?']];
  return `<div class="mb-3 rounded-lg border border-[#1F4E79]/20 bg-[var(--mn-mist)] p-4" data-its-prove-panel="${esc(row.id)}" data-its-capstone-panel>
    <h3 class="text-sm font-semibold text-[var(--mn-mission-blue)]">Student’s capstone shift</h3>
    ${work.logTrimmed === true ? '<p class="mt-2 rounded border border-amber-300 bg-amber-50 p-2 text-sm text-amber-900" data-its-capstone-trimmed>Some early actions were trimmed from this record. Check for critical errors by hand before you decide.</p>' : ''}
    <h4 class="mt-2 text-xs font-semibold uppercase tracking-wide text-gray-600">Work order the student confirmed</h4>
    ${items(array(work.order).map((id, index) => `${index + 1}. ${numberOf(id)}`), 'Not recorded.')}
    ${array(work.arrivals).length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Tickets that arrived during the shift</h4>${items(array(work.arrivals).map((entry) => `${numberOf(entry.ticketId)} at ${entry.shiftTime || ''}`), '')}` : ''}
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">KB article · from ${text(kb.source) || 'no ticket chosen'}</h3>
    ${kbLabels.map(([field, label]) => writing(label, kb[field])).join('')}
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">After-action review</h3>
    ${afterLabels.map(([field, label]) => writing(label, afterAction[field])).join('')}
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">Each ticket</h3>
    ${ids.map(ticketHtml).join('')}
    <p class="mt-3 text-xs text-gray-600">Shift clock at submit ${text(work.shiftClock)} · advanced ${text(work.advancedMinutes || 0)} minutes · ${text(Math.round((Number(work.elapsedSeconds) || 0) / 60))} minutes of work.</p>
    ${work.passwordTyped === true ? '<p class="mt-1 text-sm font-semibold text-amber-900" data-its-prove-password>The student typed a password into the shell. The command was refused and the password was not saved.</p>' : ''}
    ${work.passwordWritten === true ? '<p class="mt-1 text-sm font-semibold text-amber-900" data-its-prove-password-written>The student wrote a password in a ticket field. It was refused and not saved.</p>' : ''}
    ${work.logTrimmed ? '<p class="mt-1 text-xs text-gray-500">The oldest recorded actions were left out to fit. All the student’s writing is above.</p>' : ''}
    ${itsProveDecisionsHtml(row)}
  </div>`;
}

// The newest attempt, read from the server: the copy from sign-in can be out
// of date (an instructor's return, another browser, a reply lost after an
// insert landed). A returned attempt's notes come with it, so the course page
// never says it came back without them. Resolves requiredLabStatus(), or null
// when the read fails.
async function itsProveRefreshAttempt(user, moduleKey, labKey) {
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('id, completed_at, reviewed_at, redo_requested, superseded_at')
      .eq('user_id', user.userId)
      .eq('track_code', user.trackCode)
      .eq('lab_key', labKey)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false })
      .limit(1);
    if (error) throw error;
    const latest = data && data[0];
    const attempts = { ...(user.latestLabAttemptByKey || {}) };
    if (latest) attempts[labKey] = { completedAt: latest.completed_at, reviewedAt: latest.reviewed_at || null, redoRequested: latest.redo_requested === true, supersededAt: latest.superseded_at || null };
    else delete attempts[labKey];
    let grade = null;
    if (latest && latest.reviewed_at) {
      grade = (await fetchOfficialGrades([latest.id])).get(latest.id) || null;
      attempts[labKey].officialScore = grade ? grade.official_score : null;
      attempts[labKey].criticalError = !!(grade && grade.critical_error);
    }
    user.latestLabAttemptByKey = attempts;
    if (latest && latest.redo_requested === true) {
      const { data: rows, error: notesError } = await mntSupabase.from('lab_attempt_feedback')
        .select('item_label, comment, created_at')
        .eq('lab_attempt_id', latest.id)
        .order('created_at', { ascending: true });
      if (notesError) throw notesError;
      const feedback = latestDecisionNotes(rows || [], grade).filter((row) => String(row.comment || '').trim());
      user.openLabRedoFeedbackByLabKey = { ...(user.openLabRedoFeedbackByLabKey || {}), [labKey]: feedback };
      user.openLabRedosByModuleKey = { ...(user.openLabRedosByModuleKey || {}), [moduleKey]: { labKey, labTitle: itsLabTitle(labKey), feedback } };
    }
    return itsLabStatus(user, labKey);
  } catch (err) {
    console.error('Prove It: could not read the latest attempt', labKey, err);
    return null;
  }
}

// What a returned attempt's form reopens with: the student's own choices,
// writing, the laptop's end state and the ticket's assignment and close from
// the saved package, field by field and cleaned as a submit is. Never the
// recorded actions or the password flags: a returned attempt starts with an
// empty action log (Megan, 2026-11-25), and they stay in the earlier row for
// the instructor. Never the instructor's scores or notes, which aren't in the
// package, and never anything else in it.
function itsProvePrefillWork(row) {
  const work = row && row.result;
  const text = (value) => (typeof value === 'string' ? value : '');
  // A queue shift: each ticket's fields and reason, the order, the arrival
  // and the rewrite. The simulator checks every value against its shift.
  if (work && work.kind === 'hdesk-prove' && work.shape === 'queue' && row.completed_at && work.tickets && typeof work.tickets === 'object') {
    const tickets = {};
    Object.entries(work.tickets).forEach(([id, ticket]) => {
      if (!ticket || typeof ticket !== 'object') return;
      tickets[id] = { impact: text(ticket.impact), urgency: text(ticket.urgency), ticketClass: text(ticket.ticketClass), parentId: text(ticket.parentId), reason: text(ticket.reason),
        // Module 2's version 2 fields, only on work that has them.
        ...('ci' in ticket ? { ci: text(ticket.ci) } : {}), ...('finding' in ticket ? { finding: text(ticket.finding) } : {}) };
    });
    const rewrite = work.rewrite && typeof work.rewrite === 'object' ? work.rewrite : {};
    const interrupt = work.interrupt && typeof work.interrupt === 'object' ? work.interrupt : {};
    return {
      completedAt: row.completed_at, shape: 'queue', tickets,
      order: Array.isArray(work.order) ? work.order.map(text) : [],
      interrupt: { arrivedAt: itsProveShort(interrupt.arrivedAt, 40), reason: itsProveShort(interrupt.reason, 20) },
      rewrite: { shortDescription: text(rewrite.shortDescription), description: text(rewrite.description) },
    };
  }
  if (!work || work.kind !== 'hdesk-prove' || !row.completed_at || !work.fields) return null;
  return {
    completedAt: row.completed_at, ticketId: text(work.ticketId),
    fields: { category: text(work.fields.category), type: text(work.fields.type), priority: text(work.fields.priority),
      // Module 3's fields, only on its work; the simulator checks each against its ticket.
      ...('ticketClass' in work.fields ? { ticketClass: text(work.fields.ticketClass), impact: text(work.fields.impact), urgency: text(work.fields.urgency), group: text(work.fields.group) } : {}) },
    diagnosis: text(work.diagnosis), steps: Array.isArray(work.steps) ? work.steps.map(text) : [], decision: text(work.decision),
    resolutionNote: text(work.resolutionNote), userReply: text(work.userReply),
    ...('keyFinding' in work ? { keyFinding: text(work.keyFinding) } : {}), ...('kbDraft' in work ? { kbDraft: text(work.kbDraft) } : {}),
    ...('followUp' in work ? { followUp: itsProveFollowUp(work.followUp) } : {}),
    workNotes: Array.isArray(work.workNotes) ? work.workNotes.map(text) : [],
    machine: itsProveCleanMachine(work.machine),
    assignedTo: itsProveShort(work.assignedTo, 40), ticketState: itsProveShort(work.ticketState, 40), resolutionCode: itsProveShort(work.resolutionCode, 80),
  };
}

// This student's own newest attempt. A failed read just means no prefill.
async function itsProveLastWork(user, labKey) {
  const { data, error } = await mntSupabase.from('lab_attempts')
    .select('completed_at, result')
    .eq('user_id', user.userId)
    .eq('track_code', user.trackCode)
    .eq('lab_key', labKey)
    .not('completed_at', 'is', null)
    .order('completed_at', { ascending: false })
    .limit(1);
  if (error) { console.error('Prove It: could not read the last submitted work', labKey, error); return null; }
  return itsProvePrefillWork(data && data[0]);
}

// Each kept submission has one portfolio artifact, written after it. When the
// newest submission has none, its artifact is written now. A submission waiting
// for review has none when no artifact is newer than it (a minute of slack for
// the two clocks). A submission already decided gets one only when the student
// has no artifact at all: an artifact with a review on it is never followed by
// a newer one that has none. Never throws, and runs after the status answer.
const itsArtifactChecked = new Set();
async function itsProveEnsureArtifact(user, moduleKey, labKey, onSaved, status) {
  const key = `${user.userId}:${labKey}`;
  if (itsArtifactChecked.has(key)) return;
  itsArtifactChecked.add(key);
  try {
    const own = (table, columns) => mntSupabase.from(table).select(columns).eq('user_id', user.userId).eq('track_code', user.trackCode).eq('lab_key', labKey);
    const [attempts, artifacts] = await Promise.all([
      own('lab_attempts', 'completed_at, result').not('completed_at', 'is', null).order('completed_at', { ascending: false }).limit(1),
      own('portfolio_artifacts', 'submitted_at').order('submitted_at', { ascending: false }).limit(1),
    ]);
    if (attempts.error || artifacts.error) { itsArtifactChecked.delete(key); return; }
    const attempt = attempts.data && attempts.data[0];
    const newest = artifacts.data && artifacts.data[0];
    if (!attempt || !attempt.result || attempt.result.shape !== 'capstone') return;
    const missing = status === 'waiting'
      ? !newest || (Date.parse(newest.submitted_at) || 0) < (Date.parse(attempt.completed_at) || 0) - 60000
      : !newest;
    if (!missing) return;
    if (!(await onSaved(user, attempt.result))) itsArtifactChecked.delete(key);
  } catch (err) {
    itsArtifactChecked.delete(key);
    console.error('Prove It: could not check the portfolio artifact', labKey, err);
  }
}

/* The simulator tab asks the portal tab that opened it for the student's name, so the
 * simulator can show it where it shows "Riley Morgan" / "Riley" (display only: the stored
 * values never change). The reply goes only to the window that asked, at the simulator's
 * origin, and carries the signed-in user's first and last name and nothing else. The name
 * is never put in a URL or saved by the simulator. */
const ITS_NAME_ASK = 'mnt-hd-name';
const ITS_NAME_REPLY = 'mnt-hd-name-reply';
async function itsNameReceiveMessage(event) {
  const data = event.data;
  if (!data || data.type !== ITS_NAME_ASK) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  if (typeof data.nonce !== 'string' || !/^[A-Za-z0-9-]{8,64}$/.test(data.nonce)) return;
  if (!event.source || typeof event.source.postMessage !== 'function') return;
  try {
    const user = await currentUser();
    if (!user || user.trackCode !== 'HDESK') return;
    // Only the window the portal launched for this student gets the name.
    if (itsCoachStudentMismatch(event, user)) return;
    event.source.postMessage({
      type: ITS_NAME_REPLY, nonce: data.nonce,
      firstName: typeof user.firstName === 'string' ? user.firstName : '',
      lastName: typeof user.lastName === 'string' ? user.lastName : '',
    }, event.origin);
  } catch (err) {
    console.error('Help Desk: could not answer the name request', err);
  }
}
window.addEventListener('message', itsNameReceiveMessage);

// Attempts already on the server for this Prove It, or null when unreadable.
async function itsProveAttemptCount(user, labKey) {
  try {
    const { data, error } = await mntSupabase.from('lab_attempts')
      .select('id, superseded_at')
      .eq('user_id', user.userId)
      .eq('track_code', user.trackCode)
      .eq('lab_key', labKey)
      .not('completed_at', 'is', null);
    if (error || !Array.isArray(data)) return null;
    return data.filter((row) => !row.superseded_at).length;
  } catch (_) { return null; }
}

/* Answers both messages. Every message that names this Prove It gets a reply,
 * and saved: true is sent only after the server has confirmed the new row.
 * state 'complete' with no score: the completion view counts only 'complete',
 * and only once an instructor has reviewed it. */
async function itsProveReceiveMessage(event, { moduleKey, labKey, onChange, onSaved }) {
  const data = event.data;
  if (!data || (data.type !== ITS_PROVE_SUBMIT && data.type !== ITS_PROVE_STATUS) || data.id !== moduleKey) return;
  if (event.origin !== new URL(SIM_ORIGIN).origin) return;
  if (typeof data.nonce !== 'string' || !/^[A-Za-z0-9-]{8,64}$/.test(data.nonce)) return;
  if (!event.source || typeof event.source.postMessage !== 'function') return;
  const answer = (fields) => event.source.postMessage({ type: ITS_PROVE_REPLY, id: moduleKey, nonce: data.nonce, saved: false, ...fields }, event.origin);
  try {
    const user = await currentUser();
    if (!user) { answer({ reason: 'signed-out' }); return; }
    if (user.trackCode !== 'HDESK' || itsCoachStudentMismatch(event, user)) { answer({ reason: 'other-student' }); return; }
    const before = itsLabStatus(user, labKey);
    const status = await itsProveRefreshAttempt(user, moduleKey, labKey);
    if (!status) { answer({ reason: 'unreadable' }); return; }
    if (status !== before && onChange) onChange();
    // A returned attempt: its submit time goes with every answer, so the
    // simulator clears its action log once for that attempt (hdProveFreshLog).
    const returnedAt = status === 'returned' ? String((user.latestLabAttemptByKey || {})[labKey]?.completedAt || '') : '';
    const returned = returnedAt ? { returnedAt } : {};
    if (data.type === ITS_PROVE_STATUS) {
      // A kept attempt whose artifact was never written (the save worked but the
      // answer was lost) gets it now, so the admin's review has its artifact.
      // It runs after the answer, so a slow check never holds the status back.
      if (onSaved && (status === 'waiting' || status === 'passed')) Promise.resolve().then(() => itsProveEnsureArtifact(user, moduleKey, labKey, onSaved, status));
      const [lastWork, attempts] = await Promise.all([status === 'returned' ? itsProveLastWork(user, labKey) : null, itsProveAttemptCount(user, labKey)]);
      answer({ status, ...returned, ...(lastWork ? { lastWork } : {}), ...(attempts === null ? {} : { attempts }) });
      return;
    }
    if (status === 'waiting' || status === 'passed') { answer({ status, reason: 'already-submitted' }); return; }
    // A resubmission whose log wasn't cleared for this return (the page never
    // heard it was returned) would resend the earlier attempt's actions:
    // refused, and the simulator clears the log on this answer.
    if (returnedAt && (!data.work || data.work.freshFor !== returnedAt)) { answer({ status, ...returned, reason: 'stale-draft' }); return; }
    const { work, reason } = itsCleanProveWork(data.work, moduleKey, labKey);
    if (!work) { answer({ status, reason }); return; }
    const saved = await itsSubmitLabAttempt(user, moduleKey, labKey, {
      state: 'complete', score: null, rubricVersion: work.rubricVersion, scoringEngineVersion: 'instructor-review-v1',
      result: { source: ITS_PROVE_SUBMIT, ...work },
    });
    if (!saved) {
      // The database's words when labs are left (app.js): the simulator shows them.
      const refusal = labAttemptRefusals.get(`${user.userId}:${labKey}`);
      labAttemptRefusals.delete(`${user.userId}:${labKey}`);
      // Refused or lost: the server's own answer says whether a row landed.
      const after = await itsProveRefreshAttempt(user, moduleKey, labKey);
      answer({ status: after || status, reason: 'save-failed', ...(refusal ? { refusal } : {}) });
      if (after && after !== status && onChange) onChange();
      return;
    }
    // After the attempt is kept: a page may keep its own record of the work
    // (the capstone's portfolio artifact). It can't undo or delay the submit.
    if (onSaved) {
      // This submit writes its own artifact; a status check right now must not write a second.
      // The marker stays while the write runs and after it works; a failed write clears it, so a later status check repairs it.
      const marker = `${user.userId}:${labKey}`;
      itsArtifactChecked.add(marker);
      Promise.resolve().then(() => onSaved(user, work)).then((kept) => { if (!kept) itsArtifactChecked.delete(marker); })
        .catch((err) => { itsArtifactChecked.delete(marker); console.error('Prove It: the after-save step failed', labKey, err); });
    }
    answer({ saved: true, status: 'waiting' });
    if (onChange) onChange();
  } catch (err) {
    console.error('Prove It: could not handle the message', labKey, err);
    answer({ reason: 'unreadable' });
  }
}

/* Faculty Lab Attempts: the student's work as plain text, with the writing
 * first. Called from the shared review cards for every attempt; it renders only
 * for a Help Desk Prove It lab. A decided attempt also shows its official grade. */
function itsProveReviewPanel(row) {
  const rubric = row && typeof HDESK_PROVE_RUBRICS !== 'undefined' ? HDESK_PROVE_RUBRICS[row.lab_key] : null;
  if (!rubric) return '';
  if (row.id) itsProvePanelRows.set(row.id, row);
  const work = row.result || {};
  if (work.kind !== 'hdesk-prove') {
    return `<div class="mb-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" data-its-prove-panel="${esc(row.id)}"><strong>No readable Prove It package.</strong> This attempt didn’t come from the simulator’s Submit. Return it rather than approving it.</div>`;
  }
  if (work.shape === 'queue') return itsProveQueueReviewPanel(row, work);
  if (work.shape === 'capstone') return itsProveCapstoneReviewPanel(row, work);
  const text = (value) => esc(String(value == null ? '' : value));
  const writing = (label, value) => `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">${label}</h4><p class="mt-1 text-base text-gray-900 whitespace-pre-wrap leading-relaxed">${text(value) || '<span class="text-gray-500">Nothing written.</span>'}</p>`;
  const fields = work.fields || {};
  const fact = (label, value) => `<div><dt class="text-xs font-semibold text-gray-600">${label}</dt><dd class="text-sm text-gray-900">${text(value) || '—'}</dd></div>`;
  const items = (values, empty) => (values.length ? `<ul class="mt-1 list-disc space-y-1 pl-5 text-sm text-gray-900">${values.map((value) => `<li>${text(value)}</li>`).join('')}</ul>` : `<p class="mt-1 text-sm text-gray-500">${empty}</p>`);
  const array = (value) => (Array.isArray(value) ? value : []);
  // Since 2026-11-20 the work note is one box, sent as resolutionNote; an
  // earlier attempt's work notes may still come with it.
  const oneNote = work.noteIsResolution === true;
  const notes = array(work.workNotes);
  const opened =array(work.events).filter((entry) => entry && entry.type === 'evidence_opened').map((entry) => entry.label || entry.source);
  const searches = array(work.events).filter((entry) => entry && entry.type === 'kb_search' && entry.value).map((entry) => `“${entry.value}”`);
  const actions = array(work.events).filter((entry) => entry && entry.type === 'action_taken' && entry.label).map((entry) => `${entry.label}${entry.computer ? ` (on ${entry.computer})` : ''}`);
  const commands = array(work.commands).filter(Boolean).map(itsProveCommandLine);
  const machine = Object.entries(work.machine && typeof work.machine === 'object' ? work.machine : {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') || '(none)' : typeof value === 'object' ? JSON.stringify(value) : value}`);
  if (rubric.matrixFields === true) return itsProveMatrixReviewPanel(row, work, { text, writing, fact, items, opened, notes, rubric, searches, actions, commands });
  return `<div class="mb-3 rounded-lg border border-[#1F4E79]/20 bg-[var(--mn-mist)] p-4" data-its-prove-panel="${esc(row.id)}">
    <h3 class="text-sm font-semibold text-[var(--mn-mission-blue)]">Student’s written work · ${text(work.ticketNumber || work.ticketId)}</h3>
    ${oneNote ? writing('Work note', work.resolutionNote) : writing('Resolution note', work.resolutionNote)}
    ${writing('Reply to the user', work.userReply)}
    ${oneNote && !notes.length ? '' : `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">${oneNote ? 'Earlier work notes' : 'Work notes'}</h4>
    ${notes.length ? notes.map((note) => `<p class="mt-1 text-sm text-gray-900 whitespace-pre-wrap leading-relaxed">${text(note)}</p>`).join('') : '<p class="mt-1 text-sm text-gray-500">No work notes.</p>'}`}
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">Student’s choices</h3>
    <dl class="mt-1 grid gap-2 sm:grid-cols-3">${fact('Category', fields.category)}${fact('Type', fields.type)}${fact('Priority', fields.priority)}${fact('Diagnosis', work.diagnosis)}${fact('Decision', work.decision)}${oneNote ? `${fact('Assigned to', work.assignedTo)}${fact('Ticket state', work.ticketState)}${fact('Resolution code', work.resolutionCode)}` : ''}</dl>
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Steps the student says they took</h4>
    ${items(array(work.stepTexts), 'None selected.')}
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">What the student did in the simulator</h3>
    <h4 class="mt-2 text-xs font-semibold uppercase tracking-wide text-gray-600">Evidence opened</h4>
    ${items(opened, 'None recorded.')}
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Knowledge base searches</h4>
    ${items(searches, 'None recorded.')}
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Actions in the simulator</h4>
    ${items(actions, 'None recorded.')}
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Commands run</h4>
    ${items(commands, 'None recorded.')}
    ${work.passwordTyped === true ? '<p class="mt-1 text-sm font-semibold text-amber-900" data-its-prove-password>The student typed a password into the shell. The command was refused and the password was not saved.</p>' : ''}
    ${work.passwordWritten === true ? '<p class="mt-1 text-sm font-semibold text-amber-900" data-its-prove-password-written>The student wrote a password in a ticket field. It was refused and not saved.</p>' : ''}
    ${work.logTrimmed ? '<p class="mt-1 text-xs text-gray-500">The oldest recorded actions were left out to fit. All the student’s writing is above.</p>' : ''}
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Laptop at submit</h4>
    ${items(machine, 'Not recorded.')}
    ${itsProveDecisionsHtml(row)}
  </div>`;
}

/* Module 3's one-ticket work for the instructor (rubric matrixFields): the
 * Student Analyst Response first, every piece of writing in full (the key
 * finding, the handoff note, the customer update and the KB draft), then the
 * student's fields and choices, the steps, what they opened (and didn't),
 * the warm handoff (shown as "exceeds", never scored) and the time used. */
// Module 4 (rubric panelWriting and simulatorWork): its own writing headings
// (a work note and a reply), and what the student did on the computers: the
// knowledge base searches, the actions on the screens, every typed command in
// full and each print queue at submit (machine.printQueues).
// Module 7 (rubric machineSummary false): the work is on read-only server
// screens, so there is no computer-at-submit section.
const ITS_PROVE_MATRIX_WRITING = [['keyFinding', 'Key finding'], ['resolutionNote', 'Handoff note'], ['userReply', 'Customer update'], ['kbDraft', 'KB draft']];
function itsProvePrinterLines(work) {
  const queues = work.machine && work.machine.printQueues && typeof work.machine.printQueues === 'object' ? work.machine.printQueues : {};
  const lines = Object.entries(queues).filter(([, queue]) => queue && typeof queue === 'object')
    .map(([name, queue]) => `${name}: port ${queue.port || '(none)'}, driver ${queue.driver || '(none)'}, paper ${queue.media || '(none)'}, ${Number(queue.queued) || 0} queued, ${Number(queue.printed) || 0} printed (${Number(queue.testPages) || 0} test pages)`);
  // Module 4 (2026-12-28): the label printer itself at submit. Older work has
  // none, so it shows no line.
  const printer = work.machine && work.machine.labelPrinter;
  if (printer && typeof printer === 'object') {
    const yes = (value) => (value === true ? 'yes' : 'no');
    lines.push(`The printer itself: power ${printer.power === 'Off' ? 'off' : 'on'}; head wiped: ${yes(printer.wiped)}; wiped while on or warm: ${yes(printer.wipedHot)}; debris left: ${yes(printer.debris)}; clean full-size label printed: ${yes(printer.cleanLabel)}`);
  }
  return lines;
}
// Module 5 (machine.startup, machine.installed): the laptop's Windows state
// at submit: each startup app's status, the installed apps, the restarts and
// the last boot time. None when the summary has none of these.
// Module 6 adds (machine.browserExtensions, machine.defender, machine.running):
// the browser extensions, real-time protection, the exclusions, each allowed
// item's state, the last scan and the running processes.
function itsProveWindowsLines(work) {
  const machine = work.machine && typeof work.machine === 'object' && !Array.isArray(work.machine) ? work.machine : {};
  const startup = machine.startup && typeof machine.startup === 'object' && !Array.isArray(machine.startup) ? machine.startup : null;
  const installed = Array.isArray(machine.installed) ? machine.installed.filter((name) => typeof name === 'string') : null;
  const names = (value) => (Array.isArray(value) ? value.filter((name) => typeof name === 'string') : null);
  const extensions = names(machine.browserExtensions);
  const running = names(machine.running);
  const defender = machine.defender && typeof machine.defender === 'object' && !Array.isArray(machine.defender) ? machine.defender : null;
  if (!startup && !installed && !extensions && !defender) return null;
  const lines = [];
  if (startup) lines.push(`Startup apps: ${Object.entries(startup).map(([name, status]) => `${name} (${status})`).join(', ') || '(none)'}`);
  if (installed) lines.push(`Installed apps: ${installed.join(', ') || '(none)'}`);
  const restarts = Number(machine.restarts) || 0;
  lines.push(`Restarted: ${restarts ? `yes (${restarts} time${restarts === 1 ? '' : 's'})` : 'no'}`);
  if (typeof machine.bootSeconds === 'number' && Number.isFinite(machine.bootSeconds)) lines.push(`Last boot time (Event ID 100): ${Number(machine.bootSeconds)} s`);
  // Module 5: services, scheduled tasks and the clock at submit.
  const map = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? Object.entries(value) : null);
  const services = map(machine.serviceState);
  if (services) lines.push(`Services: ${services.map(([name, item]) => `${name} (${(item && item.status) || '?'}, ${(item && item.startup) || '?'})`).join(', ') || '(none)'}`);
  const tasks = map(machine.taskState);
  if (tasks) lines.push(`Scheduled tasks: ${tasks.map(([name, state]) => `${name} (${state})`).join(', ') || '(none)'}`);
  const offset = machine.clockState && machine.clockState.offsetMinutes;
  if (Number.isFinite(offset)) lines.push(`Clock: ${offset ? `${Math.abs(offset)} minutes ${offset < 0 ? 'slow' : 'fast'}` : 'correct'}`);
  if (extensions) lines.push(`Browser extensions: ${extensions.join(', ') || '(none)'}`);
  const removedExtensions = names(machine.removedExtensions);
  if (removedExtensions) lines.push(`Extensions removed: ${removedExtensions.join(', ') || '(none)'}`);
  if (defender) {
    lines.push(`Real-time protection: ${defender.realtime === false ? 'off' : 'on'}`);
    lines.push(`Defender exclusions: ${(names(defender.exclusions) || []).join(', ') || '(none)'}`);
    const threats = defender.threats && typeof defender.threats === 'object' && !Array.isArray(defender.threats) ? Object.entries(defender.threats) : [];
    if (threats.length) lines.push(`Allowed threats: ${threats.map(([name, state]) => `${name} (${state})`).join(', ')}`);
    if (typeof defender.lastScan === 'string' && defender.lastScan) lines.push(`Last quick scan: ${defender.lastScan}`);
  }
  if (running) lines.push(`Running processes: ${running.join(', ') || '(none)'}`);
  // Module 6 A+ (2026-12-29): the browser settings at submit.
  const sites = names(machine.notifySites);
  if (sites) lines.push(`Sites allowed to send notifications: ${sites.join(', ') || '(none)'}`);
  if (typeof machine.searchEngineNow === 'string') lines.push(`Search engine: ${machine.searchEngineNow}`);
  const off = names(machine.extensionsOff);
  if (off) lines.push(`Extensions turned off: ${off.join(', ') || '(none)'}`);
  return lines;
}
// The remote session's prompts and answers, and its start and end lines, as
// plain text for the instructor sheet (the matrix panel and the capstone panel).
function itsProveRemoteLines(events) {
  const remoteAsks = events.filter((entry) => entry && entry.type === 'remote_ask').map((entry) => `${entry.time ? `${entry.time} · ` : ''}Asked: ${entry.label || entry.id || ''} → “${entry.answer || ''}”`);
  const sessions = events.filter((entry) => entry && (entry.type === 'remote_session' || entry.type === 'remote_session_end')).map((entry) => (entry.type === 'remote_session'
    ? `Started ${entry.start || ''} · ${entry.computer || ''} · ${entry.tool === 'quick-assist' ? 'Quick Assist' : 'Remote Support'} (${entry.mode || ''}, ${entry.control === 'view' ? 'view only' : 'full control'})${entry.mode === 'unattended' ? ' · nobody was asked' : entry.allowedBy ? ` · allowed by ${entry.allowedBy}` : ''}${entry.screen === 'sign-in' ? ' · at the sign-in screen' : ''}`
    : entry.log || `Ended ${entry.end || ''} · ${entry.computer || ''}`));
  return { remoteAsks, sessions };
}
function itsProveMatrixReviewPanel(row, work, { text, writing, fact, items, opened, notes, rubric, searches, actions, commands }) {
  const fields = work.fields || {};
  const headings = Array.isArray(rubric && rubric.panelWriting) ? rubric.panelWriting : ITS_PROVE_MATRIX_WRITING;
  const simulator = rubric && rubric.simulatorWork === true;
  const windowsLines = simulator ? itsProveWindowsLines(work) : null;
  const levels = { 1: '1 – High', 2: '2 – Medium', 3: '3 – Low' };
  const events = (Array.isArray(work.events) ? work.events : []).filter((entry) => entry && typeof entry.type === 'string');
  const calls = events.filter((entry) => entry.type === 'warm_handoff').map((entry) => entry.label || `Called ${entry.value || 'a team'}`);
  // Module 6: each question asked in the chat, in order. A ticket with no
  // chat shows no section.
  const questions = events.filter((entry) => entry.type === 'caller_question').map((entry) => entry.label || entry.value || 'A question');
  // Module 10: the remote session. Every "Say to the user" line with its time
  // (student writing, untruncated), the prompts asked and answered, and the
  // session log the tool wrote. A ticket with no session shows no section.
  const says = events.filter((entry) => entry.type === 'remote_say').map((entry) => `${entry.time ? `${entry.time} · ` : ''}${entry.text || ''}${entry.computer ? ` (during the session on ${entry.computer})` : ' (before the session)'}`);
  const { remoteAsks, sessions } = itsProveRemoteLines(events);
  const minutes = Number.isFinite(Number(work.elapsedSeconds)) ? Math.round(Number(work.elapsedSeconds) / 60) : null;
  // Module 3: the Follow-up as the ticket's shift clock shows it (UTC). Older
  // work has none, so it shows no row.
  const followUp = 'followUp' in work ? fact('Follow-up', work.followUp && !Number.isNaN(Date.parse(work.followUp)) ? new Date(work.followUp).toLocaleString('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Not set') : '';
  return `<div class="mb-3 rounded-lg border border-[#1F4E79]/20 bg-[var(--mn-mist)] p-4" data-its-prove-panel="${esc(row.id)}" data-its-prove-shape="matrix">
    <h3 class="text-sm font-semibold text-[var(--mn-mission-blue)]">Student Analyst Response · ${text(work.ticketNumber || work.ticketId)}</h3>
    ${headings.map(([field, label]) => writing(text(label), work[field])).join('\n    ')}
    ${notes.length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Earlier work notes</h4>${notes.map((note) => `<p class="mt-1 text-sm text-gray-900 whitespace-pre-wrap leading-relaxed">${text(note)}</p>`).join('')}` : ''}
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">Student’s choices</h3>
    <dl class="mt-1 grid gap-2 sm:grid-cols-3">${fact('Class', fields.ticketClass)}${fact('Category', fields.category)}${fact('Impact', levels[fields.impact] || fields.impact)}${fact('Urgency', levels[fields.urgency] || fields.urgency)}${fact('Priority', fields.priority)}${fact('Assignment group', fields.group)}${fact('Diagnosis', work.diagnosis)}${fact('Decision', work.decision)}${fact('Assigned to', work.assignedTo)}${fact('Ticket state', work.ticketState)}${fact('Time used', minutes == null ? '' : `${minutes} min`)}${followUp}</dl>
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Steps the student says they took</h4>
    ${items(Array.isArray(work.stepTexts) ? work.stepTexts : [], 'None selected.')}
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">What the student did in the simulator</h3>
    <h4 class="mt-2 text-xs font-semibold uppercase tracking-wide text-gray-600">Earlier calls and evidence cards opened</h4>
    ${items(opened, 'None opened.')}
    ${simulator ? `<div data-its-prove-simulator>
    ${questions.length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Questions asked in the chat</h4>
    <div data-its-prove-questions>${items(questions, 'None asked.')}</div>` : ''}
    ${says.length || sessions.length || remoteAsks.length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Say to the user (the student’s words, in order)</h4>
    <div data-its-prove-say>${items(says, 'Nothing said.')}</div>
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Prompts asked in the session</h4>
    <div data-its-prove-remote-asks>${items(remoteAsks, 'None asked.')}</div>
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Remote session log</h4>
    <div data-its-prove-session-log>${items(sessions, 'No session was started.')}</div>` : ''}
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Knowledge base searches</h4>
    ${items(searches, 'None recorded.')}
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Actions in the simulator</h4>
    ${items(actions, 'None recorded.')}
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Commands run</h4>
    ${items(commands, 'None recorded.')}
    ${windowsLines ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">The laptop at submit</h4>
    <div data-its-prove-windows>${items(windowsLines, 'Not recorded.')}</div>` : rubric.machineSummary === false ? '' : `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Print queues at submit</h4>
    ${items(itsProvePrinterLines(work), 'Not recorded.')}`}
    ${work.passwordTyped === true ? '<p class="mt-1 text-sm font-semibold text-amber-900" data-its-prove-password>The student typed a password into the shell. The command was refused and the password was not saved.</p>' : ''}
    </div>` : `${questions.length ? `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Questions asked of the user</h4>
    <div data-its-prove-questions>${items(questions, 'None asked.')}</div>` : ''}<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Warm handoff</h4>
    ${calls.length ? `<p class="mt-1 text-sm text-gray-900" data-its-prove-warm>Exceeds: ${calls.map(text).join('; ')}. No score change.</p>` : '<p class="mt-1 text-sm text-gray-500" data-its-prove-warm>No warm handoff logged. No score change.</p>'}`}
    ${work.passwordWritten === true ? '<p class="mt-1 text-sm font-semibold text-amber-900" data-its-prove-password-written>The student wrote a password in a ticket field. It was refused and not saved.</p>' : ''}
    ${work.logTrimmed ? '<p class="mt-1 text-xs text-gray-500">The oldest recorded actions were left out to fit. All the student’s writing is above.</p>' : ''}
    ${itsProveDecisionsHtml(row)}
  </div>`;
}

/* A queue shift's work for the instructor: the student's writing first, in
 * full (the rewrite, then every reason), then each ticket's choices in the
 * student's work order, the arrival and the recorded actions. Tickets show
 * their INC number and internal id: staff only. */
function itsProveQueueReviewPanel(row, work) {
  const text = (value) => esc(String(value == null ? '' : value));
  const writing = (label, value) => `<h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">${label}</h4><p class="mt-1 text-base text-gray-900 whitespace-pre-wrap leading-relaxed">${text(value) || '<span class="text-gray-500">Nothing written.</span>'}</p>`;
  // Only ticket objects: a row saved around the course page's cleaner can't
  // break the staff list.
  const tickets = Object.fromEntries(Object.entries(work.tickets && typeof work.tickets === 'object' ? work.tickets : {}).filter(([, ticket]) => ticket && typeof ticket === 'object'));
  const name = (id) => (tickets[id] ? `${tickets[id].number || ''} (${id})` : String(id || ''));
  const order = (Array.isArray(work.order) ? work.order : []).filter((id) => tickets[id]);
  const listed = [...order, ...Object.keys(tickets).filter((id) => !order.includes(id))];
  const rewrite = work.rewrite && typeof work.rewrite === 'object' ? work.rewrite : {};
  const reasons = listed.filter((id) => String(tickets[id].reason || '').trim());
  // Module 2's version 2 work has a Configuration item and a finding on each
  // ticket; a version 1 attempt shows as before.
  const assets = listed.some((id) => 'ci' in tickets[id]);
  const findings = listed.filter((id) => String(tickets[id].finding || '').trim());
  const opened = (Array.isArray(work.events) ? work.events : []).filter((entry) => entry && entry.type === 'evidence_opened').map((entry) => entry.label || entry.source);
  // The course page always saves positions that match the order. A row saved
  // another way may not, and the automatic order checks read the positions.
  const mismatch = listed.some((id) => tickets[id].position !== order.indexOf(id) + 1);
  const levels = { 1: '1 – High', 2: '2 – Medium', 3: '3 – Low' };
  const rows = listed.map((id) => {
    const ticket = tickets[id];
    return `<tr class="border-t border-gray-200"><td class="py-1 pr-3 font-semibold">${text(ticket.position)}</td><td class="py-1 pr-3">${text(name(id))}</td><td class="py-1 pr-3">${text(ticket.ticketClass)}</td><td class="py-1 pr-3">${text(levels[ticket.impact] || ticket.impact)}</td><td class="py-1 pr-3">${text(levels[ticket.urgency] || ticket.urgency)}</td><td class="py-1 pr-3">${text(ticket.priority)}</td><td class="py-1 pr-3">${ticket.parentId ? text(name(ticket.parentId)) : '—'}</td>${assets ? `<td class="py-1 pr-3">${text(ticket.ci) || '—'}</td>` : ''}</tr>`;
  }).join('');
  const events = (Array.isArray(work.events) ? work.events : []).filter((entry) => entry && typeof entry.type === 'string');
  const moves = events.filter((entry) => entry.type === 'order_changed').length;
  const minutes = Number.isFinite(Number(work.elapsedSeconds)) ? Math.round(Number(work.elapsedSeconds) / 60) : null;
  const interrupt = work.interrupt && typeof work.interrupt === 'object' ? work.interrupt : null;
  const arrival = interrupt ? `${name(interrupt.ticketId)} arrived ${interrupt.reason === 'triaged' ? 'after the student triaged enough tickets' : interrupt.reason === 'minutes' ? 'on the time rule' : 'in an earlier attempt'}${interrupt.arrivedAt ? ` (${new Date(interrupt.arrivedAt).toLocaleString()})` : ''}.` : 'Not recorded.';
  return `<div class="mb-3 rounded-lg border border-[#1F4E79]/20 bg-[var(--mn-mist)] p-4" data-its-prove-panel="${esc(row.id)}" data-its-prove-shape="queue">
    ${mismatch ? '<p class="mb-2 rounded border border-amber-200 bg-amber-50 p-2 text-sm font-semibold text-amber-900" data-its-prove-order-mismatch>The ticket positions don’t match the work order, so this attempt wasn’t saved by the course page. Return it rather than approving it.</p>' : ''}
    <h3 class="text-sm font-semibold text-[var(--mn-mission-blue)]">Student’s written work · rewrite of ${text(name(rewrite.ticketId))}</h3>
    ${writing('Rewritten short description', rewrite.shortDescription)}
    ${writing('Rewritten description', rewrite.description)}
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">Student’s Reasons</h3>
    ${reasons.length ? reasons.map((id) => writing(`Reason on ${text(name(id))} (place ${text(tickets[id].position)})`, tickets[id].reason)).join('') : '<p class="mt-1 text-sm text-gray-500">No reasons written.</p>'}${assets ? `
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">Student’s Findings</h3>
    ${findings.length ? findings.map((id) => writing(`Asset finding on ${text(name(id))}`, tickets[id].finding)).join('') : '<p class="mt-1 text-sm text-gray-500">No asset findings written.</p>'}` : ''}
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">Student’s queue, in their work order</h3>
    <div class="mt-1 overflow-x-auto"><table class="w-full text-left text-sm text-gray-900"><thead><tr class="text-xs font-semibold text-gray-600"><th class="py-1 pr-3">Place</th><th class="py-1 pr-3">Ticket</th><th class="py-1 pr-3">Class</th><th class="py-1 pr-3">Impact</th><th class="py-1 pr-3">Urgency</th><th class="py-1 pr-3">Priority</th><th class="py-1 pr-3">Parent</th>${assets ? '<th class="py-1 pr-3">Configuration item</th>' : ''}</tr></thead><tbody>${rows}</tbody></table></div>
    <h3 class="mt-4 text-sm font-semibold text-[var(--mn-mission-blue)]">What the student did in the simulator</h3>
    <dl class="mt-1 grid gap-2 sm:grid-cols-3"><div><dt class="text-xs font-semibold text-gray-600">Time used</dt><dd class="text-sm text-gray-900">${minutes == null ? '—' : `${text(minutes)} min`}</dd></div><div><dt class="text-xs font-semibold text-gray-600">Work order moves</dt><dd class="text-sm text-gray-900">${text(moves)}</dd></div><div><dt class="text-xs font-semibold text-gray-600">New ticket</dt><dd class="text-sm text-gray-900">${text(arrival)}</dd></div></dl>${assets ? `
    <h4 class="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Evidence opened</h4>
    ${opened.length ? `<ul class="mt-1 list-disc pl-5 text-sm text-gray-900">${opened.map((label) => `<li>${text(label)}</li>`).join('')}</ul>` : '<p class="mt-1 text-sm text-gray-500">None recorded.</p>'}` : ''}
    ${work.passwordWritten === true ? '<p class="mt-1 text-sm font-semibold text-amber-900" data-its-prove-password-written>The student wrote a password in a ticket field. It was refused and not saved.</p>' : ''}
    ${work.logTrimmed ? '<p class="mt-1 text-xs text-gray-500">The oldest recorded actions were left out to fit. All the student’s writing is above.</p>' : ''}
    ${itsProveDecisionsHtml(row)}
  </div>`;
}

/* ---------- Faculty grading sheet for a Help Desk Prove It ----------
 * The server (record_lab_grade) enforces every rule here; the sheet only says
 * what the instructor still has to do. The pass mark comes from the attempt's
 * pass_threshold, which the database sets on every student insert. */

// The scorer joins its feedback lines with spaces. The sheet pre-fills them
// one sentence per line instead, each sentence once, in the scorer's order.
function itsProveSentenceLines(texts) {
  const sentences = texts.flatMap((text) => String(text || '').replace(/([.!?]["”’)]?)\s+/g, '$1\n').split('\n')).map((line) => line.trim()).filter(Boolean);
  return [...new Set(sentences)].join('\n');
}

// One competency's pre-filled feedback, from each criterion's own line (a
// rollup keeps its criteria inside its parts). Under a critical error the
// scorer drops the "met" lines, so they stay out here too.
function itsProveFeedbackText(comp, critical) {
  if (!comp || !comp.student_feedback) return '';
  const criteria = (comp.criteria || []).length ? comp.criteria : (comp.parts || []).flatMap((part) => part.criteria || []);
  const own = criteria.filter((item) => !critical || item.met !== 'met').map((item) => item.student_feedback).filter(Boolean);
  return itsProveSentenceLines(own.length ? own : [comp.student_feedback]);
}

function itsProveCriticalText(rec) {
  return rec && rec.critical_error ? itsProveSentenceLines((rec.critical_reasons || []).map((item) => item.feedback)) : '';
}

// Still the suggested text: nothing in it that wasn't pre-filled. Re-wrapping,
// re-ordering or deleting sentences isn't writing your own.
function itsProveSuggestedText(text, prefilled) {
  const sentences = (value) => itsProveSentenceLines([String(value || '').replace(/\s+/g, ' ')]);
  const own = sentences(text);
  const given = new Set(sentences(prefilled).split('\n'));
  return own !== '' && own.split('\n').every((sentence) => given.has(sentence));
}

// Reads what the instructor has typed so far. Pure, so it can be tested:
// values = { points: { id: text }, why: { id: text }, critical: boolean, criticalReason: text,
//   parts: { partId: text }, acknowledged: boolean }.
// rec: the system's recommendation (status 'scored'), or null. With one, a
// pre-filled competency the instructor changed needs a reason of their own,
// the writing (judgment parts) is entered by hand and must be acknowledged,
// and both Approve and Return wait for that.
// A critical error is an automatic zero: every competency is saved as 0
// (record_lab_grade does it too), so the typed points and writing parts are
// ignored and need no justification; a reason and, with a recommendation,
// the writing acknowledgement are still required, and only Return is open.
// A recommendation the system zeroed keeps the points its criteria found
// (earned_before_critical): clearing the critical error starts from those.
function itsProveGradeState(rubric, passMark, values, rec = null) {
  const mark = Number(passMark || NaN);
  const critical = values.critical === true;
  const criticalReason = String(values.criticalReason ?? '').trim();
  const found = (comp, field) => (Number.isInteger(comp[`${field}_before_critical`]) ? comp[`${field}_before_critical`] : comp[field]);
  const recComps = rec && rec.status === 'scored' && Array.isArray(rec.competencies) ? rec.competencies : [];
  const recFor = (id) => recComps.find((comp) => comp && comp.id === id) || null;
  const partsOf = (comp) => (comp && comp.judgment && Array.isArray(comp.parts) ? comp.parts : []);
  const partValues = values.parts || {};
  const writing = recComps.filter((comp) => comp.judgment).map((comp) => {
    const parts = partsOf(comp).map((part) => {
      const raw = critical ? '0' : String(partValues[part.id] ?? '').trim();
      const valid = /^\d+$/.test(raw) && Number(raw) <= Number(part.points);
      return { ...part, suggested: found(part, 'suggested'), raw, valid, entered: valid ? Number(raw) : null };
    });
    return { id: comp.id, label: comp.label, parts, complete: parts.length > 0 && parts.every((part) => part.valid) };
  });
  const writingIds = new Set(writing.map((comp) => comp.id));
  const rows = rubric.competencies.map((item) => {
    const hand = writing.find((comp) => comp.id === item.id);
    const raw = critical ? '0' : hand ? (hand.complete ? String(hand.parts.reduce((sum, part) => sum + part.entered, 0)) : '')
      : String((values.points || {})[item.id] ?? '').trim();
    const valid = /^\d+$/.test(raw) && Number(raw) <= item.points;
    const recComp = writingIds.has(item.id) ? null : recFor(item.id);
    const recommended = recComp && Number.isInteger(found(recComp, 'earned')) ? found(recComp, 'earned') : null;
    return { ...item, raw, valid, earned: valid ? Number(raw) : null, why: String((values.why || {})[item.id] ?? '').trim(),
      recommended, prefilled: itsProveFeedbackText(recFor(item.id), !!rec?.critical_error) };
  });
  const changed = critical ? [] : rows.filter((row) => row.recommended !== null && row.valid && row.earned !== row.recommended);
  const missingChange = changed.filter((row) => !row.why || itsProveSuggestedText(row.why, row.prefilled)).map((row) => row.label);
  const writingMissing = critical ? [] : writing.filter((comp) => !comp.complete).map((comp) => comp.label);
  const writingInvalid = writing.some((comp) => comp.parts.some((part) => part.raw !== '' && !part.valid));
  const acknowledged = values.acknowledged === true;
  const fromRecommendation = recComps.length > 0;
  const entered = rows.some((row) => row.raw !== '');
  const invalid = rows.some((row) => row.raw !== '' && !row.valid) || writingInvalid;
  const allScored = rows.every((row) => row.valid);
  const missingWhy = critical ? [] : rows.filter((row) => row.valid && row.earned < row.points && !row.why).map((row) => row.label);
  const total = allScored ? rows.reduce((sum, row) => sum + row.earned, 0) : null;
  const score = critical ? 0 : total;
  // With a recommendation, nothing can be decided until the writing is read
  // and entered and every change has its own reason.
  const gate = !fromRecommendation ? ''
    : writingInvalid ? 'Each writing part takes whole points from 0 to its maximum.'
    : writingMissing.length ? `Enter the ${writing.flatMap((comp) => comp.parts.map((part) => part.label.toLowerCase())).join(' and ')} scores by hand.`
    : writing.length && !acknowledged ? (rubric.writingAck ? 'Tick that you have read the student’s writing.' : 'Tick that you have read the student’s work note and reply to the user.')
    : missingChange.length ? `Say why you changed: ${missingChange.join(', ')}.`
    : '';
  const reasonGate = critical && !criticalReason ? 'Give the reason for the critical error.' : '';
  // Pre-filled text that would be sent untouched needs the instructor's tick:
  // the student reads it as the instructor's own feedback.
  const untouched = allScored ? rows.filter((row) => itsProveSuggestedText(row.why, row.prefilled)).map((row) => row.label) : [];
  const criticalPrefill = itsProveCriticalText(rec);
  if (critical && itsProveSuggestedText(criticalReason, criticalPrefill)) untouched.push('Critical error reason');
  const confirmGate = untouched.length && values.confirmed !== true ? 'Tick to send the suggested text, or rewrite it.' : '';
  const blocked = gate || reasonGate || (invalid ? 'Points must be whole numbers from 0 to each competency’s maximum.'
    : !allScored ? 'Score every competency to approve.'
    : missingWhy.length ? `Justify the points for: ${missingWhy.join(', ')}.`
    : confirmGate ? confirmGate
    : critical ? 'A critical error can’t pass. Use Return.'
    : !(score >= mark) ? `Below ${mark}%. A failing attempt is returned, never approved: use Return.`
    : '');
  const canReturn = !reasonGate && !confirmGate && (!fromRecommendation || (!gate && !invalid && allScored));
  const zero = 'Critical error: automatic zero · Final 0';
  // Cleared on a recommendation the system zeroed: the points its criteria found.
  const sumFound = (judgment) => recComps.filter((comp) => !!comp.judgment === judgment)
    .reduce((sum, comp) => sum + (Number(found(comp, judgment ? 'suggested' : 'earned')) || 0), 0);
  const totalLine = !fromRecommendation
    ? (critical ? zero : total === null ? 'Total: not scored yet' : `Total: ${total} / 100`)
    : [`Checked automatically: ${critical ? rec.automatic_earned : sumFound(false)} of ${rec.automatic_points}`,
      `Writing: suggested ${critical ? rec.writing_suggested : sumFound(true)} of ${rec.writing_points}`,
      critical ? zero : total === null ? '' : `Final ${total}`].filter(Boolean).join(' · ');
  return { rows, entered, invalid, allScored, missingWhy, critical, criticalReason, total, score, canApprove: !blocked,
    blocked, canReturn, changed, missingChange, untouched, writing, acknowledged, fromRecommendation, totalLine };
}

/* ---------- The system's recommendation on the grading card ----------
 * Read from lab_attempt_recommendations, which only staff can read, after
 * Lab Attempts draws; each Prove It card is then drawn again with it. Keyed
 * by attempt id: undefined = not loaded yet, null = none. */
const itsProveRecommendations = new Map();
const itsProveReviews = new Map(); // attempt id -> lab_attempt_grade_reviews rows
const itsProveCards = new Map(); // attempt id -> { item, olderAttempt } as last drawn
const itsProvePanelRows = new Map(); // attempt id -> row its review panel was drawn from
// Bumped by itsProveResetStaffCaches(): a read that lands after sign-out is
// dropped instead of filling the emptied caches.
let itsProveCacheEpoch = 0;

// Sign-out takes staff-only recommendations and decision reviews out of the
// page, so the next person on this browser tab can't read them from the
// console. Called by signOut() in app.js and on Supabase Auth's SIGNED_OUT.
function itsProveResetStaffCaches() {
  itsProveCacheEpoch += 1;
  itsProveRecommendations.clear();
  itsProveReviews.clear();
  itsProveCards.clear();
  itsProvePanelRows.clear();
}

function itsProveDay(value) {
  return value ? new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
}

// The "System rubric" box. Staff reasons only: student lines are pre-filled
// into the justification boxes, never shown here as the system's words.
function itsProveRecommendationHtml(row, rec) {
  const box = (inner) => `<section class="mb-3 rounded-lg border border-gray-200 bg-gray-50 p-4" data-its-prove-recommendation="${esc(row.id)}" aria-label="System rubric">
    <h3 class="text-sm font-semibold text-[var(--mn-mission-blue)]">System rubric <span class="font-normal text-gray-500">(recommendation, your review decides)</span></h3>${inner}</section>`;
  // Automatic scoring isn't set up on this database yet: the card is as before.
  if (rec && rec.status === 'not_enabled') return '';
  if (rec === undefined) return box('<p class="mt-1 text-sm text-gray-600" data-its-prove-rec-status="loading">Loading the system’s recommendation…</p>');
  if (rec && rec.status === 'unavailable') return box('<p class="mt-1 text-sm text-amber-900" data-its-prove-rec-status="unavailable">The system’s recommendation couldn’t be loaded. Reload this page before deciding.</p>');
  const decided = !!(row.reviewed_at || row.official_grade);
  const canRescore = !decided && (!rec || rec.status === 'no_key' || rec.status === 'error');
  const rescore = canRescore ? `<div class="mt-2 flex flex-wrap items-center gap-2"><button type="button" data-its-prove-rescore="${esc(row.id)}" class="bg-white border border-[var(--mn-mission-blue)] text-[var(--mn-mission-blue)] font-semibold text-sm px-3 py-1.5 rounded-lg">Score this attempt</button><span data-its-prove-rescore-status class="text-xs text-gray-600" role="status"></span></div>` : '';
  if (!rec || rec.status !== 'scored') {
    const why = !rec || rec.status === 'no_key' ? 'no answer key is loaded for this lab'
      : rec.status === 'version_mismatch' ? `the attempt’s rubric version (${rec.rubric_version || 'none'}) doesn’t match the key (${rec.key_rubric_version || 'none'})`
      : 'scoring failed';
    return box(`<p class="mt-1 text-sm text-gray-700" data-its-prove-rec-status="${esc(rec ? rec.status : 'none')}">No recommendation: ${esc(why)}. Grade it by hand.</p>
      ${rec && rec.status === 'error' && rec.error ? `<p class="mt-1 text-xs text-gray-500" data-its-prove-rec-error>Scoring error: ${esc(rec.error)}</p>` : ''}${rescore}`);
  }
  const how = rec.scored_on === 'rescore' ? `Scored by the system on rescore, ${itsProveDay(rec.rescored_at)}` : 'Scored by the system at submit';
  // A criterion whose reason says "check this" reads the student's writing: marked in amber.
  // A deduction row (negative points) is good when it didn't apply, so its marks flip.
  const mark = (c) => (c.met === 'partial' ? '◐' : (c.met === 'met') !== (Number(c.points) < 0) ? '✓' : '✗');
  const reasonList = (criteria, suggested) => `<ul class="mt-1 space-y-0.5 text-xs text-gray-700">${(criteria || []).map((c) => `<li${/check this/i.test(String(c.reason || '')) ? ' class="text-amber-900" data-its-prove-check-this' : ''}>${suggested ?'<span class="font-semibold text-amber-800">Suggested: check this.</span> ' : ''}${mark(c)} ${esc(String(c.reason || ''))} <span class="text-gray-500">(${esc(String(c.earned))} / ${esc(String(c.points))})</span></li>`).join('')}</ul>`;
  // A critical error zeroes every competency; what the criteria found stays
  // beside it, so the instructor sees what was done.
  const foundNote = (value) => (rec.critical_error && Number.isInteger(value) ? ` <span class="font-normal text-gray-500">(criteria found ${esc(String(value))})</span>` : '');
  const comps = (rec.competencies || []).map((comp) => comp.judgment
    ? `<div class="px-3 py-2" data-its-prove-rec-comp="${esc(comp.id)}"><div class="flex justify-between gap-3"><span class="text-gray-700">${esc(comp.label)}</span><span class="font-semibold text-amber-800">Suggested ${esc(String(comp.suggested))} / ${esc(String(comp.points))}${foundNote(comp.suggested_before_critical)}</span></div>
        ${(comp.parts || []).map((part) => `<div class="mt-1 pl-3"><p class="text-xs font-semibold text-gray-700">${esc(part.label)}: suggested ${esc(String(part.suggested))} of ${esc(String(part.points))}${foundNote(part.suggested_before_critical)}</p>${part.capped ? `<p class="text-xs text-amber-800" data-its-prove-rec-capped>Capped: ${esc(String(part.capped))}</p>` : ''}${reasonList(part.criteria, true)}</div>`).join('')}</div>`
    // A rollup competency (the capstone's tickets and ranking) shows each part's
    // own subtotal with its criteria; the points above are the average of them.
    : `<div class="px-3 py-2" data-its-prove-rec-comp="${esc(comp.id)}"><div class="flex justify-between gap-3"><span class="text-gray-700">${esc(comp.label)}</span><span class="font-semibold ${comp.earned >= comp.points ? 'text-green-700' : 'text-amber-700'}">${esc(String(comp.earned))} / ${esc(String(comp.points))}${foundNote(comp.earned_before_critical)}</span></div>${reasonList(comp.criteria, false)}
        ${(comp.parts || []).map((part) => `<div class="mt-1 pl-3" data-its-prove-rec-part="${esc(part.id)}"><p class="text-xs font-semibold text-gray-700">${esc(part.label)}: ${esc(String(rec.critical_error ? 0 : part.earned))} of ${esc(String(part.points))}${rec.critical_error && Number.isFinite(Number(part.earned)) ? ` <span class="font-normal text-gray-500">(criteria found ${esc(String(part.earned))})</span>` : ''}</p>${reasonList(part.criteria, false)}</div>`).join('')}</div>`).join('');
  const critical = rec.critical_error ? `<p class="mt-2 text-sm text-red-800" data-its-prove-rec-critical><strong>Critical error: automatic zero.</strong> ${esc((rec.critical_reasons || []).map((c) => c.reason).join('; '))} Every competency is recommended as 0.</p>` : '';
  return box(`<p class="mt-1 text-xs text-gray-500" data-its-prove-rec-how>${esc(how)} · Key ${esc(String(rec.key_rubric_version || ''))} · revision ${esc(String(rec.key_revision ?? ''))}</p>
    <p class="mt-1 text-xs text-gray-600" data-its-prove-rec-evidence>Scored from the work and actions the student’s browser recorded. Check the evidence above before approving.</p>
    <div class="mt-2 divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white text-sm">${comps}</div>
    <p class="mt-2 text-sm font-semibold text-gray-800" data-its-prove-rec-total>Checked automatically: ${esc(String(rec.automatic_earned))} of ${esc(String(rec.automatic_points))} · Writing: suggested ${esc(String(rec.writing_suggested))} of ${esc(String(rec.writing_points))}</p>
    ${critical}`);
}

// What a past decision recommended and changed (staff only; reviews are
// matched to their decision by its time, the same transaction's now()).
function itsProveReviewLineHtml(grade, reviews) {
  const review = (reviews || []).find((item) => item.created_at && grade.created_at && Date.parse(item.created_at) === Date.parse(grade.created_at));
  if (!review) return '';
  const recommended = review.recommended_score === null || review.recommended_score === undefined ? 'none'
    : `${review.recommended_score}${review.recommended_critical ? ' (critical)' : ''}`;
  const final = review.final_score === null || review.final_score === undefined ? 'no score' : review.final_score;
  const changed = (review.changed || []).map((c) => c.id === 'critical' ? `Critical error (${c.recommended ? 'ticked' : 'not ticked'} → ${c.final ? 'ticked' : 'not ticked'})` : `${c.label || c.id} (${c.recommended} → ${c.final})`);
  const writing = (review.writing_parts || []).map((p) => `${p.label} ${p.entered} (suggested ${p.suggested} of ${p.points})`);
  return `<p class="mt-2 text-xs text-gray-600" data-its-prove-review-line>Recommended ${esc(String(recommended))} · Final ${esc(String(final))}${changed.length ? ` · changed: ${esc(changed.join(', '))}` : ' · no pre-filled score changed'}${writing.length ? ` · writing entered by hand: ${esc(writing.join(', '))}` : ''}${review.writing_acknowledged_at ? ` · writing read and acknowledged ${esc(new Date(review.writing_acknowledged_at).toLocaleString())}` : ''}</p>`;
}

// PostgREST/Postgres signals that the scoring tables aren't there yet: the
// portal reaches production minutes after a merge, before the migration is
// applied by hand. 42P01 undefined table, PGRST205 table missing from the
// schema cache. Nothing can have been scored without them, so grading works
// exactly as before.
function itsProveScoringTablesMissing(error) {
  if (!error) return false;
  if (['42P01', 'PGRST205'].includes(error.code)) return true;
  const text = `${error.message || ''} ${error.details || ''}`;
  return /lab_attempt_recommendations|lab_attempt_grade_reviews/i.test(text) && /does not exist|schema cache|could not find/i.test(text);
}

// Loads the recommendations and decision reviews the cards don't have yet,
// then draws those cards again. Staff policies apply: a student session gets
// no rows.
async function itsProveLoadRecommendations(ids) {
  const wanted = ids.filter((id) => !itsProveRecommendations.has(id));
  if (!wanted.length || typeof mntSupabase === 'undefined') return [];
  const epoch = itsProveCacheEpoch;
  const [recs, reviews] = await Promise.all([
    mntSupabase.from('lab_attempt_recommendations').select('*').in('lab_attempt_id', wanted),
    mntSupabase.from('lab_attempt_grade_reviews').select('*').in('lab_attempt_id', wanted),
  ]);
  if (epoch !== itsProveCacheEpoch) return []; // signed out while the read was out
  if (itsProveScoringTablesMissing(recs.error) || itsProveScoringTablesMissing(reviews.error)) {
    wanted.forEach((id) => { itsProveRecommendations.set(id, { status: 'not_enabled' }); itsProveReviews.set(id, []); });
    return wanted;
  }
  if (recs.error || reviews.error) {
    console.error('Prove It recommendations could not be loaded', recs.error || reviews.error);
    // Not "no key": the card asks for a reload, and the database refuses a
    // first decision without the recommendation anyway.
    wanted.forEach((id) => itsProveRecommendations.set(id, { status: 'unavailable' }));
    return wanted;
  }
  wanted.forEach((id) => {
    itsProveRecommendations.set(id, (recs.data || []).find((row) => row.lab_attempt_id === id) || null);
    itsProveReviews.set(id, (reviews.data || []).filter((row) => row.lab_attempt_id === id));
  });
  return wanted;
}

// The sheet's folded staff reference (the capstone's A+ objectives table), for staff only.
function itsProveStaffReference(row) {
  const html = typeof AdminSubmissionSheet !== 'undefined' && AdminSubmissionSheet.staffReference ? AdminSubmissionSheet.staffReference(row) : '';
  return html ? `<div class="mb-3">${html}</div>` : '';
}

function itsProveGradingCard(item, olderAttempt) {
  const row = item.lead;
  const rubric = row && typeof HDESK_PROVE_RUBRICS !== 'undefined' ? HDESK_PROVE_RUBRICS[row.lab_key] : null;
  if (!rubric) return '';
  itsProveCards.set(row.id, { item, olderAttempt });
  const rec = itsProveRecommendations.get(row.id);
  const scored = rec && rec.status === 'scored' ? rec : null;
  const recComp = (id) => (scored && Array.isArray(scored.competencies) ? scored.competencies.find((comp) => comp.id === id) : null) || null;
  const label = 'text-xs font-semibold text-gray-600';
  const box = 'class="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E79]/20"';
  const writing = scored ? scored.competencies.filter((comp) => comp.judgment) : [];
  const suggestedParts = writing.flatMap((comp) => comp.parts || []);
  // A recommendation the system zeroed pre-fills what its criteria found, for
  // an instructor who clears the critical error; while it's ticked the boxes
  // are locked and everything saves as 0.
  const found = (item, field) => (Number.isInteger(item[`${field}_before_critical`]) ? item[`${field}_before_critical`] : item[field]);
  const zeroed = !!(scored && scored.critical_error);
  const suggestion = (part) => (zeroed ? `Suggested 0 of ${part.points} while the critical error stands (${found(part, 'suggested')} without it)` : `Suggested ${part.suggested} of ${part.points}`);
  const competencyBox = (competency) => {
    const comp = recComp(competency.id);
    const text = itsProveFeedbackText(comp, zeroed);
    const why = esc(text);
    const whyRows = Math.max(2, text.split('\n').length);
    if (comp && comp.judgment) {
      // The writing: entered by hand, part by part, never pre-filled.
      return `<div class="rounded-lg border border-amber-200 bg-white p-3" data-its-prove-writing="${esc(competency.id)}">
        <p class="text-sm font-semibold text-gray-900">${esc(competency.label)} <span class="font-normal text-gray-600">/ ${esc(String(competency.points))}, entered by hand</span></p>
        ${(comp.parts || []).map((part) => `<label class="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-900">${esc(part.label)}
          <span class="font-normal text-gray-600"><input type="number" inputmode="numeric" min="0" max="${esc(String(part.points))}" step="1" data-its-prove-part="${esc(part.id)}" aria-label="${esc(part.label)} points" class="w-20 border border-gray-200 rounded-lg px-2 py-1 text-sm text-right" /> / ${esc(String(part.points))} <span class="ml-2 text-xs text-amber-800" data-its-prove-suggested="${esc(part.id)}">${esc(suggestion(part))}</span></span>
        </label>`).join('')}
        <label class="mt-2 block ${label}">Justification (required below full points)
          <textarea rows="${whyRows}" data-its-prove-why="${esc(competency.id)}" ${box}>${why}</textarea>
        </label>
      </div>`;
    }
    const prefill = comp && Number.isInteger(found(comp, 'earned')) ? ` value="${esc(String(found(comp, 'earned')))}"` : '';
    return `<div class="rounded-lg border border-gray-200 bg-white p-3">
        <label class="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-gray-900">${esc(competency.label)}
          <span class="font-normal text-gray-600"><input type="number" inputmode="numeric" min="0" max="${esc(String(competency.points))}" step="1" data-its-prove-points="${esc(competency.id)}"${prefill} aria-label="${esc(competency.label)} points" class="w-20 border border-gray-200 rounded-lg px-2 py-1 text-sm text-right" /> / ${esc(String(competency.points))}</span>
        </label>
        ${comp ? `<p class="mt-1 text-xs font-semibold text-amber-800" data-its-prove-changed="${esc(competency.id)}" hidden></p>` : ''}
        <label class="mt-2 block ${label}">Justification (required below full points${comp ? '; a changed score needs your own reason' : ''})
          <textarea rows="${whyRows}" data-its-prove-why="${esc(competency.id)}" ${box}>${why}</textarea>
        </label>
      </div>`;
  };
  return `<article class="bg-white border border-gray-200 rounded-xl p-5" data-grading-row="${esc(row.id)}" data-its-prove-grade="${esc(row.id)}" data-lab-key="${esc(row.lab_key)}" data-pass-mark="${esc(String(row.pass_threshold ?? ''))}"${scored ? ` data-recommendation-id="${esc(scored.id)}"` : ''}>
    <div class="mb-3">
      <p class="text-sm font-semibold text-[var(--mn-mission-blue)]">${esc(item.name)}${row.attempt ? ` <span class="font-normal text-gray-500">· ${esc(adminAttemptLabel(row))}</span>` : ''}</p>
      <p class="text-xs text-gray-500 mt-0.5">${esc(item.labTitles.join(' · '))} <span class="text-gray-500">·</span> <span class="font-mono">${esc(row.student_id)}</span>${typeof accountNameHtml === 'function' ? accountNameHtml(row, true) : ''}</p>
      ${olderAttempt ? '<p class="mt-1 inline-block rounded bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">Older attempt — a newer submission of this lab is below</p>' : ''}
      <p class="text-xs text-gray-500 mt-0.5">Submitted ${row.completed_at ? new Date(row.completed_at).toLocaleString() : '—'}</p>
    </div>
    ${itsProveReviewPanel(row)}
    ${itsProveRecommendationHtml(row, rec)}
    ${itsProveStaffReference(row)}
    <section class="mb-3 rounded-lg border border-gray-200 bg-gray-50 p-4" aria-label="Rubric">
      <h3 class="text-sm font-semibold text-[var(--mn-mission-blue)]">Rubric ${esc(rubric.version)}</h3>
      <p class="mt-1 text-sm text-gray-700">${esc(rubric.partialCredit)}</p>
      <div class="mt-3 space-y-3">${rubric.competencies.map(competencyBox).join('')}</div>
      ${suggestedParts.length ? `<label class="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm font-semibold text-gray-900"><input type="checkbox" data-its-prove-writing-ack class="mt-0.5" /> ${esc(rubric.writingAck || 'I have read the student’s work note and reply to the user.')} Suggested scores: ${esc(suggestedParts.map((part) => String(part.suggested)).join(' and '))}${zeroed ? ' (critical error: automatic zero)' : ''}.</label>` : ''}
      ${(rubric.formative || []).map((entry) => `<label class="mt-3 block ${label}">${esc(entry.label)} feedback (earns no points)
        <textarea rows="2" data-its-prove-efficiency ${box}></textarea>
      </label>`).join('')}
      <div class="mt-3 rounded-lg border border-gray-200 bg-white p-3">
        <label class="flex items-center gap-2 text-sm font-semibold text-gray-900"><input type="checkbox" data-its-prove-critical${scored && scored.critical_error ? ' checked' : ''} /> Critical error</label>
        <p class="mt-1 text-xs text-gray-600">${esc(rubric.criticalErrorRule)}</p>
        <div class="mt-2" data-its-prove-critical-reason-row hidden><label class="block ${label}">Reason (required)
          <textarea rows="2" data-its-prove-critical-reason ${box}>${esc(itsProveCriticalText(scored))}</textarea>
        </label></div>
      </div>
      <p class="mt-3 text-base font-bold text-[var(--mn-mission-blue)]" data-its-prove-total aria-live="polite">Total: not scored yet</p>
      ${itsProveCapHtml(scored)}
      <label class="mt-3 block ${label}">Notes to the student (a return needs at least one note)
        <textarea rows="3" data-its-prove-note ${box}></textarea>
      </label>
      <div class="mt-3" data-its-prove-confirm-row hidden>
        <label class="flex items-start gap-2 min-h-[44px] sm:min-h-[24px] text-sm font-semibold text-gray-900"><input type="checkbox" class="mt-1" data-its-prove-confirm /> <span data-its-prove-confirm-text></span></label>
      </div>
    </section>
    <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
      <button type="button" data-its-prove-decide="approved" disabled class="bg-green-700 hover:bg-green-800 text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Approve</button>
      <button type="button" data-its-prove-decide="returned"${scored ? ' disabled' : ''} class="bg-red-700 hover:bg-red-800 text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Return</button>
      <span data-its-prove-blocked class="text-xs text-gray-600"></span>
      <span data-grading-status class="text-xs text-gray-600" role="status"></span>
    </div>
    <details class="mt-3 text-sm">
      <summary class="cursor-pointer font-semibold text-[var(--mn-mission-blue)]">Full raw result (for debugging)</summary>
      <pre class="mt-2 bg-gray-50 border border-gray-100 rounded-lg p-3 text-xs text-gray-600 overflow-x-auto">${esc(JSON.stringify(row.result ?? {}, null, 2))}</pre>
    </details>
  </article>`;
}

function itsProveReadSheet(sheet) {
  const pick = (attr) => Object.fromEntries(Array.from(sheet.querySelectorAll(`[${attr}]`)).map((el) => [el.getAttribute(attr), el.value]));
  const fromRecommendation = !!(sheet.dataset && sheet.dataset.recommendationId);
  return {
    points: pick('data-its-prove-points'),
    why: pick('data-its-prove-why'),
    critical: !!sheet.querySelector('[data-its-prove-critical]')?.checked,
    criticalReason: sheet.querySelector('[data-its-prove-critical-reason]')?.value || '',
    parts: fromRecommendation ? pick('data-its-prove-part') : {},
    acknowledged: fromRecommendation && !!sheet.querySelector('[data-its-prove-writing-ack]')?.checked,
    confirmed: !!sheet.querySelector('[data-its-prove-confirm]')?.checked,
  };
}

// Shown whenever a cap rule in the key fired. The points the instructor enters
// aren't capped, so the card has to say it.
function itsProveCapHtml(rec) {
  const caps = ((rec && rec.critical_reasons) || []).filter((c) => c.effect === 'cap');
  if (!caps.length) return '';
  const cap = esc(String(Math.min(...caps.map((c) => c.cap))));
  return `<p class="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" data-its-prove-rec-cap><strong>Recommended score cap: ${cap}.</strong> ${esc(caps.map((c) => c.reason).join(' '))} The total above isn’t capped. To follow the cap, lower the points to ${cap} or less, then use Return.</p>`;
}

// The recommendation a card was drawn with (status 'scored'), or null.
function itsProveSheetRecommendation(sheet) {
  const rec = sheet.dataset && sheet.dataset.recommendationId ? itsProveRecommendations.get(sheet.dataset.itsProveGrade) : null;
  return rec && rec.status === 'scored' && rec.id === sheet.dataset.recommendationId ? rec : null;
}

function itsProveRefreshSheet(sheet) {
  const rubric = HDESK_PROVE_RUBRICS[sheet.dataset.labKey];
  let state = itsProveGradeState(rubric, sheet.dataset.passMark, itsProveReadSheet(sheet), itsProveSheetRecommendation(sheet));
  const confirmRow = sheet.querySelector('[data-its-prove-confirm-row]');
  // A tick only covers the boxes it named: a box that joins the list clears it.
  const tick = sheet.querySelector('[data-its-prove-confirm]');
  if (confirmRow && tick?.checked && state.untouched.some((name) => !(confirmRow.dataset.names || '').split('|').includes(name))) {
    tick.checked = false;
    state = itsProveGradeState(rubric, sheet.dataset.passMark, itsProveReadSheet(sheet), itsProveSheetRecommendation(sheet));
  }
  sheet.querySelector('[data-its-prove-critical-reason-row]').hidden = !state.critical;
  sheet.querySelector('[data-its-prove-total]').textContent = state.totalLine;
  sheet.querySelector('[data-its-prove-decide="approved"]').disabled = !state.canApprove;
  const returnButton = sheet.querySelector('[data-its-prove-decide="returned"]');
  if (returnButton) returnButton.disabled = !state.canReturn;
  sheet.querySelector('[data-its-prove-blocked]').textContent = state.blocked;
  if (confirmRow) {
    confirmRow.dataset.names = state.untouched.join('|');
    confirmRow.hidden = !state.untouched.length;
    sheet.querySelector('[data-its-prove-confirm-text]').textContent = `Send the suggested text as my feedback (${state.untouched.join(', ')}).`;
  }
  // A critical error is an automatic zero: the points aren't used.
  sheet.querySelectorAll('[data-its-prove-points], [data-its-prove-part]').forEach((input) => { input.disabled = state.critical; });
  const changedIds = new Set(state.changed.map((row) => row.id));
  state.rows.filter((row) => row.recommended !== null).forEach((row) => {
    const marker = sheet.querySelector(`[data-its-prove-changed="${row.id}"]`);
    if (!marker) return;
    const changed = changedIds.has(row.id);
    marker.hidden = !changed;
    marker.textContent = changed ? `Changed from ${row.recommended}: say why in the justification.` : '';
  });
}

async function itsProveSubmitDecision(sheet, button, onSaved) {
  const status = sheet.querySelector('[data-grading-status]');
  const decision = button.dataset.itsProveDecide;
  const rubric = HDESK_PROVE_RUBRICS[sheet.dataset.labKey];
  const rec = itsProveSheetRecommendation(sheet);
  const state = itsProveGradeState(rubric, sheet.dataset.passMark, itsProveReadSheet(sheet), rec);
  if (state.fromRecommendation && (decision === 'approved' ? !state.canApprove : !state.canReturn)) { status.textContent = state.blocked; return; }
  if (state.invalid || (state.entered && !state.allScored)) { status.textContent = 'Score every competency, or clear them all to return with no score.'; return; }
  if (state.missingWhy.length) { status.textContent = `Justify the points for: ${state.missingWhy.join(', ')}.`; return; }
  const buttons = sheet.querySelectorAll('[data-its-prove-decide]');
  buttons.forEach((b) => { b.disabled = true; });
  status.textContent = 'Saving…';
  const { error } = await mntSupabase.rpc('record_lab_grade', {
    p_attempt_id: sheet.dataset.itsProveGrade,
    p_decision: decision,
    p_competencies: state.allScored ? state.rows.map((row) => ({ id: row.id, label: row.label, points: row.points, earned: row.earned, justification: row.why })) : [],
    p_critical_error: state.critical,
    // A hidden, unticked reason box is never sent.
    p_critical_reason: state.critical ? state.criticalReason : '',
    p_efficiency: sheet.querySelector('[data-its-prove-efficiency]')?.value || '',
    p_note: sheet.querySelector('[data-its-prove-note]')?.value || '',
    p_rubric_version: rubric.version,
    ...(rec ? {
      p_recommendation_id: rec.id,
      p_writing_parts: state.writing.flatMap((comp) => comp.parts.map((part) => ({ competency: comp.id, id: part.id, earned: part.entered }))),
      p_writing_acknowledged: state.acknowledged,
    } : {}),
  });
  if (error) {
    console.error('record_lab_grade failed', error);
    status.textContent = `Not saved: ${error.message}`;
    buttons.forEach((b) => { b.disabled = false; });
    itsProveRefreshSheet(sheet);
    return;
  }
  status.textContent = 'Saved. Refreshing…';
  itsProveRecommendations.delete(sheet.dataset.itsProveGrade);
  await onSaved();
}

// Staff: score an attempt that has no recommendation or whose scoring failed.
async function itsProveRescore(button, onSaved) {
  const id = button.dataset.itsProveRescore;
  const status = button.parentElement && button.parentElement.querySelector('[data-its-prove-rescore-status]');
  button.disabled = true;
  if (status) status.textContent = 'Scoring…';
  const { data, error } = await mntSupabase.rpc('rescore_lab_attempt', { p_attempt_id: id });
  if (error) {
    console.error('rescore_lab_attempt failed', error);
    if (status) status.textContent = `Not scored: ${error.message}`;
    button.disabled = false;
    return;
  }
  if (status) status.textContent = data && data.status === 'scored' ? 'Scored. Refreshing…' : 'Still no recommendation. Refreshing…';
  itsProveRecommendations.delete(id);
  await onSaved();
}

/* A decided attempt: the official grade, read-only. */
// Lab Attempts: every decision on this attempt, newest first. Older ones start
// collapsed. Only a correction adds a second decision (record_lab_grade), so a
// decision that isn't the newest was replaced by one.
function itsProveDecisionLabel(grade) {
  const decision = grade.decision === 'approved' ? 'Approved' : 'Returned';
  const score = grade.critical_error ? 'critical error: automatic zero' : grade.official_score === null || grade.official_score === undefined ? 'no score entered' : `${grade.official_score}%`;
  const day = grade.created_at ? new Date(grade.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'date not recorded';
  return `${decision} ${score}, ${day}`;
}

function itsProveDecisionsHtml(row) {
  if (!row.official_grade) return '';
  const history = Array.isArray(row.official_grade_history) ? row.official_grade_history : [];
  if (!history.length) {
    return `${itsProveGradeSummaryHtml(row.official_grade)}<p class="mt-2 text-sm text-amber-900" data-its-prove-history-missing>Earlier decisions and saved notes couldn’t be loaded. Reload this page to try again.</p>`;
  }
  const [current, ...older] = history;
  const reviews = itsProveReviews.get(row.id) || [];
  return `<div class="mt-4" data-its-prove-decisions>
    <h3 class="text-sm font-semibold text-[var(--mn-mission-blue)]">Current decision: ${esc(itsProveDecisionLabel(current))}</h3>
    ${itsProveGradeSummaryHtml(current)}${itsProveReviewLineHtml(current, reviews)}
    ${older.map((grade) => `<details class="mt-3 rounded-lg border border-gray-200 bg-white px-3 py-2" data-its-prove-older-decision>
      <summary class="cursor-pointer text-sm font-semibold text-[var(--mn-mission-blue)]">${esc(itsProveDecisionLabel(grade))}, replaced by a correction</summary>
      ${itsProveGradeSummaryHtml(grade)}${itsProveReviewLineHtml(grade, reviews)}
    </details>`).join('')}
  </div>`;
}

// The notes saved with a decision, leaving out the ones the summary already
// shows beside their competency, Efficiency or the critical error.
function itsProveDecisionNotes(grade) {
  const scores = Array.isArray(grade.competency_scores) ? grade.competency_scores : [];
  const shown = new Set([
    ...scores.filter((item) => item.justification).map((item) => `${item.label || item.id}|${String(item.justification).trim()}`),
    `Efficiency|${String(grade.efficiency_feedback || '').trim()}`,
    `Critical error|${String(grade.critical_error_reason || '').trim()}`,
  ]);
  return (grade.notes || []).filter((note) => String(note.comment || '').trim() && !shown.has(`${note.item_label}|${String(note.comment).trim()}`));
}

function itsProveGradeSummaryHtml(grade) {
  const scores = Array.isArray(grade.competency_scores) ? grade.competency_scores : [];
  return `<div class="mt-4 rounded-lg border border-gray-200 bg-white p-3" data-its-prove-grade-summary>
    <h3 class="text-sm font-semibold text-[var(--mn-mission-blue)]">Official grade: ${grade.critical_error ? 'Critical error: automatic zero' : grade.official_score === null || grade.official_score === undefined ? 'no score entered' : `${esc(String(grade.official_score))}%`} · ${grade.decision === 'approved' ? 'Approved' : 'Returned'}</h3>
    ${scores.length ? `<ul class="mt-2 space-y-1 text-sm text-gray-900">${scores.map((item) => `<li><strong>${esc(String(item.label || item.id))}:</strong> ${esc(String(item.earned))} / ${esc(String(item.points))}${item.justification ? ` <span class="text-gray-600 whitespace-pre-line">· ${esc(String(item.justification))}</span>` : ''}</li>`).join('')}</ul>` : ''}
    ${grade.critical_error ? `<p class="mt-2 text-sm text-red-800 whitespace-pre-line"><strong>Critical error:</strong> ${esc(String(grade.critical_error_reason || ''))}</p>` : ''}
    ${grade.efficiency_feedback ? `<p class="mt-2 text-sm text-gray-800"><strong>Efficiency:</strong> ${esc(String(grade.efficiency_feedback))}</p>` : ''}
    ${grade.correction_reason ? `<p class="mt-2 text-sm text-gray-800"><strong>Correction:</strong> ${esc(String(grade.correction_reason))}</p>` : ''}
    ${itsProveDecisionNotes(grade).length ? `<h4 class="mt-2 text-xs font-semibold text-gray-600">Notes sent to the student</h4><ul class="mt-1 space-y-1 text-sm text-gray-900">${itsProveDecisionNotes(grade).map((note) => `<li class="whitespace-pre-line">${note.item_label ? `<strong>${esc(String(note.item_label))}:</strong> ` : ''}${esc(String(note.comment))}</li>`).join('')}</ul>` : ''}
    ${grade.created_at ? `<p class="mt-2 text-xs text-gray-500">Decided ${esc(new Date(grade.created_at).toLocaleString())}</p>` : ''}
  </div>`;
}

/* An approved newest attempt can be returned for another attempt. The full
 * correction screen comes later; the server already records corrections. */
function itsProveReturnActionHtml(row, isNewest) {
  if (!isNewest || !row || !row.official_grade || row.official_grade.decision !== 'approved') return '';
  const box = 'class="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1F4E79]/20"';
  return `<details class="mt-3 rounded-lg border border-gray-200 bg-white px-3 py-2" data-its-prove-correction="${esc(row.id)}">
    <summary class="cursor-pointer text-sm font-semibold text-[var(--mn-mission-blue)]">Return for another attempt</summary>
    <p class="mt-2 text-sm text-gray-700">Use this if the approval was a mistake. The module stops counting as complete and the student gets one new attempt. Hours already awarded don’t change.</p>
    <label class="mt-2 block text-xs font-semibold text-gray-600">Why you are correcting this decision (kept in the record)
      <textarea rows="2" data-its-prove-correction-reason ${box}></textarea>
    </label>
    <label class="mt-2 block text-xs font-semibold text-gray-600">Note to the student (required)
      <textarea rows="2" data-its-prove-correction-note ${box}></textarea>
    </label>
    <div class="mt-2 flex flex-wrap items-center gap-2">
      <button type="button" data-its-prove-correction-submit class="bg-red-700 hover:bg-red-800 text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors">Return</button>
      <span data-grading-status class="text-xs text-gray-600" role="status"></span>
    </div>
  </details>`;
}

async function itsProveSubmitCorrection(panel, onSaved) {
  const status = panel.querySelector('[data-grading-status]');
  const button = panel.querySelector('[data-its-prove-correction-submit]');
  button.disabled = true;
  status.textContent = 'Saving…';
  const { error } = await mntSupabase.rpc('record_lab_grade', {
    p_attempt_id: panel.dataset.itsProveCorrection,
    p_decision: 'returned',
    p_note: panel.querySelector('[data-its-prove-correction-note]').value,
    p_correction_reason: panel.querySelector('[data-its-prove-correction-reason]').value,
  });
  if (error) {
    console.error('record_lab_grade correction failed', error);
    status.textContent = `Not saved: ${error.message}`;
    button.disabled = false;
    return;
  }
  status.textContent = 'Saved. Refreshing…';
  await onSaved();
}

// Called after every Lab Attempts render; onSaved re-renders the tab.
function itsProveWireSheet(sheet, onSaved) {
  const refresh = () => itsProveRefreshSheet(sheet);
  // Once the instructor types, a late recommendation never redraws the card.
  sheet.addEventListener('input', () => { sheet.dataset.touched = '1'; });
  sheet.addEventListener('input', refresh);
  sheet.addEventListener('change', refresh);
  sheet.querySelectorAll('[data-its-prove-decide]').forEach((button) => {
    button.addEventListener('click', () => itsProveSubmitDecision(sheet, button, onSaved));
  });
  sheet.querySelectorAll('[data-its-prove-rescore]').forEach((button) => {
    button.addEventListener('click', () => itsProveRescore(button, onSaved));
  });
  refresh();
}

function itsProveWireGrading(onSaved) {
  document.querySelectorAll('[data-its-prove-grade]').forEach((sheet) => itsProveWireSheet(sheet, onSaved));
  document.querySelectorAll('[data-its-prove-correction]').forEach((panel) => {
    panel.querySelector('[data-its-prove-correction-submit]').addEventListener('click', () => itsProveSubmitCorrection(panel, onSaved));
  });
  // Then the recommendations: each card that gets one is drawn again. A card
  // the instructor has started typing in is left alone.
  const ids = Array.from(document.querySelectorAll('[data-its-prove-grade]')).map((sheet) => sheet.dataset.itsProveGrade)
    .concat(Array.from(document.querySelectorAll('[data-its-prove-panel]')).map((panel) => panel.dataset.itsProvePanel));
  return itsProveLoadRecommendations([...new Set(ids)]).then((loaded) => {
    loaded.forEach((id) => {
      const sheet = document.querySelector(`[data-its-prove-grade="${id}"]`);
      const card = itsProveCards.get(id);
      if (sheet && card && !sheet.dataset.touched) {
        sheet.outerHTML = itsProveGradingCard(card.item, card.olderAttempt);
        const fresh = document.querySelector(`[data-its-prove-grade="${id}"]`);
        if (fresh) itsProveWireSheet(fresh, onSaved);
        return;
      }
      // A decided attempt's panel: its decisions gain the review lines.
      const panel = document.querySelector(`[data-its-prove-panel="${id}"]`);
      const panelRow = itsProvePanelRows.get(id);
      if (!sheet && panel && panelRow && (itsProveReviews.get(id) || []).length) panel.outerHTML = itsProveReviewPanel(panelRow);
    });
    return loaded;
  });
}

/* The student's marked lab for a graded Prove It. A return shows the
 * instructor's score if one was entered, with no pass/fail. A critical error
 * shows "Critical Error - Not Passed" instead of any score or points
 * (ITS_CRITICAL_RESULT); the notes, the critical error's among them, stay. */
const ITS_CRITICAL_RESULT = 'Critical Error - Not Passed';

function itsProveMarkedLabHtml(row, grade, feedback) {
  if (!grade) return '';
  const critical = grade.critical_error === true;
  const passed = !critical && grade.decision === 'approved' && !row.redo_requested;
  const scores = critical ? [] : Array.isArray(grade.competency_scores) ? grade.competency_scores : [];
  const notes = latestDecisionNotes(feedback || [], grade).filter((item) => String(item.comment || '').trim());
  const hasScore = !critical && grade.official_score !== null && grade.official_score !== undefined;
  return `<div class="mnt-marked-lab-status" data-its-prove-marked="${critical ? 'critical' : passed ? 'passed' : 'returned'}">
    <p class="font-semibold text-[var(--mn-mission-blue)]">${esc(itsLabTitle(row.lab_key))}: ${critical ? ITS_CRITICAL_RESULT : passed ? 'Passed' : 'Returned for revision'}</p>
    ${critical ? '<p class="mt-1 text-gray-800">Your instructor has returned it for another attempt.</p>' : ''}
    ${hasScore ? `<p class="mt-1 text-gray-800">${passed ? 'Your score' : 'Your instructor’s score'}: <strong>${esc(String(grade.official_score))}%</strong></p>` : ''}
    ${scores.length ? `<ul class="mt-2 space-y-1">${scores.map((item) => `<li>${esc(String(item.label || item.id))}: ${esc(String(item.earned))} / ${esc(String(item.points))}</li>`).join('')}</ul>` : ''}
    ${notes.length ? `<h3 class="mt-3 font-semibold text-[var(--mn-mission-blue)]">Your instructor’s feedback</h3><ul class="mt-1 list-disc pl-5 space-y-1">${notes.map((item) => `<li class="whitespace-pre-line">${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment)}</li>`).join('')}</ul>` : '<p class="mt-2 text-gray-600">Your instructor did not leave written notes.</p>'}
  </div>`;
}

/* Evidence labs: Resubmit stays disabled until the student has added or
 * replaced at least one file since the return, and every file is stored in
 * the lab's new draft folder (a resubmission has its own full set). The files' upload times when
 * the student first sees the return are kept as a baseline in the lab's own
 * state (state.redoBaseline), so this only ever compares the student's clock
 * with itself, never with the reviewer's. Callers save state afterwards. */
function itsEvidenceRedo(user, state, labKey, fileFields) {
  if (!itsLabReturned(user, labKey)) return { returned: false, allPresent: false, changed: false };
  const { reviewedAt } = itsLabAttempt(user, labKey);
  state.redoBaseline = state.redoBaseline || {};
  let baseline = state.redoBaseline[labKey];
  if (!baseline || baseline.reviewedAt !== reviewedAt) {
    baseline = { reviewedAt, files: Object.fromEntries(fileFields.map((field) => [field, state[field] ? state[field].uploadedAt : null])) };
    state.redoBaseline[labKey] = baseline;
  }
  return {
    returned: true,
    allPresent: fileFields.every((field) => itswEvidenceSaved(user, labKey, state, field)),
    changed: fileFields.some((field) => state[field] && state[field].uploadedAt !== baseline.files[field]),
  };
}

/* ---------- Lab status on every Help Desk module page ----------
 * A lab's status, the hero counter and the rail come only from the database:
 * the newest attempt loaded at sign-in, read with requiredLabStatus() (the
 * module cards' rule): 'not_submitted', 'waiting', 'passed' or 'returned'.
 * A Practice It lab (`phase: 'practice'`, Module 1) is never reviewed, so a
 * saved attempt reads 'practice' instead of 'waiting' (or 'passed', for an
 * attempt an instructor approved before Practice It stopped being reviewed).
 * A Return made before then still reads 'returned', with its notes.
 * The lab's saved state (module_progress.case_state) and its draft files
 * hold only work not yet sent (files added, the policy checkbox), so
 * clearing site data never changes what a lab shows. */

function itsLabIsPractice(labKey) {
  const lab = typeof LABS !== 'undefined' ? LABS.find((item) => item.key === labKey) : null;
  return Boolean(lab && lab.phase === 'practice');
}

function itsLabStatus(user, labKey) {
  const status = requiredLabStatus(itsLabAttempt(user, labKey));
  return (status === 'waiting' || status === 'passed') && itsLabIsPractice(labKey) ? 'practice' : status;
}

function itsLabSubmitted(user, labKey) {
  const status = itsLabStatus(user, labKey);
  return status === 'waiting' || status === 'passed' || status === 'practice';
}

function itsSubmittedDay(user, labKey) {
  const attempt = itsLabAttempt(user, labKey);
  return attempt ? new Date(attempt.completedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
}

// A save that failed, kept in memory only so the page can offer a retry.
const itsLabSubmitFailures = new Set();

function itsLabSubmitting(user, labKey) {
  return !!user && itsLabSubmissionsInFlight.has(`${user.userId}|${labKey}`);
}

/* The status line for one lab. label: "Lab 2.9", or "Lab" on a one-lab page.
 * prefix: the module's status classes (its01, its02, itss). ready: every
 * file the lab needs is added. pendingText: the prompt before anything is
 * submitted. */
function itsLabStatusHtml(user, labKey, { label, prefix, pendingText, ready = false }) {
  const status = itsLabStatus(user, labKey);
  const officialScore = (itsLabAttempt(user, labKey) || {}).officialScore;
  const line = status === 'practice' ? { pass: true, icon: 'ri-checkbox-circle-fill', text: `${label}: Complete · ${itsSubmittedDay(user, labKey)}` }
    : status === 'passed' ? { pass: true, icon: 'ri-checkbox-circle-fill', text: `${label} passed${typeof officialScore === 'number' ? ` · ${officialScore}%` : ''}` }
    : status === 'waiting' ? { icon: 'ri-send-plane-line', text: `${label} submitted ${itsSubmittedDay(user, labKey)}, waiting for instructor review` }
    : status === 'returned' && itsLabCritical(user, labKey) ? { icon: 'ri-error-warning-line', text: `${label}: ${ITS_CRITICAL_RESULT} — returned for revision, see your instructor’s notes below.` }
    : status === 'returned' ? { icon: 'ri-error-warning-line', text: `${label} returned for revision — see your instructor’s notes below.` }
    : itsLabSubmitting(user, labKey) ? { icon: 'ri-loader-4-line', text: `Submitting ${label}…` }
    : user && itsLabSubmitFailures.has(`${user.userId}|${labKey}`) ? { icon: 'ri-error-warning-line', text: typeof labAttemptRefusals !== 'undefined' && labAttemptRefusals.has(`${user.userId}:${labKey}`) ? `${label} wasn’t submitted. ${labAttemptRefusals.get(`${user.userId}:${labKey}`)}` : `${label} wasn’t submitted. Check your connection, then press Submit ${label}.` }
    : ready ? { icon: 'ri-upload-2-line', text: `Ready to submit ${label}` }
    : { icon: 'ri-time-line', text: pendingText };
  return `<div class="${prefix}-lab-status ${prefix}-status-${line.pass ? 'pass' : 'pending'}" data-its-lab-status="${esc(labKey)}" data-status="${status}"><i class="${line.icon}" aria-hidden="true"></i><span>${esc(line.text)}</span></div>`;
}

// Hero counter: "4 labs · 1 waiting for review · 1 passed · 1 returned";
// the waiting and returned parts appear only when non-zero. A page with
// Practice It labs always shows "N practice complete" ("3 labs · 1 practice
// complete · 0 passed").
function itsLabCounterText(user, labKeys) {
  const statuses = labKeys.map((key) => itsLabStatus(user, key));
  const count = (status) => statuses.filter((s) => s === status).length;
  const waitingCount = count('waiting');
  const returnedCount = count('returned');
  const hasPractice = labKeys.some(itsLabIsPractice);
  // The page header's words: "2 Practice Labs · 1 Prove It" (a module with no Practice It labs says "N labs").
  const practiceCount = labKeys.filter(itsLabIsPractice).length;
  const proveCount = labKeys.length - practiceCount;
  const labsText = hasPractice
    ? [`${practiceCount} Practice Lab${practiceCount === 1 ? '' : 's'}`, proveCount ? `${proveCount} Prove It` : ''].filter(Boolean).join(' · ')
    : `${labKeys.length} lab${labKeys.length === 1 ? '' : 's'}`;
  return [
    labsText,
    hasPractice ? `${count('practice')} practice complete` : '',
    waitingCount ? `${waitingCount} waiting for review` : '',
    `${count('passed')} passed`,
    returnedCount ? `${returnedCount} returned` : '',
  ].filter(Boolean).join(' · ');
}

// Rail fields for a row covering labKeys: ticked only when every lab passed
// (or, for Practice It, is practice complete); "Returned" or "In review"
// (moduleUnifiedNav's reviewState) otherwise. A ticked row also says
// "Passed" (every lab passed its review) or "Complete" (Practice It), through
// moduleUnifiedNav's doneLabel. Only Help Desk rows set doneLabel.
function itsLabRail(user, labKeys) {
  const statuses = labKeys.map((key) => itsLabStatus(user, key));
  const isComplete = statuses.every((status) => status === 'passed' || status === 'practice');
  const reviewState = statuses.includes('returned') ? 'returned'
    : !isComplete && statuses.every((status) => status === 'waiting' || status === 'passed' || status === 'practice') ? 'review'
    : undefined;
  const doneLabel = !isComplete ? undefined : statuses.every((status) => status === 'passed') ? 'Passed' : 'Complete';
  return { isComplete, reviewState, doneLabel };
}

// Walkthrough launch button: redo if any lab was returned, review once every
// lab is in (finishing again then sends nothing), otherwise start.
function itsWalkthroughButton(user, labKeys) {
  if (labKeys.some((key) => itsLabReturned(user, key))) return { icon: 'ri-restart-line', mode: 'redo' };
  if (labKeys.every((key) => itsLabSubmitted(user, key))) return { icon: 'ri-refresh-line', mode: 'review' };
  return { icon: 'ri-terminal-box-line', mode: 'start' };
}

/* A walkthrough is recorded only by the simulator's popup message. Coming
 * back by link (?coachComplete=) saves nothing, since anyone could type that
 * link: the page says the walkthrough wasn't recorded instead (ISSUE-041 from
 * Megan's Student Portal — Code Issues Log). Both sets are keyed
 * `${userId}|${coachId}` and last until the next page load. */
const itsUnrecordedWalkthroughs = new Set();
const itsBlockedWalkthroughs = new Set();
// A Finish that arrived before the walkthrough's ticket was done (Module 1:
// HD-2150 resolved with every outcome met).
const itsIncompleteWalkthroughs = new Set();

function itsNoteCoachReturn(user, coachId, labKeys) {
  if (new URLSearchParams(location.search).get('coachComplete') !== coachId) return;
  history.replaceState(null, '', location.pathname + location.hash);
  if (user && labKeys.some((key) => itsLabAcceptsAttempt(user, key))) itsUnrecordedWalkthroughs.add(`${user.userId}|${coachId}`);
}

/* Opens the walkthrough in a popup, so it can report back to this page.
 * Returns false and remembers it when the browser blocks the window. */
function itsLaunchWalkthrough(event, link, user, coachId) {
  event.preventDefault();
  const id = `${user ? user.userId : ''}|${coachId}`;
  if (!window.open(link.href, '_blank')) {
    itsBlockedWalkthroughs.add(id);
    return false;
  }
  itsBlockedWalkthroughs.delete(id);
  itsUnrecordedWalkthroughs.delete(id);
  itsIncompleteWalkthroughs.delete(id);
  return true;
}

// The Start button's text for Modules 3-11; Modules 1 and 2 name their labs.
const ITS_WALKTHROUGH_START = 'Start guided walkthrough';

// The message for a Finish that arrived too early, unless a page passes its
// own (a lab whose ticket isn't meant to be resolved).
const ITS_WALKTHROUGH_INCOMPLETE = 'Your walkthrough wasn’t saved: its ticket isn’t finished yet. Your work is still in the simulator. Finish every part of the ticket there, resolve it, then press Finish again.';

/* startLabel: the exact text of this lab's Start button, so the message
 * names the button the student actually sees. */
function itsWalkthroughNoticeHtml(user, coachId, labKeys, startLabel, incompleteText = ITS_WALKTHROUGH_INCOMPLETE) {
  const id = `${user ? user.userId : ''}|${coachId}`;
  const text = itsBlockedWalkthroughs.has(id)
    ? 'Your browser blocked the walkthrough window. Allow pop-ups for this site, then try again.'
    : itsIncompleteWalkthroughs.has(id)
      ? incompleteText
      : itsUnrecordedWalkthroughs.has(id) && labKeys.some((key) => itsLabAcceptsAttempt(user, key))
        ? `Your walkthrough finished but wasn’t recorded. Allow pop-ups for this site, then press ${startLabel} again from this page.`
        : '';
  return `<div class="itss-walkthrough-notice" data-its-walkthrough-notice="${esc(coachId)}" role="status"${text ? '' : ' hidden'}>${esc(text)}</div>`;
}

// Re-renders just the notice after a Start click, without redrawing the page.
function itsRefreshWalkthroughNotice(user, coachId, labKeys, startLabel, incompleteText) {
  const el = document.querySelector(`[data-its-walkthrough-notice="${coachId}"]`);
  if (el) el.outerHTML = itsWalkthroughNoticeHtml(user, coachId, labKeys, startLabel, incompleteText);
}

/* An evidence lab's first submission, from its Submit button: its files,
 * then one attempt, only when never submitted and every file is added.
 * onChange re-renders the lab (once for "Submitting…", once for the result). */
function itsSubmitEvidenceLab(user, moduleKey, labKey, fields, evidence, onChange) {
  if (!user || itsLabSubmitting(user, labKey) || itsLabStatus(user, labKey) !== 'not_submitted') return Promise.resolve(false);
  const failureKey = `${user.userId}|${labKey}`;
  itsLabSubmitFailures.delete(failureKey);
  // An upload can fail before recordLabAttempt() clears the last refusal.
  if (typeof labAttemptRefusals !== 'undefined') labAttemptRefusals.delete(`${user.userId}:${labKey}`);
  const pending = itsSubmitLabAttempt(user, moduleKey, labKey, fields, evidence);
  onChange();
  return pending.then((saved) => {
    if (!saved) itsLabSubmitFailures.add(failureKey);
    onChange();
    return saved;
  });
}

function itsSubmitButton(labKey, label) {
  return `<button type="button" class="itsw-evidence-button" data-its-submit="${esc(labKey)}"><i class="ri-send-plane-line" aria-hidden="true"></i> Submit ${esc(label)}</button>`;
}

function itsResubmitButton(labKey, label, enabled) {
  return `<button type="button" class="itsw-evidence-button" data-its-resubmit="${esc(labKey)}" ${enabled ? '' : 'disabled aria-disabled="true" style="opacity:.55;cursor:not-allowed"'}><i class="ri-send-plane-line" aria-hidden="true"></i> ${esc(label)}</button>
    ${enabled ? '' : '<p class="itss-instruction">Add or replace at least one evidence file to enable Resubmit.</p>'}`;
}

/* labs: [{ key, action }] — action tells the student how to resubmit. One
 * notice per returned lab, with the instructor's notes. */
function itsRedoNoticeHtml(user, labs) {
  const notes = (user && user.openLabRedoFeedbackByLabKey) || {};
  return labs.filter((lab) => itsLabReturned(user, lab.key)).map((lab) => {
    const items = notes[lab.key] || [];
    // The marked-lab view (portal/app.js) shows each note beside its section.
    const marked = typeof markedLabLinkHtml === 'function' ? `<p>${markedLabLinkHtml(lab.key)}</p>` : '';
    return `<div class="m01-redo-feedback" role="note" data-its-redo-notice="${esc(lab.key)}"><strong><i class="ri-feedback-line" aria-hidden="true"></i> ${itsLabCritical(user, lab.key) ? `${esc(itsLabTitle(lab.key))}: ${ITS_CRITICAL_RESULT}. Returned for revision` : `Returned for revision: ${esc(itsLabTitle(lab.key))}`}</strong>${items.length
      ? `<ul>${items.map((item) => `<li class="whitespace-pre-line">${item.item_label ? `<strong>${esc(item.item_label)}:</strong> ` : ''}${esc(item.comment || '')}</li>`).join('')}</ul>${marked}`
      : '<p>Your instructor returned this lab without written notes.</p>'}<p>${esc(lab.action)}</p></div>`;
  }).join('');
}

/* ---------- Faculty Lab Attempts: evidence files ----------
 * Called from the shared review card (portal/app.js) for every attempt; it
 * renders only for rows whose result lists evidence_files. A file gets an
 * Open button only when its path lies directly in this attempt's own folder,
 * so a row can never point the reviewer at another student's file. Open asks
 * Storage for a five-minute link under the reviewer's own session. */
function itsEvidenceAttemptFolder(row) {
  const lab = typeof LABS !== 'undefined' ? LABS.find((item) => item.key === row.lab_key) : null;
  if (!lab || !row.track_code || !row.user_id || !row.id) return null;
  return `${[row.track_code, row.user_id, lab.module, row.lab_key, row.id].join('/')}/`;
}

function itsEvidenceReviewPanel(row) {
  const files = row && row.result && Array.isArray(row.result.evidence_files) ? row.result.evidence_files : null;
  if (!files) return '';
  const folder = itsEvidenceAttemptFolder(row);
  const own = (path) => !!folder && typeof path === 'string' && path.startsWith(folder) && path.length > folder.length && !path.slice(folder.length).includes('/');
  return `<div class="mb-3 rounded-lg border border-[#1F4E79]/20 bg-[var(--mn-mist)] p-3" data-its-evidence-panel="${esc(row.id)}">
    <p class="text-sm font-semibold text-[var(--mn-mission-blue)] mb-2">Student evidence files (${files.length})</p>
    <ul class="space-y-2 text-sm">${files.map((file) => {
      const item = file && typeof file === 'object' ? file : {};
      const title = `${esc(String(item.label || ITSW_EVIDENCE_LABELS[item.field] || item.field || 'Evidence file'))}${item.name ? ` · <span class="text-gray-600">${esc(String(item.name))}</span>` : ''}${Number(item.size) ? ` <span class="text-xs text-gray-500">(${esc(itswFormatBytes(item.size))})</span>` : ''}`;
      return `<li class="flex flex-wrap items-center justify-between gap-2 rounded border border-gray-200 bg-white px-3 py-2"><span class="min-w-0 break-all">${title}</span>${own(item.path)
        ? `<span class="flex items-center gap-2"><button type="button" data-its-evidence-open="${esc(item.path)}" class="text-xs font-semibold text-white bg-[var(--mn-mission-blue)] hover:bg-[var(--mn-mission-blue-dark)] rounded-lg px-3 py-1.5">Open</button><span data-its-evidence-open-status class="text-xs text-gray-600"></span></span>`
        : '<span class="text-xs font-semibold text-gray-500">File unavailable</span>'}</li>`;
    }).join('')}</ul>
  </div>`;
}

// The tab opens before the link is requested, so pop-up blockers allow it.
async function itsOpenEvidenceFile(button) {
  const status = button.parentElement && button.parentElement.querySelector('[data-its-evidence-open-status]');
  const tab = window.open('', '_blank');
  if (tab) tab.opener = null;
  let url = null;
  try {
    const { data, error } = await mntSupabase.storage.from(ITS_EVIDENCE_BUCKET).createSignedUrl(button.dataset.itsEvidenceOpen, 300);
    if (error) console.error('lab evidence link failed', error);
    url = !error && data && data.signedUrl;
  } catch (err) {
    console.error('lab evidence link threw', err);
  }
  if (!url) {
    if (tab) tab.close();
    if (status) status.textContent = 'File unavailable';
    return;
  }
  if (tab) {
    tab.location.href = url;
    if (status) status.textContent = '';
  } else if (status) {
    status.innerHTML = `<a href="${esc(url)}" target="_blank" rel="noopener" class="underline">Pop-up blocked: open the file here</a>`;
  }
}

if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('click', (event) => {
    const button = event.target && event.target.closest && event.target.closest('[data-its-evidence-open]');
    if (button) itsOpenEvidenceFile(button);
  });
}

/* "Mark as done" on a Help Desk reading (shared by every Help Desk module page).
 *
 * A reading is done when the student presses the button at its end, as in
 * Canvas and Moodle. Nothing is inferred from scrolling or time on the page.
 * The date is saved in the module's module_progress.case_state, under the
 * state id `<moduleKey>-readings-v1`, as { readings: { '<moduleKey>-reading-<n>': <ISO time> } }.
 *
 * Reading keys are `<moduleKey>-reading-<n>`, where n is the number in the
 * reading's heading ("Reading 2 · ..."). Never rename one: a later check
 * reads these keys on the server, and a renamed key orphans the saved dates.
 *
 * "Done" shows only after the save is confirmed. While it is in flight the
 * button reads "Saving..."; a failed save leaves the reading as it was and
 * says so. Nothing here gates a lab or a module. */
const ITS_READINGS_STATE_VERSION = 'readings-v1';
const itsReadingsPages = new Map();    // moduleKey -> { getUser, refreshRail }
const itsReadingsSaving = new Set();   // `${userId}|${readingKey}` saves in flight
const itsReadingsFailed = new Map();   // `${userId}|${readingKey}` -> 'done' | 'undo'

function itsReadingKey(moduleKey, number) { return `${moduleKey}-reading-${number}`; }

// The reading number of a lesson block ({ h: 'Reading 2 · ...' }), or 0. A
// reading added between two others carries a letter ('Reading 2b · ...'): its
// number is then the text '2b', so its key is <moduleKey>-reading-2b and never
// collides with Reading 2. A plain number stays a number.
function itsReadingParse(text) {
  return /^\d+$/.test(String(text)) ? Number(text) : String(text);
}
function itsReadingNumberOf(block) {
  const match = block && typeof block.h === 'string' ? /^Reading (\d+[a-z]?)(?![A-Za-z0-9])/.exec(block.h) : null;
  return match ? itsReadingParse(match[1]) : 0;
}

// Students see each reading as "Lesson N.M": its place among the module's
// lessons. The saved keys and the data's "Reading N" headings don't change.
// Module 1 has no entry: Start Here is not a numbered lesson, so Reading N is Lesson 1.N.
const ITS_LESSON_ORDER = { 4: { 1: 1, '1b': 2, 2: 3, '2b': 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12 }, 12: { 1: 1, 3: 2, 2: 3 } };
function itsLessonNumber(moduleNumber, reading) {
  return `${moduleNumber}.${(ITS_LESSON_ORDER[moduleNumber] || {})[reading] || reading}`;
}
function itsLessonTitle(moduleNumber, heading) {
  return String(heading).replace(/^Reading (\d+[a-z]?)(?![A-Za-z0-9])/, (_, reading) => `Lesson ${itsLessonNumber(moduleNumber, reading)}`);
}
// The label of a filed lesson's card that holds one or more readings.
function itsLessonCardLabel(moduleNumber, lesson) {
  const numbers = itsReadingNumbersIn(lesson.blocks).map((reading) => itsLessonNumber(moduleNumber, reading));
  if (numbers.length > 1) return `Lessons ${numbers.join(' and ')}`;
  return `Lesson ${numbers[0] || lesson.number}`;
}

function itsReadingNumbersIn(blocks) {
  return blocks.map(itsReadingNumberOf).filter((number) => number !== 0);
}

// Registers a page: how to get its signed-in student and how to refresh its rail.
function itsReadingsRegister(moduleKey, getUser, refreshRail) {
  itsReadingsPages.set(moduleKey, { getUser, refreshRail });
}

function itsReadingsState(user, moduleKey) {
  const state = LabRuntime.loadCaseState(`${moduleKey}-${ITS_READINGS_STATE_VERSION}`, moduleKey, user, { readings: {} });
  if (!state.readings || typeof state.readings !== 'object' || Array.isArray(state.readings)) state.readings = {};
  return state;
}

function itsReadingDate(user, moduleKey, number) {
  if (!user) return '';
  const key = itsReadingKey(moduleKey, number);
  if (itsReadingsSaving.has(`${user.userId}|${key}`)) return '';
  const value = itsReadingsState(user, moduleKey).readings[key];
  return typeof value === 'string' ? value : '';
}

// True only when every reading in `numbers` has a saved date.
function itsReadingsComplete(user, moduleKey, numbers) {
  return Boolean(user) && numbers.length > 0 && numbers.every((number) => itsReadingDate(user, moduleKey, number));
}

function itsReadingDay(iso) {
  const date = iso ? new Date(iso) : null;
  return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '';
}

function itsReadingControlHtml(user, moduleKey, number) {
  const key = itsReadingKey(moduleKey, number);
  const id = `${user ? user.userId : ''}|${key}`;
  const saving = itsReadingsSaving.has(id);
  const failed = itsReadingsFailed.get(id);
  const date = itsReadingDate(user, moduleKey, number);
  let body;
  if (saving) {
    body = '<button type="button" class="its-reading-button" disabled>Saving…</button>';
  } else if (date) {
    const day = itsReadingDay(date);
    body = `<span class="its-reading-done-label"><i class="ri-check-line" aria-hidden="true"></i> Done${day ? ` · ${esc(day)}` : ''}</span>
      <button type="button" class="its-reading-undo" data-its-reading-action="undo">Mark as not done</button>`;
  } else {
    body = '<button type="button" class="its-reading-button" data-its-reading-action="done">Mark as done</button>';
  }
  const message = failed === 'undo' ? 'That didn’t save, so this lesson is still marked done. Try again.'
    : failed === 'done' ? 'That didn’t save, so this lesson is not marked done. Try again.' : '';
  return `<div class="its-reading-done" data-its-reading="${esc(key)}" data-its-reading-module="${esc(moduleKey)}" data-its-reading-number="${number}">
    ${body}
    <p class="its-reading-status" role="alert" tabindex="-1">${esc(message)}</p>
  </div>`;
}

// Renders a lesson's blocks with the control at the end of each reading: each
// "Reading N" heading starts a reading, and it runs to the next one or to the
// end of the blocks. `renderBlocks` is the page's own block renderer.
function itsBlocksWithReadings(blocks, renderBlocks, user, moduleKey) {
  let html = '';
  let segment = [];
  let current = 0;
  const finish = () => {
    html += renderBlocks(segment);
    if (current) html += itsReadingControlHtml(user, moduleKey, current);
    segment = [];
  };
  blocks.forEach((block) => {
    const number = itsReadingNumberOf(block);
    if (number) { finish(); current = number; }
    segment.push(block);
  });
  finish();
  return html;
}

// Saves one reading's date (or removes it). The state changes only after the
// write is confirmed to the student; a failed write puts the old state back.
function itsReadingSet(user, moduleKey, number, done, onSettled) {
  const key = itsReadingKey(moduleKey, number);
  const id = `${user.userId}|${key}`;
  if (itsReadingsSaving.has(id)) return;
  const stateId = `${moduleKey}-${ITS_READINGS_STATE_VERSION}`;
  const before = itsReadingsState(user, moduleKey);
  const previous = typeof before.readings[key] === 'string' ? before.readings[key] : '';
  const next = { ...before, readings: { ...before.readings } };
  if (done) next.readings[key] = new Date().toISOString(); else delete next.readings[key];
  itsReadingsSaving.add(id);
  itsReadingsFailed.delete(id);
  LabRuntime.saveCaseState(stateId, moduleKey, user, next, {
    onResult: (ok) => {
      itsReadingsSaving.delete(id);
      if (ok !== true) {
        // Built from the saved state as it is now, so another reading marked
        // while this one was saving keeps its date.
        const current = itsReadingsState(user, moduleKey);
        const restore = { ...current, readings: { ...current.readings } };
        if (previous) restore.readings[key] = previous; else delete restore.readings[key];
        LabRuntime.saveCaseState(stateId, moduleKey, user, restore, {});
        itsReadingsFailed.set(id, done ? 'done' : 'undo');
      }
      onSettled(ok === true);
    },
  });
}

function itsReadingClick(button) {
  const holder = button.closest('[data-its-reading]');
  if (!holder) return;
  const moduleKey = holder.getAttribute('data-its-reading-module');
  const number = itsReadingParse(holder.getAttribute('data-its-reading-number'));
  const page = itsReadingsPages.get(moduleKey);
  const user = page && page.getUser();
  if (!user || number === 0 || number === '' || (typeof number === 'number' && !(number > 0))) return;
  const done = button.getAttribute('data-its-reading-action') === 'done';
  const redraw = (focusStatus) => {
    // A different student may have signed in on this tab while the save ran.
    const now = page.getUser();
    if (!now || now.userId !== user.userId) return;
    const live = document.querySelector(`[data-its-reading="${itsReadingKey(moduleKey, number)}"]`);
    if (live) live.outerHTML = itsReadingControlHtml(user, moduleKey, number);
    const fresh = document.querySelector(`[data-its-reading="${itsReadingKey(moduleKey, number)}"]`);
    // A live region inserted with its text already in it is often not announced: empty it, then refill it a moment later.
    const statusLine = fresh && fresh.querySelector('.its-reading-status');
    if (statusLine && statusLine.textContent) {
      const failureText = statusLine.textContent;
      statusLine.textContent = '';
      setTimeout(() => { statusLine.textContent = failureText; }, 120);
    }
    if (focusStatus && fresh) {
      const target = fresh.querySelector('[data-its-reading-action]') || fresh.querySelector('.its-reading-status');
      if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
    }
    if (page.refreshRail) page.refreshRail();
  };
  itsReadingSet(user, moduleKey, number, done, () => redraw(true));
  redraw(false);
}

if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('click', (event) => {
    const button = event.target && event.target.closest && event.target.closest('[data-its-reading-action]');
    if (button) itsReadingClick(button);
  });
}

function itswInDevelopment({ title, previewText }) {
  return `<div class="itsw-in-development"><i class="ri-tools-line" aria-hidden="true"></i><div><strong>${esc(title || 'Lab content in development')}</strong><p>${esc(previewText)}</p></div></div>`;
}

/* The old shared page template (lesson cards, Learn / Try It Yourself /
 * Coming up in your lab, and one guided lab; the itss- CSS block in
 * it-support-shared.css). Every Help Desk module has its own page now, so
 * nothing calls it; listed for removal (2026-12-19). */
function itsSimpleLessonCard(lesson) {
  return `<details class="itss-lesson" data-itss-lesson="${esc(lesson.id)}">
    <summary><span class="itss-lesson-icon"><i class="${esc(lesson.icon)}" aria-hidden="true"></i></span><span><strong>Lesson ${esc(lesson.number)} · ${esc(lesson.title)}</strong><small>${formatInstructionalMinutes(lesson.minutes)}</small></span><i class="ri-arrow-down-s-line itss-chevron" aria-hidden="true"></i></summary>
    <div class="itss-lesson-body">
      <h4>What You’ll Learn</h4>
      <ul>${lesson.learn.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
      ${lesson.topics.map((topic) => `<div class="itss-lesson-topic"><strong>${esc(topic.heading)}</strong><p>${esc(topic.body)}</p></div>`).join('')}
      <div class="itss-practice"><strong><i class="ri-flashlight-line" aria-hidden="true"></i> Try It Yourself</strong><ol>${lesson.practice.map((item) => `<li>${esc(item)}</li>`).join('')}</ol></div>
      <div class="itss-preview"><i class="ri-arrow-right-circle-line" aria-hidden="true"></i><span><strong>Coming up in your lab:</strong> ${esc(lesson.comingUp)}</span></div>
    </div>
  </details>`;
}

function itsCoachLaunchCard({ user, coachId, labKeys }) {
  const button = itsWalkthroughButton(user, labKeys);
  const label = { redo: 'Redo the walkthrough', review: 'Review the walkthrough', start: ITS_WALKTHROUGH_START }[button.mode];
  return `<a class="itsw-evidence-button" data-its-coach-launch href="${esc(itsCoachLaunchHref(coachId, user))}" target="_blank" rel="opener">
    <i class="${button.icon}" aria-hidden="true"></i> ${label}
  </a>
  ${itsWalkthroughNoticeHtml(user, coachId, labKeys, ITS_WALKTHROUGH_START)}
  ${labKeys.map((key) => itsLabStatusHtml(user, key, { label: labKeys.length === 1 ? 'Lab' : itsLabTitle(key), prefix: 'itss', pendingText: 'Complete the guided walkthrough in the simulator to finish this lab.' })).join('')}`;
}

/* lab: optional { coachId, labKeys, description, notice }. When present, the Prove
 * section is a launch card into the real 'coachId' guided walkthrough
 * (state/onMessage handled by the caller).
 * When absent, falls back to the original "lab content in development"
 * notice for any module that genuinely has neither. sources: optional array
 * of {title, org, url, note} — rendered via moduleSourcesBlock() and given
 * its own detached "Reference" nav group (moduleUnifiedNav()'s
 * `supplemental: true`), same treatment as every other course's modules. */
function itsSimpleModuleView({ user, program, moduleKey, moduleNumber, lessons, lede, labPreview, lab, sources }) {
  const module = program.modules[moduleKey];
  if (typeof markModuleContentOpened === 'function') markModuleContentOpened(user, 'it-support', moduleKey);
  const numLabel = String(moduleNumber).padStart(2, '0');
  const navSections = [
    { id: 'learn', title: 'Lessons', type: 'lecture', isComplete: true, scrollId: `itss-lessons-${numLabel}` },
    { id: 'practice', title: 'Guided lab', type: 'lab', ...(lab ? itsLabRail(user, lab.labKeys) : { isComplete: false }), scrollId: `itss-lab-${numLabel}` },
    ...(sources?.length ? [{ id: 'sources', title: 'Sources & Further Reading', type: 'read', isComplete: null, scrollId: `itss-sources-${numLabel}`, gated: false, supplemental: true }] : []),
  ];
  return `<div class="itss-shell">
    ${moduleTopbar(user, program)}
    ${moduleProgressShell(navSections, { moduleKey: `its${numLabel}`, stageKey: moduleKey })}
    <main class="itss-main">
      <section class="itss-hero" aria-labelledby="itss-title-${numLabel}"><p class="itss-kicker">Module ${moduleNumber} · ${formatInstructionalMinutes(module.durationMinutes)} · Week ${esc(String(module.week))}</p><h1 id="itss-title-${numLabel}">${esc(module.title)}</h1><p class="itss-lede">${esc(lede)}</p></section>

      <section class="itss-section" id="itss-lessons-${numLabel}" aria-labelledby="itss-lessons-title-${numLabel}"><div class="itss-section-heading"><span>L</span><div><p class="itss-kicker">Learn</p><h2 id="itss-lessons-title-${numLabel}">${lessons.length} foundation lesson${lessons.length === 1 ? '' : 's'}</h2></div></div><p class="itss-instruction">Open each lesson for the full walkthrough, then work its Try It Yourself exercise.</p>
        <div class="itss-lesson-grid">${lessons.map(itsSimpleLessonCard).join('')}</div>
      </section>

      <section class="itss-section its-coach-lab" id="itss-lab-${numLabel}" aria-labelledby="itss-lab-title-${numLabel}"><div class="itss-section-heading"><span>P</span><div><p class="itss-kicker">Practice It${lab ? ' · guided walkthrough' : ''}</p><h2 id="itss-lab-title-${numLabel}">Guided lab</h2></div></div>
        ${lab
          ? `<p class="itss-instruction">${esc(lab.description)}</p>${lab.notice || ''}${itsCoachLaunchCard({ user, coachId: lab.coachId, labKeys: lab.labKeys })}`
          : itswInDevelopment({ title: 'Lab content in development', previewText: labPreview })}
      </section>

      ${sources?.length ? `<section class="itss-section" id="itss-sources-${numLabel}" aria-labelledby="itss-sources-title-${numLabel}"><div class="itss-section-heading"><span><i class="ri-book-open-line" aria-hidden="true"></i></span><div><p class="itss-kicker">Reference — not a graded step</p><h2 id="itss-sources-title-${numLabel}">Sources &amp; Further Reading</h2></div></div>${moduleSourcesBlock(sources)}</section>` : ''}
    </main>
  </div>`;
}
