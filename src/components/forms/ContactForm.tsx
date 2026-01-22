'use client';

import { useState, FormEvent } from 'react';
import { trackContactFormSubmit } from '@/lib/analytics';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  submit?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus('idle');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      // TODO: Replace with actual API endpoint
      // For now, simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In production, you would do:
      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });
      // if (!response.ok) throw new Error('Submission failed');

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      
      // Track form submission
      trackContactFormSubmit();
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      setSubmitStatus('error');
      setErrors({ submit: 'Failed to send message. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <form 
      className="space-y-6" 
      onSubmit={handleSubmit}
      aria-label="Contact form"
      noValidate
    >
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-white mb-2">
          Name <span className="text-red-400" aria-label="required">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`w-full px-4 py-3 border ${
            errors.name 
              ? 'border-red-400 focus:ring-red-400' 
              : 'border-white/30 focus:ring-brand-gold'
          } bg-white/15 backdrop-blur-sm text-white placeholder-slate-300 rounded-lg focus:ring-2 focus:border-transparent transition-colors`}
          placeholder="Your Name"
          disabled={isSubmitting}
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-400" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-white mb-2">
          Email <span className="text-red-400" aria-label="required">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`w-full px-4 py-3 border ${
            errors.email 
              ? 'border-red-400 focus:ring-red-400' 
              : 'border-white/30 focus:ring-brand-gold'
          } bg-white/15 backdrop-blur-sm text-white placeholder-slate-300 rounded-lg focus:ring-2 focus:border-transparent transition-colors`}
          placeholder="your@email.com"
          disabled={isSubmitting}
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-red-400" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-white mb-2">
          Message <span className="text-red-400" aria-label="required">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          required
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`w-full px-4 py-3 border ${
            errors.message 
              ? 'border-red-400 focus:ring-red-400' 
              : 'border-white/30 focus:ring-brand-gold'
          } bg-white/15 backdrop-blur-sm text-white placeholder-slate-300 rounded-lg focus:ring-2 focus:border-transparent transition-colors resize-none`}
          placeholder="Your message..."
          disabled={isSubmitting}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-red-400" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {errors.submit && (
        <div className="p-3 bg-red-500/20 border border-red-400 rounded-lg" role="alert">
          <p className="text-sm text-red-400">{errors.submit}</p>
        </div>
      )}

      {submitStatus === 'success' && (
        <div className="p-3 bg-green-500/20 border border-green-400 rounded-lg" role="alert">
          <p className="text-sm text-green-400">
            Thank you! Your message has been sent successfully. We'll get back to you soon.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-brand-blue text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-900 hover:scale-105 transition-all duration-300 shadow-lg focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        aria-label="Submit contact form"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center">
            <svg
              className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Sending...
          </span>
        ) : (
          'Send Message'
        )}
      </button>
    </form>
  );
}
