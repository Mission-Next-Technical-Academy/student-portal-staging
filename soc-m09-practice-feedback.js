// Instant feedback for the guided case.
const SocWorkflowCoach = (() => {
  'use strict';

  const list = (value) => Array.isArray(value) ? value : [];
  const record = (value) => value && typeof value === 'object' && !Array.isArray(value);
  const CONTAINMENT_NODES = ['isolate', 'revoke-session', 'block-indicator', 'remove-persistence', 'restore'];
  const VERIFY_NODES = ['scan', 'monitor'];

  function designFacts(design) {
    const nodes = list(design.nodes);
    const edges = list(design.edges).filter((edge) => record(edge) && nodes.includes(edge.from) && nodes.includes(edge.to));
    const reaches = (from, to) => {
      const seen = new Set([from]);
      const queue = [from];
      while (queue.length) {
        const current = queue.shift();
        for (const edge of edges) {
          if (edge.from !== current || seen.has(edge.to)) continue;
          if (edge.to === to) return true;
          seen.add(edge.to);
          queue.push(edge.to);
        }
      }
      return false;
    };
    const contained = nodes.filter((node) => CONTAINMENT_NODES.includes(node));
    const gated = contained.filter((node) => nodes.includes('approval') && reaches('approval', node));
    const evidenceBeforeApproval = nodes.includes('preserve') && nodes.includes('approval') && reaches('preserve', 'approval');
    // Disruptive steps that feed back into preservation or approval run the
    // wrong way round: they act before evidence is saved or sign-off is given.
    const orderingErrors = edges.filter((edge) => CONTAINMENT_NODES.includes(edge.from)
      && (edge.to === 'preserve' || edge.to === 'approval')).map((edge) => `${edge.from}>${edge.to}`);
    const verifiedAfterContainment = gated.some((node) => VERIFY_NODES.some((check) => nodes.includes(check) && reaches(node, check)));
    return {
      designId: design.id,
      evidenceBeforeApproval,
      containmentSteps: contained.length,
      gatedSteps: gated.length,
      verifiedAfterContainment,
      orderingErrors,
    };
  }

  return Object.freeze({ designFacts });
})();
