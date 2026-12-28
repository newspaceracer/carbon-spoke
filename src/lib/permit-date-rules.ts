// The permit-window date rules — ONE set for the application form's requested
// dates (ProjectInfoStep) and the review wizard's authorized window (final-letter),
// so the wizard never accepts or refuses a date the form would treat differently
// (epic R50, R72). Pure: ISO strings in, the first broken rule out.

export interface DateRuleError { field: 'from' | 'to'; message: string }

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** The first rule a permit window breaks, or null. `prevStartISO` is the start
 *  already on record: an unchanged start is never flagged as past, so a window
 *  that began earlier can still have its end corrected. */
export function checkPermitWindow(startISO: string, endISO: string, prevStartISO?: string): DateRuleError | null {
  if (startISO !== prevStartISO && startISO < iso(new Date())) return { field: 'from', message: 'Start date can’t be in the past' };
  if (endISO < startISO) return { field: 'to', message: 'End date must be on or after the start date' };
  const [y, m, d] = startISO.split('-').map(Number);
  if (endISO > iso(new Date(y + 1, m - 1, d))) return { field: 'to', message: 'A permit can’t be longer than 12 months' };
  return null;
}

/** Set or clear Carbon's invalid state on a date input. */
export function flagDate(input: any, message: string): void {
  if (!input) return;
  input.invalid = !!message;
  input.invalidText = message;
}
