import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ChevronDown, Info, LoaderCircle, Send } from 'lucide-react';
import { initialContactValues, validateContact } from '../../utils/validation';
import { pillars } from '../../data/company';
import { services } from '../../data/services';
import { solutions } from '../../data/solutions';
import { ease } from '../motion/variants';

const serviceGroups = [
  { label: 'Service categories', options: pillars.map((p) => p.title) },
  { label: 'AI services', options: services.map((s) => s.title) },
  { label: 'AI solutions', options: solutions.map((s) => s.title) },
  { label: 'Other', options: ['Custom AI model', 'AI operations', 'Pilot (Prove phase)', 'Not sure yet'] },
];

const fieldBase =
  'peer w-full rounded-xl border bg-white/[0.04] px-4 pb-2.5 pt-6 text-[0.95rem] text-white placeholder-transparent outline-none transition-[border-color,box-shadow,background-color] duration-300 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(6,182,212,0.15)]';
const labelBase =
  'pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-400 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[0.95rem] peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-300';

function Field({ id, label, error, as = 'input', children, className = '', ...props }) {
  const Tag = as;
  const errorId = `${id}-error`;
  const border = error ? 'border-rose-400/70 focus:border-rose-400' : 'border-white/10 focus:border-cyan-400/70';
  return (
    <div className={className}>
      <div className="relative">
        <Tag
          id={id}
          name={id}
          placeholder=" "
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          className={`${fieldBase} ${border} ${as === 'textarea' ? 'min-h-[160px] resize-y' : ''}`}
          {...props}
        >
          {children}
        </Tag>
        <label htmlFor={id} className={labelBase}>
          {label} <span className="text-rose-300" aria-hidden="true">*</span>
        </label>
      </div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errorId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 overflow-hidden text-sm text-rose-300"
          >
            <AlertCircle size={14} aria-hidden="true" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(initialContactValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | demo-complete
  const formRef = useRef(null);
  const resultRef = useRef(null);

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validateContact(next));
  };
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validateContact(values));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched(Object.fromEntries(Object.keys(values).map((k) => [k, true])));
    if (Object.keys(found).length) {
      formRef.current.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus('submitting');
    // Frontend-only demo: simulate latency. Nothing is transmitted anywhere.
    window.setTimeout(() => {
      setStatus('demo-complete');
      requestAnimationFrame(() => resultRef.current?.focus());
    }, 1200);
  };

  const reset = () => {
    setValues(initialContactValues);
    setErrors({});
    setTouched({});
    setStatus('idle');
  };

  const shown = (k) => (touched[k] ? errors[k] : undefined);
  const descLength = values.description.trim().length;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === 'demo-complete' ? (
        <motion.div
          key="done"
          ref={resultRef}
          tabIndex={-1}
          role="status"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease } }}
          exit={{ opacity: 0 }}
          className="rounded-2xl border border-amber-300/30 bg-amber-400/[0.07] p-8 outline-none"
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-400/15 text-amber-300">
            <Info size={22} aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-2xl font-semibold text-white">Form validated — demo only</h2>
          <p className="mt-3 leading-relaxed text-slate-300">
            Thanks, {values.fullName.trim().split(' ')[0]}. Your details passed validation, but this website is a frontend-only build
            and is not connected to a backend yet, so <strong className="text-white">your message has not been sent</strong> and no
            one has received it.
          </p>
          <dl className="mt-6 grid gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Company</dt>
              <dd className="text-slate-200">{values.company}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Interested in</dt>
              <dd className="text-slate-200">{values.service}</dd>
            </div>
          </dl>
          <button type="button" onClick={reset} className="btn-ghost-dark mt-8">
            Start over
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          ref={formRef}
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          className="space-y-5"
          aria-describedby="form-demo-note"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="fullName" label="Full Name" autoComplete="name" value={values.fullName} onChange={onChange} onBlur={onBlur} error={shown('fullName')} />
            <Field id="email" type="email" label="Business Email" autoComplete="email" value={values.email} onChange={onChange} onBlur={onBlur} error={shown('email')} />
            <Field id="company" label="Company" autoComplete="organization" value={values.company} onChange={onChange} onBlur={onBlur} error={shown('company')} />
            <Field id="jobTitle" label="Job Title" autoComplete="organization-title" value={values.jobTitle} onChange={onChange} onBlur={onBlur} error={shown('jobTitle')} />
          </div>

          {/* Select keeps a static label: floating labels don't apply to selects */}
          <div>
            <div className="relative">
              <select
                id="service"
                name="service"
                value={values.service}
                onChange={onChange}
                onBlur={onBlur}
                aria-invalid={shown('service') ? 'true' : 'false'}
                aria-describedby={shown('service') ? 'service-error' : undefined}
                className={`w-full appearance-none rounded-xl border bg-white/[0.04] px-4 pb-2.5 pt-6 text-[0.95rem] outline-none transition-[border-color,box-shadow] duration-300 focus:shadow-[0_0_0_4px_rgba(6,182,212,0.15)] ${
                  values.service ? 'text-white' : 'text-slate-500'
                } ${shown('service') ? 'border-rose-400/70' : 'border-white/10 focus:border-cyan-400/70'}`}
              >
                <option value="" className="bg-ink text-slate-400">
                  Select a service
                </option>
                {serviceGroups.map((g) => (
                  <optgroup key={g.label} label={g.label} className="bg-ink text-slate-400">
                    {g.options.map((o) => (
                      <option key={o} value={o} className="bg-ink text-white">
                        {o}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <label htmlFor="service" className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-400">
                Service Interested In <span className="text-rose-300" aria-hidden="true">*</span>
              </label>
              <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            </div>
            {shown('service') && (
              <p id="service-error" className="mt-1.5 flex items-center gap-1.5 text-sm text-rose-300">
                <AlertCircle size={14} aria-hidden="true" />
                {errors.service}
              </p>
            )}
          </div>

          <div>
            <Field
              as="textarea"
              id="description"
              label="Project Description"
              value={values.description}
              onChange={onChange}
              onBlur={onBlur}
              error={shown('description')}
              maxLength={2000}
            />
            <p className="mt-1.5 text-right text-xs text-slate-500" aria-live="polite">
              {descLength} / 2000
            </p>
          </div>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p id="form-demo-note" className="flex items-start gap-2 text-xs leading-relaxed text-slate-500">
              <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              Demo form: validation runs in your browser and nothing is sent.
            </p>
            <button type="submit" disabled={status === 'submitting'} className="btn-primary arrow-nudge shrink-0 disabled:opacity-70">
              {status === 'submitting' ? (
                <>
                  <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                  Checking…
                </>
              ) : (
                <>
                  Send Project Details
                  <Send size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {status === 'submitting' ? 'Validating your details' : ''}
          </p>
          {Object.keys(errors).length > 0 && Object.keys(touched).length === Object.keys(values).length && (
            <p className="flex items-center gap-2 text-sm text-rose-300" role="alert">
              <AlertCircle size={14} aria-hidden="true" />
              Please fix the highlighted fields.
            </p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
