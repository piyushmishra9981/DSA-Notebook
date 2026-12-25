/**
 * Shared step builder so every algorithm trace produces consistent,
 * beginner-friendly 5-part teaching explanations + highlighted variable diffs.
 */
export function makeStep({
  title,
  what,
  why,
  changed,
  observe,
  next,
  hinglish = null,
  vars = {},
  state = {},
}) {
  return {
    title,
    what,
    why,
    changed,
    observe,
    next,
    hinglish,
    vars,
    state,
  }
}

/**
 * Helper returning indices of variables whose value changed vs previous step.
 */
export function getChangedVarKeys(prevVars = {}, currVars = {}) {
  const changed = new Set()
  for (const key of Object.keys(currVars)) {
    if (String(prevVars[key]) !== String(currVars[key])) {
      changed.add(key)
    }
  }
  return changed
}
