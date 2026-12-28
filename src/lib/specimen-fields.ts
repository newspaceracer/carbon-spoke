// Read + validate the shared specimen dialog (components/SpecimenDialog.astro).
// ONE rule for the application form and the review wizard: every field is
// required; the first empty one is flagged at the field and nothing is returned.
import { flagField } from './form-feedback';

export interface SpecimenFields { species: string; quantity: string; size: string; condition: string }

const FIELDS: [keyof SpecimenFields, string][] = [
  ['species', 'Enter a species'],
  ['quantity', 'Enter a quantity'],
  ['size', 'Enter a size'],
  ['condition', 'Enter a condition'],
];
const el = (k: string) => document.getElementById(`ns-${k}`) as any;

/** The dialog's values, or null after flagging the first empty field. */
export function readSpecimen(): SpecimenFields | null {
  const out = {} as SpecimenFields;
  for (const [k, message] of FIELDS) {
    const v = (el(k)?.value ?? '').toString().trim();
    if (!v) { flagField(el(k), message); return null; }
    out[k] = v;
  }
  return out;
}

/** Fill the dialog (edit) or clear it (add), dropping any stale invalid flag. */
export function fillSpecimen(s?: Partial<SpecimenFields> | null): void {
  for (const [k] of FIELDS) {
    const f = el(k);
    if (!f) continue;
    f.value = s?.[k] ?? '';
    f.invalid = false; f.invalidText = '';
  }
}
