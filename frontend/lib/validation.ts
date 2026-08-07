/**
 * Client-side form validation utilities for the TRPL Website frontend.
 *
 * Requirements: 14.2, 14.3
 */

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ── Validators ────────────────────────────────────────────────────────────────

/**
 * Validates ContactFormData.
 *
 * Rules:
 * - name:    required, non-empty after trim
 * - email:   required, must match valid email format
 * - subject: required, non-empty after trim
 * - message: required, minimum 10 characters after trim
 *
 * Returns a ValidationResult with `isValid` flag and a map of field → error
 * message for every field that fails validation.
 *
 * Requirements: 14.2, 14.3
 */
export function validateContactForm(data: ContactFormData): ValidationResult {
  const errors: Record<string, string> = {};

  // name — required, non-empty after trim
  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'Nama tidak boleh kosong.';
  }

  // email — required + valid format
  if (!data.email || data.email.trim().length === 0) {
    errors.email = 'Email tidak boleh kosong.';
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Format email tidak valid.';
  }

  // subject — required, non-empty after trim
  if (!data.subject || data.subject.trim().length === 0) {
    errors.subject = 'Subjek tidak boleh kosong.';
  }

  // message — required, min 10 chars after trim
  if (!data.message || data.message.trim().length === 0) {
    errors.message = 'Pesan tidak boleh kosong.';
  } else if (data.message.trim().length < 10) {
    errors.message = 'Pesan harus terdiri dari minimal 10 karakter.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
