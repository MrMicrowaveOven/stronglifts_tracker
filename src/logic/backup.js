// Turns the app's saved data into a portable text blob (and back), so people
// can back up their history before reinstalling/updating, or move it to a
// new phone. Deliberately just the data fields — not the whole app state —
// so future app versions can still read old backups.

export function exportPayload(state) {
  const data = {
    units: state.units,
    barWeight: state.barWeight,
    availablePlates: state.availablePlates,
    lifts: state.lifts,
    nextWorkout: state.nextWorkout,
    sessions: state.sessions,
  };
  return JSON.stringify(
    {
      app: 'iron-log',
      version: 1,
      exportedAt: new Date().toISOString(),
      data,
    },
    null,
    2
  );
}

export function parseImport(text) {
  let parsed;
  try {
    parsed = JSON.parse(text.trim());
  } catch (e) {
    throw new Error("That doesn't look like valid backup text — couldn't parse it.");
  }

  // accept either the wrapped { app, data } format or a raw data object
  const data = parsed && typeof parsed === 'object' && parsed.data ? parsed.data : parsed;

  if (!data || typeof data !== 'object' || !data.lifts || !data.sessions) {
    throw new Error("This doesn't look like an Iron Log backup — missing expected data.");
  }

  return data;
}
