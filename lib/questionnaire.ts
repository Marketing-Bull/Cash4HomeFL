/**
 * The optional property questionnaire shown on /thank-you after a seller submits the
 * cash offer form. One list, used by the form (to render it) and by the API route
 * (to label answers in the email and drop anything that isn't a known question).
 *
 * Keep it to things a cash buyer needs to shape an offer. No mortgage balances,
 * income, ID numbers or other sensitive details.
 */
export type Question = {
  id: string;
  label: string;
  /** single: tap one chip. multi: tap several. text: short optional typed answer. */
  type: 'single' | 'multi' | 'text';
  options?: string[];
  /** For multi: the option that clears the others when tapped. */
  exclusive?: string;
  placeholder?: string;
};

export type QuestionStep = {
  title: string;
  questions: Question[];
};

export const questionnaireSteps: QuestionStep[] = [
  {
    title: 'The home',
    questions: [
      {
        id: 'propertyType',
        label: 'What kind of property is it?',
        type: 'single',
        options: ['Single-family house', 'Condo or townhouse', 'Duplex or multi-family', 'Mobile home', 'Land', 'Other'],
      },
      { id: 'beds', label: 'Bedrooms', type: 'single', options: ['1', '2', '3', '4', '5+'] },
      { id: 'baths', label: 'Bathrooms', type: 'single', options: ['1', '1.5', '2', '2.5', '3+'] },
      {
        id: 'sqft',
        label: 'About how big is it?',
        type: 'single',
        options: ['Under 1,000 sq ft', '1,000–1,500', '1,500–2,000', '2,000–2,500', '2,500+', 'Not sure'],
      },
      {
        id: 'yearBuilt',
        label: 'About when was it built?',
        type: 'single',
        options: ['Before 1970', '1970–1989', '1990–2004', '2005 or newer', 'Not sure'],
      },
    ],
  },
  {
    title: 'Condition',
    questions: [
      {
        id: 'condition',
        label: 'Overall, how would you describe the condition?',
        type: 'single',
        options: ['Move-in ready', 'Needs cosmetic updates', 'Needs major repairs', 'Needs a full rehab', 'Not sure'],
      },
      {
        id: 'roofAge',
        label: 'How old is the roof?',
        type: 'single',
        options: ['Under 10 years', '10–20 years', 'Over 20 years', 'Not sure'],
      },
      {
        id: 'acAge',
        label: 'How old is the A/C?',
        type: 'single',
        options: ['Under 5 years', '5–10 years', 'Over 10 years', 'Not working', 'Not sure'],
      },
      {
        id: 'issues',
        label: 'Any of these going on? Tap all that apply.',
        type: 'multi',
        options: [
          'Roof leaks',
          'Water or flood damage',
          'Mold',
          'Foundation or structural',
          'Plumbing',
          'Electrical',
          'Termites',
          'Fire damage',
          'None that I know of',
        ],
        exclusive: 'None that I know of',
      },
      {
        id: 'kitchenBaths',
        label: 'Kitchen and bathrooms are…',
        type: 'single',
        options: ['Updated in the last 10 years', 'Original or dated', 'A mix'],
      },
      { id: 'pool', label: 'Is there a pool?', type: 'single', options: ['Yes', 'No'] },
    ],
  },
  {
    title: 'Your situation',
    questions: [
      {
        id: 'occupancy',
        label: 'Who lives there now?',
        type: 'single',
        options: ['I do (or my family)', 'Tenants', "It's vacant"],
      },
      { id: 'hoa', label: 'Is there an HOA?', type: 'single', options: ['Yes', 'No', 'Not sure'] },
      {
        id: 'codeViolations',
        label: 'Any open permits or code violations?',
        type: 'single',
        options: ['Yes', 'No', 'Not sure'],
      },
      {
        id: 'liens',
        label: 'Any liens or back taxes on the property?',
        type: 'single',
        options: ['Yes', 'No', 'Not sure'],
      },
      {
        id: 'timeline',
        label: 'When would you like to sell?',
        type: 'single',
        options: ['As soon as possible', 'Within 30 days', '1–3 months', 'Just exploring'],
      },
      {
        id: 'reason',
        label: "What's prompting the sale?",
        type: 'single',
        options: [
          'Relocating',
          'Inherited the home',
          'Too many repairs',
          'Tired of being a landlord',
          'A life change',
          'Other',
          'Prefer not to say',
        ],
      },
      {
        id: 'priceInMind',
        label: 'Do you have a price in mind? (optional)',
        type: 'text',
        placeholder: 'e.g. $350,000, or leave blank',
      },
      {
        id: 'bestTime',
        label: "What's the best time to reach you?",
        type: 'single',
        options: ['Morning', 'Afternoon', 'Evening', 'Anytime'],
      },
    ],
  },
];

export const allQuestions: Question[] = questionnaireSteps.flatMap((step) => step.questions);

export const MAX_PHOTOS = 10;
/** Vercel caps a function request body at 4.5 MB, so every upload stays under this. */
export const MAX_UPLOAD_BYTES = 4_200_000;
export const NOTES_MAX = 1500;
export const TEXT_MAX = 120;
