'use client';

import { useState, type ReactNode } from 'react';
import { PropertyQuestionnaire, type QuestionnaireResult } from '@/components/PropertyQuestionnaire';
import styles from './PropertyQuestionnaire.module.css';

type Props = {
  /** True right after a real cash offer submission (the server read the flag cookie). */
  showQuestionnaire: boolean;
  /** The warm thank-you hero, shown once the questionnaire is done or skipped. */
  hero: ReactNode;
};

export function ThankYouFlow({ showQuestionnaire, hero }: Props) {
  const [result, setResult] = useState<QuestionnaireResult | null>(null);

  if (showQuestionnaire && !result) {
    return <PropertyQuestionnaire onFinish={setResult} />;
  }

  return (
    <>
      {hero}
      {result && (
        <section className={styles.wrap} aria-live="polite">
          <div className={`${styles.card} ${styles.finish}`}>
            <h2 className={styles.finishTitle}>
              {result.kind === 'done' ? 'Thanks, that really helps' : 'No problem'}
            </h2>
            <p className={styles.finishBody}>
              {result.kind === 'done'
                ? `We've added your answers${result.photos ? ' and photos' : ''} to your request, so we can come back with a sharper offer, faster.`
                : result.answered
                  ? "We've saved what you shared. We'll cover anything else when we call."
                  : "We'll cover what we need when we call."}
            </p>
          </div>
        </section>
      )}
    </>
  );
}
