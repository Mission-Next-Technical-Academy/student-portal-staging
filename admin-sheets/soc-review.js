// The SOC review definitions contain instructor guidance. The guide's row policy
// controls access. Only the exact release reviewed with this portal may register.
const SocReview = (() => {
  const digest = '06b7a5bc09825ae28ca1a708b75d6ab47733e98a01360cb987f8a5a5d84307cc';
  const labs = new Set([
    'lab-soc-escalation',
    'lab-identity-investigation',
    'lab-siem-triage',
    'lab-detection-rule',
    'lab-endpoint-investigation',
    'lab-threat-hunt-independent',
    'lab-email-triage',
    'lab-network-investigation',
    'lab-network-email-independent',
    'lab-vuln-prioritization',
    'lab-vuln-queue',
    'lab-active-incident',
    'lab-attack-mapping',
    'lab-exec-report',
    'lab-capstone',
  ]);
  let generation = 0;
  let ready = false;
  let pending = null;

  function reset() {
    generation += 1;
    pending = null;
    ready = false;
    registerTicket();
    AdminSubmissionSheet.forgetRendered();
  }

  async function loadDefinitions(client, epoch) {
    const { data, error } = await client.from('instructor_guides')
      .select('source:content->>socReview').eq('track_code', 'SOCAN').maybeSingle();
    if (epoch !== generation) return;
    if (error || !data?.source) throw new Error('Review definitions unavailable');
    // Reject other guide content before import, including a different release.
    const bytes = new TextEncoder().encode(data.source);
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    const actual = Array.from(hash, (byte) => byte.toString(16).padStart(2, '0')).join('');
    if (actual !== digest) throw new Error('Review version mismatch');
    if (epoch !== generation) return;
    const url = URL.createObjectURL(new Blob([bytes], { type: 'text/javascript' }));
    try {
      const review = await import(url);
      if (epoch !== generation) return;
      const definitions = new Map();
      review.install({
        ...AdminSubmissionSheet,
        register(keys, definition) {
          for (const key of keys) definitions.set(key, definition);
          return definition;
        },
      });
      if (![...labs].every((key) => definitions.has(key))) {
        throw new Error('Incomplete review definitions');
      }
      for (const key of labs) AdminSubmissionSheet.register(key, definitions.get(key));
      ready = true;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function load(client) {
    if (ready || pending) return pending;
    const epoch = generation;
    pending = loadDefinitions(client, epoch).catch(() => {
      if (epoch !== generation) return;
      reset();
      console.warn('SOC instructor sheets unavailable. Check the SOC guide release.');
    });
    return pending;
  }

  // Use the ordinary sheet renderer for the released score and ticket. This
  // definition has no answer checks and is also the staff fallback offline.
  function registerTicket() {
    AdminSubmissionSheet.register([...labs], {
      title: (result, ctx) => Array.isArray(typeof LABS === 'undefined' ? null : LABS)
        ? LABS.find((lab) => lab.key === ctx.row.lab_key)?.title || 'SOC submission'
        : 'SOC submission',
      serverRecommendation: true,
      sections: [{
        id: 'ticket',
        title: 'Submitted work',
        required: false,
        answer: (result) => Array.isArray(result.case_display)
          ? result.case_display.filter(Array.isArray) : [],
      }, {
        id: 'notes',
        title: 'Analyst work notes',
        required: false,
        response: (result) => {
          const ticket = result.case_record || {};
          const handoff = Object.entries(ticket.handoff || {}).filter(([, value]) => typeof value === 'string' && value.trim());
          return [
            { label: 'Analyst work notes · student response', text: ticket.notes || '' },
            ...handoff.map(([key, text]) => ({ label: 'Handoff · ' + key[0].toUpperCase() + key.slice(1), text })),
          ];
        },
      }],
    });
  }

  registerTicket();
  return Object.freeze({ load, reset });
})();
