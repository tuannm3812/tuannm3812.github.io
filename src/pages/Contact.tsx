import React, { useState } from 'react';
import { ReplyDrawing } from '../components/artwork/drawings';
import { resumeData } from '../data/resume';
import { db, collection, serverTimestamp } from '../lib/firebase';
import FeatureErrorPanel from '../components/FeatureErrorPanel';
import { toDisplayMessage } from '../lib/reliability/messages';
import { safeCreateDocument } from '../lib/reliability/firebaseOps';
import { ReliabilityError } from '../lib/reliability/types';
import { SettledWrite } from '../lib/reliability/pendingWrite';

/** The ways to reach Mike. The phone number stays off the public site, like the resume PDF. */
const CHANNELS: { label: string; value: string; href?: string }[] = [
  { label: 'Email', value: resumeData.email, href: `mailto:${resumeData.email}` },
  { label: 'LinkedIn', value: 'in/tuan-m-nguyen', href: resumeData.linkedin },
  { label: 'GitHub', value: 'tuannm3812', href: resumeData.github },
  { label: 'Kaggle', value: 'tuannm3812', href: resumeData.kaggle },
  { label: 'Based in', value: resumeData.location },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'queued' | 'success' | 'error'>(
    'idle',
  );
  const [submitError, setSubmitError] = useState<ReliabilityError | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name) newErrors.name = 'Name is required';
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!message) newErrors.message = 'Message is required';
    if (message.length > 5000) newErrors.message = 'Message must be under 5,000 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setSubmitError(null);

    const outcome = await safeCreateDocument(
      collection(db, 'contacts'),
      {
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
        createdAt: serverTimestamp(),
      },
      'contacts',
    );

    // Offline: the original write is queued and still lands later. Wait for it
    // rather than offering a retry that would send the message twice.
    if (outcome.status === 'queued') {
      setStatus('queued');
      finishSubmit(await outcome.settled);
    } else {
      finishSubmit(outcome);
    }
  };

  const finishSubmit = (result: SettledWrite) => {
    if (result.status === 'failed') {
      setStatus('error');
      setSubmitError(result.error);
      return;
    }
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
  };

  const busy = status === 'submitting' || status === 'queued';

  const inputProps = (field: keyof typeof formData) => ({
    id: field,
    value: formData[field],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFormData({ ...formData, [field]: e.target.value }),
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
    className: `field-input ${errors[field] ? 'border-red-700' : ''}`,
  });

  const displayError = status === 'error' && submitError ? toDisplayMessage(submitError) : null;

  return (
    <>
      <header className="hero">
        <div className="hero-text">
          <h1>
            Let's <span className="hand">talk.</span>
          </h1>
          <p className="lead">
            Have a project, a role or a messy data question? Send a note and I'll get back to you.
          </p>
        </div>
        <ReplyDrawing />
      </header>

      <section className="band band-pale" aria-label="Send a note, or use another way to reach me">
        <div className="grid gap-x-[clamp(28px,5vw,80px)] gap-y-12 min-[901px]:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="rounded-[20px] bg-white p-6 sm:p-8">
            {status === 'success' ? (
              <div role="status" className="py-10">
                <h2>Message received</h2>
                <p className="lead mt-4">Thanks for reaching out. I'll get back to you soon.</p>
                <button type="button" onClick={() => setStatus('idle')} className="btn mt-6">
                  Send another
                </button>
              </div>
            ) : status === 'error' && displayError ? (
              <FeatureErrorPanel
                title={displayError.title}
                detail={displayError.detail}
                cta={displayError.cta}
                onRetry={() => {
                  setStatus('idle');
                  setSubmitError(null);
                }}
              />
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <p className="kicker">Send a note</p>
                {/* Locked while a message is in flight, so edits can't be lost when it lands. */}
                <fieldset disabled={busy} className="min-w-0 space-y-5">
                  <Field id="name" label="Full name" error={errors.name}>
                    <input
                      {...inputProps('name')}
                      type="text"
                      autoComplete="name"
                      maxLength={120}
                      placeholder="Your name"
                    />
                  </Field>
                  <Field id="email" label="Email address" error={errors.email}>
                    <input
                      {...inputProps('email')}
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                    />
                  </Field>
                  <Field id="message" label="Your message" error={errors.message}>
                    <textarea
                      {...inputProps('message')}
                      rows={5}
                      maxLength={5000}
                      placeholder="Tell me about the project, role or question"
                    />
                  </Field>

                  {status === 'queued' ? (
                    <p role="status" className="rounded-xl bg-sky-light px-4 py-3">
                      You're offline. Your message is saved and will send automatically when you
                      reconnect. Keep this tab open.
                    </p>
                  ) : null}

                  <button className="btn w-full">
                    {status === 'submitting'
                      ? 'Sending...'
                      : status === 'queued'
                        ? 'Waiting for connection...'
                        : 'Send message'}
                  </button>
                </fieldset>
              </form>
            )}
          </div>

          <div>
            <p className="kicker">Or reach me directly</p>
            <dl className="facts">
              {CHANNELS.map(({ label, value, href }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="text-[20px] font-semibold break-words">
                    {href ? (
                      <a
                        href={href}
                        {...(href.startsWith('mailto:')
                          ? {}
                          : { target: '_blank', rel: 'noreferrer' })}
                        className="underline decoration-grey underline-offset-4 hover:text-brand"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[15px] font-semibold text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
