'use client';

import { useState } from 'react';
import type { Messages } from '@/lib/i18n/messages';
import { Button, Text } from '@/components/ui';

export interface ContactFormProps {
  messages: Messages;
}

const INPUT_CLASS =
  'mt-2 block w-full rounded-subtle border border-border-subtle bg-surface px-4 py-3 font-sans text-body-sm text-ink-primary placeholder:text-ink-secondary/60 transition-colors focus:border-ink-primary focus:outline-none';

export function ContactForm({ messages }: ContactFormProps) {
  const form = messages.contact.form;
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [projectType, setProjectType] = useState('villa');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [areaSqm, setAreaSqm] = useState('');
  const [timeline, setTimeline] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [website, setWebsite] = useState(''); // Honeypot

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('submitting');
    setErrorMessage(null);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          location,
          projectType,
          description,
          budget,
          areaSqm,
          timeline,
          consentAccepted,
          website,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setStatus('error');
        setErrorMessage(payload.error || form.errorGeneric);
        return;
      }

      setStatus('success');
      setFullName('');
      setEmail('');
      setPhone('');
      setLocation('');
      setDescription('');
      setBudget('');
      setAreaSqm('');
      setTimeline('');
      setConsentAccepted(false);
    } catch {
      setStatus('error');
      setErrorMessage(form.errorGeneric);
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-subtle border border-border-subtle bg-surface p-8 md:p-10"
      >
        <h2 className="font-serif text-display-sm text-ink-primary">
          {form.successTitle}
        </h2>
        <Text size="md" tone="secondary" className="mt-3">
          {form.successBody}
        </Text>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Hidden honeypot field for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block font-sans text-body-sm text-ink-primary">
            {form.fullName} *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="email" className="block font-sans text-body-sm text-ink-primary">
            {form.email} *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block font-sans text-body-sm text-ink-primary">
            {form.phone}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="location" className="block font-sans text-body-sm text-ink-primary">
            {form.location} *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="projectType" className="block font-sans text-body-sm text-ink-primary">
            {form.projectType} *
          </label>
          <select
            id="projectType"
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className={INPUT_CLASS}
          >
            {Object.entries(form.projectTypes).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="areaSqm" className="block font-sans text-body-sm text-ink-primary">
            {form.area}
          </label>
          <input
            id="areaSqm"
            name="areaSqm"
            type="text"
            value={areaSqm}
            onChange={(e) => setAreaSqm(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="budget" className="block font-sans text-body-sm text-ink-primary">
            {form.budget}
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="timeline" className="block font-sans text-body-sm text-ink-primary">
            {form.timeline}
          </label>
          <input
            id="timeline"
            name="timeline"
            type="text"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block font-sans text-body-sm text-ink-primary">
          {form.description} *
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consentAccepted"
          name="consentAccepted"
          type="checkbox"
          required
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-1 h-4 w-4 rounded-subtle border-border-strong accent-ink-primary"
        />
        <label htmlFor="consentAccepted" className="font-sans text-body-sm text-ink-secondary">
          {form.consent} *
        </label>
      </div>

      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="rounded-subtle border border-red-300 bg-red-50 px-4 py-3 font-sans text-body-sm text-red-900"
        >
          {errorMessage}
        </div>
      )}

      <div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? form.submitting : form.submit}
        </Button>
      </div>
    </form>
  );
}
