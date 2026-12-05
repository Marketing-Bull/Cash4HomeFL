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
  /**
   * Before-and-after photos of the person's own renovations, shown as trust, never with
   * addresses or prices. A pair appears only once both photos are in /public. Photos must
   * come from the person, not from Instagram or MLS listings.
   */
  projects: { caption: string; before: string | null; after: string | null }[];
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
      // Alex, Dec 5, 2026: title closer and real estate agent; reviews all the home purchases;
      // active real estate investor in Palm Beach County. Alex chose to leave the mortgage role out.
      // New Path Title "Our Team" page: Title Manager. DBPR: sales associate SL3453650,
      // licensed Sep 27, 2019, employed by Gulfstream Real Estate Solutions Inc.
      // LinkedIn (self-reported): title and closing work since 2017, MBA from FAU.
      // MLS listings (Redfin, Keyes, Bex Realty): listed/sold 2234 SE Brekenridge Cir, Port St. Lucie
      // (Sep 2025) and 4260 Village Dr B, Delray Beach (Mar 2026) with Gulfstream.
      // Instagram @taujhae: "The Business Scientist", flip before-and-afters. Deal addresses and
      // prices left out until Taujhae approves them.
      'Taujhae Oladejo reviews every house Cash4HomeFL buys before we close. He works deals from every side of the table.',
      "He's the Title Manager at New Path Title in West Palm Beach and has worked in title and closings since 2017. He's also a licensed Florida real estate agent with Gulfstream Real Estate Solutions, licensed since 2019, and has listed and sold homes from Port St. Lucie to Delray Beach.",
      'Taujhae is an investor too. He buys, renovates and resells homes around West Palm Beach and shares the before-and-afters online as "The Business Scientist." His approach: buy, renovate, repeat. He holds an MBA from Florida Atlantic University.',
    ],
    facts: [
      { label: 'Title', value: 'Title Manager, New Path Title, West Palm Beach' },
      { label: 'Real estate', value: 'Licensed Florida real estate agent, Gulfstream Real Estate Solutions' },
      { label: 'Investing', value: 'Buys, renovates and resells homes around West Palm Beach' },
    ],
    // Taujhae to supply the photos (Dec 5, 2026). Files go in public/images/team/taujhae/.
    projects: [
      { caption: 'West Palm Beach renovation', before: null, after: null },
      { caption: 'West Palm Beach renovation', before: null, after: null },
      { caption: 'West Palm Beach renovation', before: null, after: null },
    ],
    ownWords: null,
    signedOff: false,
  },
];

/** Preview builds show unapproved members so Alex can review them; production never does. */
export function visibleTeam(): TeamMember[] {
  const isProduction = process.env.VERCEL_ENV === 'production';
  return team.filter((member) => member.signedOff || !isProduction);
}
