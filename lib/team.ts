/**
 * People besides the owner who appear on the About page.
 *
 * Facts come from Alex (Dec 5, 2026) and from public records, each noted with its
 * source below. Nothing here is guessed. A member shows on the live site only once
 * `signedOff` is true, which means the person has read and approved their own bio.
 * Until then the section renders only on Vercel preview deployments, with visible
 * placeholders, so Alex can review it.
 */
export type TeamMember = {
  /** Anchor id on /about. */
  slug: string;
  name: string;
  /** Their role for Cash4HomeFL, in Alex's words. */
  role: string;
  /** Path under /public. Must be a photo the person supplied or approved. */
  photo: string | null;
  photoSize: { width: number; height: number };
  bio: string[];
  /** Short facts shown as a list under the bio. */
  facts: { label: string; value: string }[];
  /** NMLS ID. Required on the page if the mortgage role stays in the bio. */
  nmlsId: string | null;
  /** A line in the person's own words. Optional. */
  ownWords: string | null;
  /** True only after the person approves this exact bio. Gates the live site. */
  signedOff: boolean;
};

export const team: TeamMember[] = [
  {
    slug: 'taujhae-oladejo',
    name: 'Taujhae Oladejo',
    role: 'Reviews every purchase',
    photo: null,
    photoSize: { width: 300, height: 300 },
    bio: [
      // Alex, Dec 5, 2026: title closer, mortgage broker and real estate agent; reviews all
      // the home purchases; active real estate investor in Palm Beach County.
      // New Path Title "Our Team" page: Title Manager. DBPR: sales associate SL3453650,
      // licensed Sep 27, 2019, employed by Gulfstream Real Estate Solutions Inc.
      // LinkedIn (self-reported): title and closing work since 2017, MBA from FAU.
      'Taujhae Oladejo reviews every house Cash4HomeFL buys before we close. He knows a closing from every side of the table.',
      "He's the Title Manager at New Path Title in West Palm Beach and has worked in title and closings since 2017. He's also a Florida real estate sales associate, licensed since 2019 and now with Gulfstream Real Estate Solutions, and a mortgage loan originator.",
      'Taujhae is an active real estate investor in Palm Beach County himself, and he holds an MBA from Florida Atlantic University.',
    ],
    facts: [
      { label: 'Title', value: 'Title Manager, New Path Title, West Palm Beach' },
      { label: 'Real estate', value: 'Florida sales associate, Gulfstream Real Estate Solutions' },
      { label: 'Investing', value: 'Active investor in Palm Beach County' },
    ],
    nmlsId: null,
    ownWords: null,
    signedOff: false,
  },
];

/** Preview builds show unapproved members so Alex can review them; production never does. */
export function visibleTeam(): TeamMember[] {
  const isProduction = process.env.VERCEL_ENV === 'production';
  return team.filter((member) => member.signedOff || !isProduction);
}
