'use client';

import React, { useState } from 'react';
import { validateContactForm } from '@/lib/validation';
import { submitContactForm } from '@/lib/api';
import { Button } from '@/components/ui';

// ── Types ─────────────────────────────────────────────────────────────────────

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: FormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

// ── Component ─────────────────────────────────────────────────────────────────

/**
 * Contact form with client-side validation, loading state, and
 * success / error feedback.
 *
 * Flow:
 *   1. Validate with validateContactForm() — show inline field errors if invalid
 *   2. POST via submitContactForm() with loading indicator
 *   3a. Success → show success alert, reset form
 *   3b. Error  → show error alert, preserve form data
 *
 * Requirements: 14.1, 14.2, 14.3, 14.6, 14.7, 14.8
 */
export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // ── Handlers ────────────────────────────────────────────────────────────────

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-level error on change
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Step 1 — client-side validation
    const validation = validateContactForm(formData);
    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      return;
    }

    // Step 2 — submit
    setFieldErrors({});
    setErrorMessage(null);
    setStatus('loading');

    const result = await submitContactForm(formData);

    if (result.success) {
      // Step 3a — success
      setStatus('success');
      setFormData(EMPTY_FORM);
    } else {
      // Step 3b — error: preserve form data
      setStatus('error');
      setErrorMessage(result.error ?? 'Terjadi kesalahan. Silakan coba lagi.');
    }
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Formulir kontak">
      {/* ── Success alert ──────────────────────────────────────── */}
      {status === 'success' && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-800 dark:bg-green-950/40 dark:text-green-300"
        >
          Pesan berhasil dikirim! Kami akan menghubungi Anda segera.
        </div>
      )}

      {/* ── Error alert ────────────────────────────────────────── */}
      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-400"
        >
          {errorMessage}
        </div>
      )}

      <div className="space-y-5">
        {/* ── Name ───────────────────────────────────────────────── */}
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
          >
            Nama <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={formData.name}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'name-error' : undefined}
            placeholder="Nama lengkap Anda"
            className="input"
          />
          {fieldErrors.name && (
            <p id="name-error" role="alert" className="mt-1 text-sm text-red-500 dark:text-red-400">
              {fieldErrors.name}
            </p>
          )}
        </div>

        {/* ── Email ──────────────────────────────────────────────── */}
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
          >
            Email <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            placeholder="nama@email.com"
            className="input"
          />
          {fieldErrors.email && (
            <p id="email-error" role="alert" className="mt-1 text-sm text-red-500 dark:text-red-400">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* ── Subject ────────────────────────────────────────────── */}
        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
          >
            Subjek <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={formData.subject}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? 'subject-error' : undefined}
            placeholder="Subjek pesan Anda"
            className="input"
          />
          {fieldErrors.subject && (
            <p id="subject-error" role="alert" className="mt-1 text-sm text-red-500 dark:text-red-400">
              {fieldErrors.subject}
            </p>
          )}
        </div>

        {/* ── Message ────────────────────────────────────────────── */}
        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
          >
            Pesan <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? 'message-error' : undefined}
            placeholder="Tulis pesan Anda di sini... (minimal 10 karakter)"
            className="input resize-y"
          />
          {fieldErrors.message && (
            <p id="message-error" role="alert" className="mt-1 text-sm text-red-500 dark:text-red-400">
              {fieldErrors.message}
            </p>
          )}
        </div>

        {/* ── Submit ─────────────────────────────────────────────── */}
        <Button
          type="submit"
          isLoading={status === 'loading'}
          disabled={status === 'loading'}
          className="w-full sm:w-auto"
        >
          Kirim Pesan
        </Button>
      </div>
    </form>
  );
}
