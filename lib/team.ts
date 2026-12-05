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
   * addresses or prices. Each image is one side-by-side before/after composite in /public.
   * Photos must be the person's own, not MLS or listing photos.
   */
  projects: { caption: string; image: string; width: number; height: number }[];
  /** True only after the person says the site may use these photos. Gates the live site. */
  photosApproved: boolean;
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
    // Headshot from the New Path Title team page, via Alex's Notion (Dec 5, 2026).
    photo: '/images/team/taujhae/headshot.jpg',
    photoSize: { width: 400, height: 400 },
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
    // From Taujhae's own Instagram before/after posts, full-size files via Alex's Notion
    // (Dec 5, 2026). Sources in project files cash4homefl/taujhae-before-after/SOURCES.md.
    // Skipped: exteriors (house numbers), virtually staged rooms, edited-looking skies.
    projects: [
      { caption: 'Kitchen and living area', image: '/images/team/taujhae/01-kitchen-living.jpg', width: 1200, height: 900 },
      { caption: 'Bedroom', image: '/images/team/taujhae/02-bedroom.jpg', width: 1200, height: 900 },
      { caption: 'Bathroom', image: '/images/team/taujhae/03-bathroom.jpg', width: 1200, height: 900 },
      { caption: 'Kitchen', image: '/images/team/taujhae/04-kitchen.jpg', width: 1200, height: 373 },
      { caption: 'Laundry room', image: '/images/team/taujhae/05-laundry.jpg', width: 1200, height: 373 },
      { caption: 'Bathroom', image: '/images/team/taujhae/06-bathroom.jpg', width: 1200, height: 781 },
    ],
    photosApproved: false,
    ownWords: null,
    signedOff: false,
  },
];

/** Preview builds show unapproved members so Alex can review them; production never does. */
export function visibleTeam(): TeamMember[] {
  return team.filter((member) => member.signedOff || !isProduction());
}

/** Photos show on previews; on the live site only once the person approves them. */
export function showProjects(member: TeamMember): boolean {
  return member.projects.length > 0 && (member.photosApproved || !isProduction());
}

function isProduction(): boolean {
  return process.env.VERCEL_ENV === 'production';
}
