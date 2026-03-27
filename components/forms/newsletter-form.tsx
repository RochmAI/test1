'use client';

import React, { useState } from 'react';
import { useForm as useHookForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const newsletterSchema = z.object({
  email: z.string().email(),
});

type NewsletterData = z.infer<typeof newsletterSchema>;

export function NewsletterForm() {
  const t = useTranslations('Newsletter');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useHookForm<NewsletterData>({
    resolver: zodResolver(
      z.object({
        email: z.string().email(t('invalidEmail')),
      })
    ) as any,
  });

  const onSubmit = async (data: NewsletterData) => {
    setStatus('loading');

    try {
      // Simulate Resend Contacts API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus('success');
      reset();

      // Reset success message after 3 seconds
      setTimeout(() => {
        setStatus('idle');
      }, 3000);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            type="email"
            placeholder={t('placeholder')}
            error={!!errors.email}
            disabled={status === 'loading'}
            className="w-full"
            {...register('email')}
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          loading={status === 'loading'}
          disabled={status === 'loading' || status === 'success'}
        >
          {status === 'success' ? t('success') : t('button')}
        </Button>
      </div>
      
      {errors.email && (
        <p className="mt-2 text-sm text-error">{errors.email.message}</p>
      )}
      
      {status === 'error' && (
        <p className="mt-2 text-sm text-error">{t('error')}</p>
      )}
      
      {status === 'success' && (
        <p className="mt-2 text-sm text-success">{t('thanks')}</p>
      )}
    </form>
  );
}
