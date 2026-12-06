import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useServices } from '@/lib/queries';
import { useLocalized } from '@/lib/i18nField';
import { useSubmitInquiry } from '@/lib/mutations';
import { useRecaptcha } from '@/lib/recaptcha';
import { cn } from '@/lib/cn';

const inputCls =
  'h-11 w-full rounded-input border border-ala-grey-200 bg-white px-3.5 text-[0.95rem] text-ala-ink placeholder:text-ala-grey-500/70 focus:border-ala-navy focus:outline-none focus:ring-1 focus:ring-ala-navy';

// Non-service choices offered alongside the service list. These are not DB
// service rows, so they are folded into the brief rather than sent as service_id.
const SPECIAL_ATA = '__ata_participation__';
const SPECIAL_SPONSOR = '__sponsorship__';

export function InquiryForm({
  variant = 'light',
  defaultServiceId,
}: {
  variant?: 'light' | 'onGrey';
  /** Preselect a service (e.g. from a service detail page). */
  defaultServiceId?: string;
}) {
  const { t } = useTranslation();
  const localized = useLocalized();
  const { data: services } = useServices();
  const mutation = useSubmitInquiry();
  const getRecaptchaToken = useRecaptcha();

  const schema = z.object({
    name: z.string().min(1, t('forms.required')),
    email: z.string().min(1, t('forms.required')).email(t('forms.invalidEmail')),
    organization: z.string().optional(),
    phone: z.string().optional(),
    service_sel: z.string().optional(),
    message: z.string().min(1, t('forms.required')),
    company: z.string().max(0).optional(),
  });
  type Values = z.infer<typeof schema>;

  const { register, handleSubmit, reset, formState } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { service_sel: defaultServiceId ?? '' },
  });
  const errors = formState.errors;

  const onSubmit = async (values: Values) => {
    const recaptcha_token = await getRecaptchaToken('inquiry');

    // Resolve the dropdown: a real service id, a special choice, or general.
    const sel = values.service_sel ?? '';
    const isUuid = /^[0-9a-f-]{36}$/i.test(sel);
    const service_id = isUuid ? sel : undefined;

    // Compose the brief so organization and non-service choices still reach the
    // inbox without needing extra DB columns.
    const lines: string[] = [];
    if (values.organization?.trim()) lines.push(`Organization: ${values.organization.trim()}`);
    if (sel === SPECIAL_ATA) lines.push(`Interest: ${t('forms.ataParticipation')}`);
    if (sel === SPECIAL_SPONSOR) lines.push(`Interest: ${t('forms.sponsorship')}`);
    const message = (lines.length ? lines.join('\n') + '\n\n' : '') + values.message;

    const payload = {
      name: values.name,
      email: values.email,
      phone: values.phone || undefined,
      service_id,
      message,
      company: values.company,
      recaptcha_token,
    };
    mutation.mutate(payload, { onSuccess: () => reset() });
  };

  if (mutation.isSuccess) {
    return (
      <div className="flex items-start gap-3 rounded-card bg-ala-grey-50 p-6 text-ala-navy">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ala-red/10 text-ala-red">
          <Check className="h-5 w-5" />
        </span>
        <p className="font-medium">{t('forms.successInquiry')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('company')} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('forms.name')} error={errors.name?.message}>
          <input className={inputCls} autoComplete="name" {...register('name')} aria-invalid={!!errors.name} />
        </Field>
        <Field label={t('forms.email')} error={errors.email?.message}>
          <input type="email" autoComplete="email" className={inputCls} {...register('email')} aria-invalid={!!errors.email} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('forms.organization')}>
          <input className={inputCls} autoComplete="organization" {...register('organization')} />
        </Field>
        <Field label={t('forms.phone')}>
          <input className={inputCls} autoComplete="tel" {...register('phone')} />
        </Field>
      </div>

      <Field label={t('forms.service')}>
        <select className={cn(inputCls, 'appearance-none')} {...register('service_sel')}>
          <option value="">{t('forms.generalInquiry')}</option>
          {(services ?? []).map((s) => (
            <option key={s.id} value={s.id}>
              {localized(s, 'title')}
            </option>
          ))}
          <option value={SPECIAL_ATA}>{t('forms.ataParticipation')}</option>
          <option value={SPECIAL_SPONSOR}>{t('forms.sponsorship')}</option>
        </select>
      </Field>

      <Field label={t('forms.message')} error={errors.message?.message}>
        <textarea
          rows={5}
          className={cn(inputCls, 'h-auto py-3')}
          {...register('message')}
          aria-invalid={!!errors.message}
        />
      </Field>

      {mutation.isError && <p className="text-sm text-ala-red">{t('forms.error')}</p>}

      <Button type="submit" disabled={mutation.isPending} size="lg" className="w-full sm:w-auto">
        {mutation.isPending ? t('common.sending') : t('forms.sendInquiry')}
      </Button>

      <p className={cn('text-xs', variant === 'onGrey' ? 'text-ala-grey-500' : 'text-ala-grey-500')}>
        {t('forms.privacyNote')}{' '}
        <Link to="/privacy" className="underline hover:text-ala-navy">
          {t('forms.privacyLink')}
        </Link>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ala-navy">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-ala-red">{error}</span>}
    </label>
  );
}
