// Letter signers — the HQ Natural Resources Division staff authorized to sign a
// permit letter. Nobody signs in the system: the lead downloads the letter, gets it
// signed outside the system (DocuSign), and uploads the signed copy. The signer's name and classification print
// on the letter. An administrator sets the default for multi-district letters on
// Templates & defaults (DEFAULT_LETTER_SIGNER_KEY); the lead can change the
// signer on a permit (review wizard, step 2). Invented, deterministic mock data.
export const signerOptions = [
  { id: 'sig-quintero', name: 'Dana Sarabia', classification: 'Senior Environmental Scientist', email: 'nrd.research@parks.ca.gov', phone: '(916) 555-0110' },
  { id: 'sig-okafor', name: 'J. Okafor', classification: 'Environmental Scientist', email: 'jokafor@parks.ca.gov', phone: '(916) 555-0142' },
  { id: 'sig-mendez', name: 'R. Mendez', classification: 'Environmental Program Manager', email: 'rmendez@parks.ca.gov', phone: '(916) 555-0155' },
  { id: 'sig-anand', name: 'Priya Anand', classification: 'Environmental Scientist', email: 'panand@parks.ca.gov', phone: '(916) 555-0168' },
];
export const defaultSignerId = 'sig-quintero'; // used until an administrator picks one
export const DEFAULT_LETTER_SIGNER_KEY = 'default-letter-signer-multi';
