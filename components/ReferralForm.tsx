'use client';

import { useState } from 'react';
import { Modal } from './Modal';

interface ReferralFormProps {
  userId: string;
  contestId: string;
  onSuccess?: (message: string, squareId?: string) => void;
  disabled?: boolean;
}

export function ReferralForm({ userId, contestId, onSuccess, disabled = false }: ReferralFormProps) {
  const [open, setOpen] = useState(false);
  const [company, setCompany] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [services, setServices] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatusMessage(null);

    try {
      const response = await fetch('/api/referrals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, contestId, company, contactName, contactEmail, services }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || 'Could not submit referral');
      }

      const successMessage = `Referral submitted! You won ${result.square.prizeLabel}.`;
      setStatusMessage(successMessage);
      setCompany('');
      setContactName('');
      setContactEmail('');
      setServices('');
      setOpen(false);
      onSuccess?.(successMessage, result.square?.id);
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className="inline-flex items-center justify-center rounded-3xl bg-gold px-5 py-3 font-semibold text-slate-950 transition hover:brightness-105"
        onClick={() => {
          setStatusMessage(null);
          setOpen(true);
        }}
      >
        + Submit a referral
      </button>
      <Modal title="Submit a referral" open={open} onClose={() => setOpen(false)}>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-text">Company</label>
            <input
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              required
              className="mt-2 w-full rounded-3xl border border-line bg-bg-2 px-4 py-3 text-sm text-text outline-none focus:border-blue"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-text">
              Contact name
              <input
                value={contactName}
                onChange={(event) => setContactName(event.target.value)}
                required
                className="mt-2 w-full rounded-3xl border border-line bg-bg-2 px-4 py-3 text-sm text-text outline-none focus:border-blue"
              />
            </label>
            <label className="block text-sm font-semibold text-text">
              Contact email
              <input
                type="email"
                value={contactEmail}
                onChange={(event) => setContactEmail(event.target.value)}
                required
                className="mt-2 w-full rounded-3xl border border-line bg-bg-2 px-4 py-3 text-sm text-text outline-none focus:border-blue"
              />
            </label>
          </div>
          <div>
            <label className="block text-sm font-semibold text-text">Services</label>
            <input
              value={services}
              onChange={(event) => setServices(event.target.value)}
              placeholder="eg. payroll, recruiting"
              required
              className="mt-2 w-full rounded-3xl border border-line bg-bg-2 px-4 py-3 text-sm text-text outline-none focus:border-blue"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <button
              type="submit"
              disabled={loading || disabled}
              className="inline-flex items-center justify-center rounded-3xl bg-gold px-5 py-3 font-semibold text-slate-950 transition hover:brightness-105 disabled:opacity-50"
            >
              {loading ? 'Submitting…' : disabled ? 'Please wait…' : 'Submit referral'}
            </button>
            <button
              type="button"
              className="rounded-3xl border border-line bg-bg px-5 py-3 text-sm text-text transition hover:bg-bg-2"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
          </div>
          {statusMessage ? <p className="mt-2 text-sm text-gold">{statusMessage}</p> : null}
        </form>
      </Modal>
    </>
  );
}
