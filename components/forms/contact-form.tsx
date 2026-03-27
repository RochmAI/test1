'use client';

import React, { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useForm as useHookForm } from 'react-hook-form';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const t = useTranslations('Contact');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useHookForm<ContactFormData>({
    resolver: zodResolver(
      z.object({
        name: z.string().min(2, t('formName')),
        email: z.string().email(t('formEmail')),
        message: z.string().min(10, t('formMessage')),
      })
    ) as any,
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate Formspree API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log('Form submitted:', data);
      
      setSubmitStatus('success');
      reset();
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="bg-success/10 border border-success/30 rounded-xl p-8 text-center">
        <h3 className="text-h3 font-sora text-white mb-2">{t('formSuccessTitle')}</h3>
        <p className="text-body text-text-secondary mb-6">
          {t('formSuccessText')}
        </p>
        <Button variant="secondary" onClick={() => setSubmitStatus('idle')}>
          {t('formAnother')}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-body-strong text-white mb-2">
          {t('formName')}
        </label>
        <Input
          id="name"
          placeholder="John Doe"
          error={!!errors.name}
          disabled={isSubmitting}
          {...register('name')}
        />
        {errors.name && (
          <p className="mt-2 text-sm text-error">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block text-body-strong text-white mb-2">
          {t('formEmail')}
        </label>
        <Input
          id="email"
          type="email"
          placeholder="john@example.com"
          error={!!errors.email}
          disabled={isSubmitting}
          {...register('email')}
        />
        {errors.email && (
          <p className="mt-2 text-sm text-error">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-body-strong text-white mb-2">
          {t('formMessage')}
        </label>
        <Textarea
          id="message"
          placeholder="..."
          error={!!errors.message}
          disabled={isSubmitting}
          {...register('message')}
        />
        {errors.message && (
          <p className="mt-2 text-sm text-error">{errors.message.message}</p>
        )}
      </div>

      {submitStatus === 'error' && (
        <p className="text-sm text-error">
          Error. Please try again later.
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        fullWidth
        loading={isSubmitting}
        disabled={isSubmitting}
      >
        {t('formButton')}
      </Button>
    </form>
  );
}
