/* Issue #282: a learner's unreviewed lab attempts come without scores, results
 * or a pass mark. The database hides those rows in lab_attempts and returns
 * them, redacted, through lab_attempts_readable, which also gives staff and
 * reviewed rows in full. Sending every lab_attempts read there in one place
 * keeps a new read from missing pending attempts. Writes are unchanged. */
function routeLabAttemptReads(client) {
  if (!client || typeof client.from !== 'function') return client;
  const from = client.from.bind(client);
  client.from = (relation) => {
    const table = from(relation);
    if (relation === 'lab_attempts') table.select = (...args) => from('lab_attempts_readable').select(...args);
    return table;
  };
  return client;
}
// Loaded between the Supabase library and supabase-config.js, which creates the client.
if (typeof supabase !== 'undefined') {
  const { createClient } = supabase;
  supabase = { ...supabase, createClient: (...args) => routeLabAttemptReads(createClient(...args)) };
}
