/** The events of one kind in a finished transaction. */
export const events = (t, name) => (t.events ?? []).filter(e => e.eventType.split('<')[0].endsWith('::' + name));
