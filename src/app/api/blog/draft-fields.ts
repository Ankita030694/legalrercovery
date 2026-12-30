/** The fields the blog generator fills in, cleaned for saving. Leaves out what was not sent. */
export function draftFields(body: Record<string, unknown>) {
  const fields: Record<string, unknown> = {};
  if (Array.isArray(body.references)) {
    fields.references = body.references
      .map((source) => ({ title: String(source?.title || ''), url: String(source?.url || '') }))
      .filter((source) => source.title || source.url);
  }
  if (Array.isArray(body.keywords)) fields.keywords = body.keywords.map(String);
  if (typeof body.imageAlt === 'string') fields.imageAlt = body.imageAlt;
  if (typeof body.infographicAlt === 'string') fields.infographicAlt = body.infographicAlt;
  if (typeof body.aiAssisted === 'boolean') fields.aiAssisted = body.aiAssisted;
  return fields;
}
