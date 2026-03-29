export function validateNotePayload(payload, { partial = false } = {}) {
  const errors = [];

  if (!partial || Object.hasOwn(payload, 'title')) {
    if (typeof payload.title !== 'string' || payload.title.trim().length < 3) {
      errors.push('title must be a string with at least 3 characters');
    }
  }

  if (!partial || Object.hasOwn(payload, 'content')) {
    if (typeof payload.content !== 'string' || payload.content.trim().length < 1) {
      errors.push('content must be a non-empty string');
    }
  }

  if (Object.hasOwn(payload, 'tags')) {
    if (!Array.isArray(payload.tags) || payload.tags.some((tag) => typeof tag !== 'string')) {
      errors.push('tags must be an array of strings');
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export function normalizeNotePayload(payload) {
  return {
    title: payload.title?.trim(),
    content: payload.content?.trim(),
    tags: Array.isArray(payload.tags)
      ? payload.tags.map((tag) => tag.trim()).filter(Boolean)
      : []
  };
}
