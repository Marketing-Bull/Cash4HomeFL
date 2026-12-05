import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Placeholder } from '@/components/Placeholder';
import { BenefitChecklist } from '@/components/BenefitChecklist';
import { OWNER_FACTS_READY, owner } from '@/lib/owner';
import { BUSINESS_EMAIL, BUSINESS_PHONE, ORG_ID, ORG_REF } from '@/lib/schema';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site-url';
import { visibleTeam } from '@/lib/team';

const PATH = '/about';
const TITLE = 'About Cash4HomeFL: who buys your house and how to check us';
const DESCRIPTION =
  'Cash4HomeFL is a private cash home buyer in Palm Beach, Broward and Martin counties, owned by Alex Babenchuk. Who we are and how to check us out.';
const PERSON_ID = `${SITE_URL}${PATH}#owner`;
const FIRST_NAME = owner.name.split(' ')[0];

const baseMetadata = buildPageMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, absoluteTitle: true });

// Kept out of Google until the owner's own facts replace every placeholder (lib/owner.ts).
export const metadata: Metadata = OWNER_FACTS_READY
  ? baseMetadata
  : { ...baseMetadata, robots: { index: false, follow: true } };

function AboutSchema() {
  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: owner.name,
    jobTitle: owner.role,
    worksFor: { '@id': ORG_ID },
  };
  if (owner.photo) person.image = `${SITE_URL}${owner.photo}`;

  const org: Record<string, unknown> = {
    ...ORG_REF,
    founder: { '@id': PERSON_ID },
    telephone: BUSINESS_PHONE,
    email: BUSINESS_EMAIL,
  };
  if (owner.legalEntity) org.legalName = owner.legalEntity;
  const sameAs = [owner.sunbizUrl, owner.googleProfileUrl].filter(Boolean);
  if (sameAs.length) org.sameAs = sameAs;

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${SITE_URL}${PATH}#webpage`,
        url: `${SITE_URL}${PATH}`,
        name: TITLE,
        description: DESCRIPTION,
        mainEntity: { '@id': ORG_ID },
      },
      org,
      person,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}${PATH}` },
        ],
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />;
}

export default function AboutPage() {
  const teamMembers = visibleTeam();
  return (
    <main className="page-shell trust-page">
      <AboutSchema />

      <section className="trust-hero">
        <div className="container">
          <p className="eyebrow">About Cash4HomeFL</p>
          <h1>The person buying your house is {owner.name}</h1>
          <p className="lead">
            Cash4HomeFL buys houses for cash in Palm Beach, Broward and Martin counties. It&rsquo;s a small local
            buyer, owned and run by {FIRST_NAME}. Here&rsquo;s who we are, how to check us out before you call, and
            what we will and won&rsquo;t do.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container owner-split">
          <div className="owner-photo">
            {owner.photo ? (
              <Image
                src={owner.photo}
                alt={`${owner.name}, owner of Cash4HomeFL`}
                width={owner.photoSize.width}
                height={owner.photoSize.height}
                sizes="300px"
                style={{ width: '100%', maxWidth: owner.photoSize.width, height: 'auto' }}
                priority
              />
            ) : (
              <Placeholder block need="a real photo of you. A phone photo is fine, no stock image." />
            )}
          </div>
          <article className="local-section">
            <h2 className="section-title">Who I am</h2>
            {owner.bio ? (
              owner.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <p>
                <Placeholder need="3 to 5 lines in your words: how long you've been in real estate, why you buy houses, where you live." />
              </p>
            )}
          </article>
        </div>
      </section>

      {teamMembers.length ? (
        <section className="section" aria-labelledby="team-heading">
          <div className="container">
            <h2 className="section-title" id="team-heading">
              Who reviews every purchase
            </h2>
            {teamMembers.map((member) => {
              const firstName = member.name.split(' ')[0];
              return (
                <div className="owner-split team-member" id={member.slug} key={member.slug}>
                  <div className="owner-photo">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={`${member.name}, Cash4HomeFL`}
                        width={member.photoSize.width}
                        height={member.photoSize.height}
                        sizes="300px"
                        style={{ width: '100%', maxWidth: member.photoSize.width, height: 'auto' }}
                      />
                    ) : (
                      <Placeholder block need={`a photo ${member.name} supplied or approved. No stock image.`} />
                    )}
                  </div>
                  <article className="local-section">
                    <h3>{member.name}</h3>
                    <p className="eyebrow">{member.role}</p>
                    {member.bio.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {member.ownWords ? (
                      <blockquote className="team-quote">&ldquo;{member.ownWords}&rdquo;</blockquote>
                    ) : (
                      <p>
                        <Placeholder need={`one or two lines in ${firstName}'s own words (optional).`} />
                      </p>
                    )}
                    <ul className="fact-list">
                      {member.facts.map((fact) => (
                        <li key={fact.label}>
                          <strong>{fact.label}</strong>
                          <span>{fact.value}</span>
                        </li>
                      ))}
                    </ul>
                    {(() => {
                      const ready = member.projects.filter((project) => project.before && project.after);
                      if (ready.length === 0 && member.signedOff) return null;
                      return (
                        <div className="team-projects">
                          <h4>Before and after: a few of {firstName}&rsquo;s own renovations</h4>
                          {ready.length ? (
                            <div className="before-after-grid">
                              {ready.map((project, index) => (
                                <figure className="before-after" key={`${project.after}-${index}`}>
                                  <div className="before-after__pair">
                                    <Image src={project.before!} alt={`${project.caption}, before`} width={800} height={600} sizes="(max-width: 800px) 50vw, 240px" />
                                    <Image src={project.after!} alt={`${project.caption}, after`} width={800} height={600} sizes="(max-width: 800px) 50vw, 240px" />
                                  </div>
                                  <figcaption>{project.caption}</figcaption>
                                </figure>
                              ))}
                            </div>
                          ) : (
                            <Placeholder block need={`3 or 4 before-and-after photo pairs of ${firstName}'s own flips, sent by ${firstName}. No prices or addresses.`} />
                          )}
                        </div>
                      );
                    })()}
                    <p>
                      {firstName} works on Cash4HomeFL&rsquo;s side of the deal, not as your agent. You&rsquo;re
                      welcome to have your own agent or attorney review any offer.
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="section section--alt">
        <div className="container local-sections">
          <article className="local-section">
            <h2 className="section-title">What Cash4HomeFL is</h2>
            <p>
              We&rsquo;re a private buyer. We make an offer to buy your house ourselves, and if you take it, we close
              on the date you pick. We don&rsquo;t list houses and we don&rsquo;t represent sellers, so we
              aren&rsquo;t your agent. You&rsquo;re free to have your own agent or attorney look over our offer.
            </p>
            {owner.legalEntity ? (
              <p>
                Cash4HomeFL is owned by {owner.legalEntity}, a Florida company. You can look it up on the
                state&rsquo;s{' '}
                {owner.sunbizUrl ? (
                  <a href={owner.sunbizUrl} rel="noopener" target="_blank">
                    Sunbiz business registry
                  </a>
                ) : (
                  'Sunbiz business registry'
                )}
                .
              </p>
            ) : null}
          </article>

          <article className="local-section">
            <h2 className="section-title">How to check us before you call</h2>
            <ul className="fact-list">
              <li>
                <strong>Phone</strong>
                <span>
                  <a href={`tel:${BUSINESS_PHONE}`}>(561) 220-9399</a>, call or text
                </span>
              </li>
              <li>
                <strong>Email</strong>
                <span>
                  <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
                </span>
              </li>
              <li>
                <strong>Where we buy</strong>
                <span>
                  <Link href="/palm-beach-county">Palm Beach</Link>, <Link href="/broward-county">Broward</Link> and{' '}
                  <Link href="/martin-county">Martin</Link> counties
                </span>
              </li>
              <li>
                <strong>Office</strong>
                <span>We don&rsquo;t have a storefront office, so there&rsquo;s no street address on this site.</span>
              </li>
              {owner.sunbizUrl ? (
                <li>
                  <strong>State registration</strong>
                  <span>
                    <a href={owner.sunbizUrl} rel="noopener" target="_blank">
                      {owner.legalEntity} on Sunbiz
                    </a>
                  </span>
                </li>
              ) : null}
              {owner.closingAgent ? (
                <li>
                  <strong>Closings</strong>
                  <span>Handled by {owner.closingAgent}</span>
                </li>
              ) : null}
              {owner.googleProfileUrl ? (
                <li>
                  <strong>Google</strong>
                  <span>
                    <a href={owner.googleProfileUrl} rel="noopener" target="_blank">
                      Our Google Business Profile
                    </a>
                  </span>
                </li>
              ) : null}
            </ul>
          </article>

          <article className="local-section">
            <h2 className="section-title">What we will and won&rsquo;t do</h2>
            <ul>
              <li>An offer is free. You can say no and owe nothing.</li>
              <li>
                No agent commission, and we pay your closing costs. A mortgage or lien on the house still gets paid
                off from the sale.
              </li>
              <li>You pick the closing date. Most close in about 7 to 30 days, depending on title.</li>
              <li>
                We show you how we got to our number. Every line is on{' '}
                <Link href="/how-we-price">how we price an offer</Link>.
              </li>
              <li>
                {owner.afterSigningTerms ?? (
                  <Placeholder need="what your purchase contract lets a seller do after signing (inspection period, cancelling)." />
                )}
              </li>
            </ul>
            <p>
              A cash offer is below full retail price. If your house is move-in ready and you can wait a few months,
              listing with an agent may get you more, and we&rsquo;d rather say that up front.
            </p>
          </article>
        </div>
      </section>

      <section className="section--cta">
        <div className="container cta-grid">
          <div>
            <p className="eyebrow">Next step</p>
            <h2>Send the address, get a number</h2>
            <p className="lead lead--compact">
              Tell us about the house. You&rsquo;ll get a cash offer with the math behind it, and no obligation to
              take it.
            </p>
            <BenefitChecklist tone="dark" />
          </div>
          <div className="cta-actions">
            <Link className="button button--lg" href="/contact">
              Get my cash offer
            </Link>
            <a className="button button--ghost" href={`tel:${BUSINESS_PHONE}`}>
              Call (561) 220-9399
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
