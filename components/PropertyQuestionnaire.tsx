'use client';

import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import {
  MAX_PHOTOS,
  MAX_UPLOAD_BYTES,
  NOTES_MAX,
  TEXT_MAX,
  questionnaireSteps,
  type Question,
} from '@/lib/questionnaire';
import styles from './PropertyQuestionnaire.module.css';

const FLAG_COOKIE = 'c4h_q';
const PHOTO_STEP = questionnaireSteps.length; // the last step, after the question steps
// The progress bar opens with the contact step already done, so sellers start part-way in.
const SEGMENTS = ['Contact', ...questionnaireSteps.map((s) => s.title), 'Photos'];
// Leave room in the request for the answers and multipart overhead.
const PHOTO_BUDGET = MAX_UPLOAD_BYTES - 150_000;

type Answers = Record<string, string | string[]>;
type Photo = { id: string; blob: Blob; url: string; name: string };
type Status = 'open' | 'sending' | 'error';
export type QuestionnaireResult = { kind: 'done' | 'skipped'; answered: boolean; photos: number };

function clearFlag() {
  document.cookie = `${FLAG_COOKIE}=; path=/; max-age=0`;
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('decode'));
    };
    img.src = url;
  });
}

/** Shrinks a phone photo to a size that uploads fast and fits in one request. */
async function shrink(file: File, maxEdge: number, quality: number): Promise<Blob | null> {
  try {
    const img = await loadImage(file);
    const scale = Math.min(1, maxEdge / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/jpeg', quality));
  } catch {
    return null;
  }
}

export function PropertyQuestionnaire({ onFinish }: { onFinish: (result: QuestionnaireResult) => void }) {
  const [status, setStatus] = useState<Status>('open');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [notes, setNotes] = useState('');
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoNote, setPhotoNote] = useState('');
  const [processing, setProcessing] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const photosRef = useRef<Photo[]>([]);
  photosRef.current = photos;

  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  const answeredCount =
    Object.values(answers).filter((v) => (Array.isArray(v) ? v.length : String(v).trim())).length +
    (notes.trim() ? 1 : 0) +
    photos.length;

  function scrollToTop() {
    rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function finish(kind: 'done' | 'skipped') {
    clearFlag();
    onFinish({ kind, answered: answeredCount > 0, photos: photos.length });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function pick(q: Question, option: string) {
    setAnswers((prev) => {
      if (q.type === 'single') {
        const next = { ...prev };
        if (next[q.id] === option) delete next[q.id];
        else next[q.id] = option;
        return next;
      }
      const current = Array.isArray(prev[q.id]) ? (prev[q.id] as string[]) : [];
      let picked: string[];
      if (current.includes(option)) picked = current.filter((o) => o !== option);
      else if (option === q.exclusive) picked = [option];
      else picked = [...current.filter((o) => o !== q.exclusive), option];
      return { ...prev, [q.id]: picked };
    });
  }

  async function addPhotos(files: FileList | null) {
    if (!files?.length) return;
    setProcessing(true);
    setPhotoNote('');
    const added: Photo[] = [];
    let used = photos.reduce((sum, p) => sum + p.blob.size, 0);
    let skipped = 0;
    for (const file of Array.from(files)) {
      if (photos.length + added.length >= MAX_PHOTOS) {
        skipped += 1;
        continue;
      }
      let blob = await shrink(file, 1600, 0.75);
      if (blob && used + blob.size > PHOTO_BUDGET) blob = await shrink(file, 1100, 0.6);
      // A format this browser can't open (e.g. HEIC on some desktops): send it as is if small.
      if (!blob && file.size <= 1_500_000) blob = file;
      if (!blob || used + blob.size > PHOTO_BUDGET) {
        skipped += 1;
        continue;
      }
      used += blob.size;
      added.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        blob,
        url: URL.createObjectURL(blob),
        name: file.name,
      });
    }
    setPhotos((prev) => [...prev, ...added]);
    if (skipped) {
      setPhotoNote(
        `${skipped === 1 ? 'One photo' : `${skipped} photos`} couldn't be added here. You can text more photos to (561) 220-9399.`,
      );
    }
    setProcessing(false);
    if (fileRef.current) fileRef.current.value = '';
  }

  function removePhoto(id: string) {
    setPhotos((prev) => {
      const gone = prev.find((p) => p.id === id);
      if (gone) URL.revokeObjectURL(gone.url);
      return prev.filter((p) => p.id !== id);
    });
    setPhotoNote('');
  }

  async function send(stoppedAt: string) {
    setStatus('sending');
    const body = new FormData();
    body.append('answers', JSON.stringify(answers));
    body.append('notes', notes);
    if (stoppedAt) body.append('skippedAt', stoppedAt);
    photos.forEach((p, i) => body.append('photos', p.blob, `photo-${i + 1}.jpg`));
    try {
      const res = await fetch('/api/questionnaire', { method: 'POST', body });
      if (res.status === 401) {
        // The lead cookie expired; the lead itself is already in, so just thank them.
        finish(stoppedAt ? 'skipped' : 'done');
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      track(stoppedAt ? 'Questionnaire Partial' : 'Questionnaire Complete', { photos: photos.length });
      finish(stoppedAt ? 'skipped' : 'done');
    } catch {
      setStatus('error');
      scrollToTop();
    }
  }

  function skip() {
    const where = step < PHOTO_STEP ? questionnaireSteps[step].title : 'Photos';
    if (answeredCount > 0) {
      void send(where);
      return;
    }
    track('Questionnaire Skip', { step: where });
    finish('skipped');
  }

  function next() {
    setStep((s) => Math.min(s + 1, PHOTO_STEP));
    scrollToTop();
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
    scrollToTop();
  }

  const isPhotoStep = step === PHOTO_STEP;
  const stepTitle = isPhotoStep ? 'Photos' : questionnaireSteps[step].title;
  const nextTitle = step + 1 === PHOTO_STEP ? 'Photos' : questionnaireSteps[step + 1]?.title;
  // Short nudges that grow as the seller gets closer to the end.
  const nudge = [
    'Your contact info is done. This step is about 5 taps.',
    'Nice. Condition is what moves your offer the most.',
    'Almost there. A few last taps.',
    'Last step. Photos help us price it most accurately.',
  ][Math.min(step, 3)];

  return (
    <section ref={rootRef} className={styles.wrap} aria-labelledby="pq-title">
      <div className={styles.card}>
        <div className={styles.head}>
          <p className={styles.received}>
            <span aria-hidden="true">&#10003;</span> Request received
          </p>
          <h1 id="pq-title" className={styles.title}>
            Want your offer faster? Tell us about the home.
          </h1>
          <p className={styles.intro}>
            A few quick taps now let us price the home before we call, so the call is about your offer,
            not a list of questions.
          </p>
          <p className={styles.meta}>Optional &middot; about 2 minutes &middot; mostly taps</p>
        </div>

        <div className={styles.progressRow}>
          <span>
            Step {step + 2} of {SEGMENTS.length}: <strong>{stepTitle}</strong>
          </span>
        </div>
        <ol className={styles.segments} aria-hidden="true">
          {SEGMENTS.map((label, i) => (
            <li
              key={label}
              className={i === 0 ? styles.segDone : i <= step ? styles.segPast : i === step + 1 ? styles.segNow : ''}
            />
          ))}
        </ol>
        <p className={styles.nudge}>{nudge}</p>

        {!isPhotoStep &&
          questionnaireSteps[step].questions.map((q) => (
            <fieldset key={q.id} className={styles.question}>
              <legend className={styles.label}>{q.label}</legend>
              {q.type === 'text' ? (
                <input
                  className={styles.text}
                  type="text"
                  inputMode="text"
                  maxLength={TEXT_MAX}
                  placeholder={q.placeholder}
                  value={typeof answers[q.id] === 'string' ? (answers[q.id] as string) : ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                />
              ) : (
                <div className={styles.chips}>
                  {q.options?.map((option) => {
                    const value = answers[q.id];
                    const selected = Array.isArray(value) ? value.includes(option) : value === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        className={styles.chip}
                        aria-pressed={selected}
                        onClick={() => pick(q, option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              )}
            </fieldset>
          ))}

        {isPhotoStep && (
          <>
            <fieldset className={styles.question}>
              <legend className={styles.label}>Add photos (optional, up to {MAX_PHOTOS})</legend>
              <p className={styles.hint}>
                Outside, kitchen, bathrooms, and anything that needs work are the most helpful.
              </p>
              <label className={styles.upload}>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => void addPhotos(e.target.files)}
                  disabled={processing || photos.length >= MAX_PHOTOS || status === 'sending'}
                />
                <span>{processing ? 'Adding photos…' : photos.length ? 'Add more photos' : 'Choose photos'}</span>
              </label>
              {photoNote && <p className={styles.warn}>{photoNote}</p>}
              {photos.length > 0 && (
                <ul className={styles.thumbs}>
                  {photos.map((p, i) => (
                    <li key={p.id}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.url} alt={`Photo ${i + 1}`} />
                      <button type="button" onClick={() => removePhoto(p.id)} aria-label={`Remove photo ${i + 1}`}>
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </fieldset>
            <fieldset className={styles.question}>
              <legend className={styles.label}>Anything else we should know? (optional)</legend>
              <textarea
                className={styles.text}
                rows={3}
                maxLength={NOTES_MAX}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Recent repairs, what needs work, the best way to reach you…"
              />
            </fieldset>
          </>
        )}

        {status === 'error' && (
          <p className={styles.warn} role="alert">
            That didn&rsquo;t go through. Your request is still in. Try again, or text photos to (561) 220-9399.
          </p>
        )}

        <div className={styles.actions}>
          {step > 0 && (
            <button type="button" className={styles.back} onClick={back} disabled={status === 'sending'}>
              &larr; Back
            </button>
          )}
          {isPhotoStep ? (
            <button
              type="button"
              className="button"
              onClick={() => (answeredCount > 0 ? void send('') : skip())}
              disabled={status === 'sending' || processing}
            >
              {status === 'sending' ? 'Sending…' : 'Send my answers'}
            </button>
          ) : (
            <button type="button" className="button" onClick={next}>
              Next: {nextTitle} &rarr;
            </button>
          )}
        </div>
        {!(isPhotoStep && answeredCount > 0) && (
          <p className={styles.skipRow}>
            <button type="button" className={styles.skip} onClick={skip} disabled={status === 'sending'}>
              {answeredCount > 0 ? 'Stop here and send what I have' : "Skip, I'll answer on the call"}
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
