import { useState, useRef, type FormEvent } from 'react';
import {
  Copy,
  Check,
  PaperPlaneTilt,
  FilePdf,
  ChatCircleText,
  GithubLogo,
} from '@phosphor-icons/react';
import { PERSONAL_INFO, WEB3FORMS_KEY } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

type FormStatus = 'idle' | 'sending' | 'success' | 'unconfigured' | 'error';

interface ContactFormData {
  name: string;
  email: string;
  roleType: 'fresher' | 'project';
  message: string;
}

type FormErrors = Partial<Record<'name' | 'email' | 'message', string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const { lang, t } = useLanguage();
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [touched, setTouched] = useState<Partial<Record<'name' | 'email' | 'message', boolean>>>({});
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    roleType: 'fresher',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const hasWeb3FormsKey = Boolean(WEB3FORMS_KEY);
  const endpoint = hasWeb3FormsKey ? 'https://api.web3forms.com/submit' : '';

  const copyValue = async (val: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  const getFieldError = (field: 'name' | 'email' | 'message', value: string): string | undefined => {
    const clean = value.trim();
    if (field === 'name' && clean.length < 2) {
      return lang === 'vi'
        ? 'Tên đang quá ngắn. Vui lòng nhập từ 2 ký tự trở lên.'
        : 'Name is too short. Enter at least 2 characters.';
    }
    if (field === 'email' && !EMAIL_PATTERN.test(clean)) {
      return lang === 'vi'
        ? 'Địa chỉ email chưa đầy đủ. Hãy nhập theo dạng ten@congty.vn.'
        : 'That address looks incomplete. Write it as name@company.com.';
    }
    if (field === 'message' && clean.length < 10) {
      return lang === 'vi'
        ? 'Nội dung còn quá ngắn. Hãy viết ít nhất 10 ký tự.'
        : 'Message is too short. Write at least 10 characters.';
    }
    return undefined;
  };

  const handleBlur = (field: 'name' | 'email' | 'message') => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = getFieldError(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const updateField = (field: 'name' | 'email' | 'message', value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const err = getFieldError(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
    if (formStatus !== 'idle' && formStatus !== 'sending') {
      setFormStatus('idle');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const nameErr = getFieldError('name', formData.name);
    const emailErr = getFieldError('email', formData.email);
    const msgErr = getFieldError('message', formData.message);
    const nextErrors: FormErrors = { name: nameErr, email: emailErr, message: msgErr };
    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nameErr) {
      nameRef.current?.focus();
      return;
    }
    if (emailErr) {
      emailRef.current?.focus();
      return;
    }
    if (msgErr) {
      messageRef.current?.focus();
      return;
    }

    if (!endpoint) {
      setFormStatus('unconfigured');
      return;
    }

    setFormStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          topic: formData.roleType,
          message: formData.message.trim(),
          subject: `Portfolio Inquiry from ${formData.name.trim()}`,
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (res.ok && data.success) {
        setFormStatus('success');
        setFormData({ name: '', email: '', roleType: 'fresher', message: '' });
        setTouched({});
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    `Trao đổi công việc (${formData.roleType})`,
  )}&body=${encodeURIComponent(formData.message)}`;

  return (
    <section id="contact" className="sec-l" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="contact-heading">
            {lang === 'vi' ? 'LIÊN HỆ TRỰC TIẾP' : 'DIRECT CONTACT'}
          </h2>
          <p className="lead">
            {lang === 'vi'
              ? 'Sẵn sàng nhận việc vị trí Fresher hoặc Intern Fullstack tại Đà Nẵng và làm việc từ xa.'
              : 'Available for Fresher or Intern Fullstack roles in Da Nang and remote teams.'}
          </p>
        </div>

        <div className="cells contact-grid" data-reveal>
          {/* Left Direct Channels Cell */}
          <div
            className="cell"
            style={{
              padding: 'var(--space-xl)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 'var(--space-xl)',
            }}
          >
            <dl style={{ display: 'grid', gap: 'var(--space-lg)', margin: 0 }}>
              <div>
                <dt style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  Email
                </dt>
                <dd
                  style={{
                    margin: 'var(--space-2xs) 0 0',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-sm)',
                  }}
                >
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-link">
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(PERSONAL_INFO.email, 'email')}
                    className="btn"
                    style={{ minHeight: '44px', paddingInline: 'var(--space-md)', fontSize: 'var(--text-sm)' }}
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check size={16} weight="bold" aria-hidden="true" />
                        <span>{lang === 'vi' ? 'Đã chép' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} weight="bold" aria-hidden="true" />
                        <span>{lang === 'vi' ? 'Sao chép' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div
                style={{
                  paddingTop: 'var(--space-md)',
                  borderTop: 'var(--rule-hair) solid var(--color-rule)',
                }}
              >
                <dt style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  {lang === 'vi' ? 'Điện thoại và Zalo' : 'Phone and Zalo'}
                </dt>
                <dd
                  style={{
                    margin: 'var(--space-2xs) 0 0',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-sm)',
                  }}
                >
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="text-link num">
                    {PERSONAL_INFO.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(PERSONAL_INFO.phone, 'phone')}
                    className="btn"
                    style={{ minHeight: '44px', paddingInline: 'var(--space-md)', fontSize: 'var(--text-sm)' }}
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check size={16} weight="bold" aria-hidden="true" />
                        <span>{lang === 'vi' ? 'Đã chép' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} weight="bold" aria-hidden="true" />
                        <span>{lang === 'vi' ? 'Sao chép' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div
                style={{
                  paddingTop: 'var(--space-md)',
                  borderTop: 'var(--rule-hair) solid var(--color-rule)',
                }}
              >
                <dt style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-muted)' }}>
                  {lang === 'vi' ? 'Địa điểm' : 'Location'}
                </dt>
                <dd style={{ margin: 'var(--space-2xs) 0 0', fontWeight: 700 }}>
                  {t(PERSONAL_INFO.city)}
                </dd>
              </div>
            </dl>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 'var(--space-xs)',
              }}
            >
              <a
                href={`https://zalo.me/${PERSONAL_INFO.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ paddingInline: 'var(--space-sm)', fontSize: 'var(--text-sm)' }}
              >
                <ChatCircleText size={16} weight="bold" aria-hidden="true" />
                <span>Zalo</span>
              </a>
              <a
                href="/cv.html"
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ paddingInline: 'var(--space-sm)', fontSize: 'var(--text-sm)' }}
              >
                <FilePdf size={16} weight="bold" aria-hidden="true" />
                <span>{lang === 'vi' ? 'Bản in CV' : 'Print CV'}</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ paddingInline: 'var(--space-sm)', fontSize: 'var(--text-sm)' }}
              >
                <GithubLogo size={16} weight="bold" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Form as Brutal Shared-Rule Grid */}
          <form
            className="cell cell--flush"
            data-endpoint={endpoint}
            onSubmit={handleSubmit}
            noValidate
          >
            {/* Brutal two-word radio choice cells that fill yellow when chosen */}
            <fieldset
              style={{
                border: 0,
                margin: 0,
                padding: 0,
                borderBottom: 'var(--rule-bar) solid var(--color-rule)',
              }}
            >
              <legend className="visually-hidden">
                {lang === 'vi' ? 'Nhu cầu trao đổi' : 'Inquiry topic'}
              </legend>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '52px',
                    padding: 'var(--space-sm) var(--space-md)',
                    borderRight: 'var(--rule-bar) solid var(--color-rule)',
                    background:
                      formData.roleType === 'fresher'
                        ? 'var(--color-accent)'
                        : 'var(--color-paper)',
                    color:
                      formData.roleType === 'fresher'
                        ? 'var(--color-accent-ink)'
                        : 'var(--color-ink)',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="radio"
                    name="roleType"
                    value="fresher"
                    checked={formData.roleType === 'fresher'}
                    onChange={() => setFormData((p) => ({ ...p, roleType: 'fresher' }))}
                    style={{ position: 'absolute', opacity: 0, width: '1px', height: '1px' }}
                  />
                  <span>{lang === 'vi' ? 'Tuyển dụng Fresher / Intern' : 'Hiring Fresher / Intern'}</span>
                </label>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '52px',
                    padding: 'var(--space-sm) var(--space-md)',
                    background:
                      formData.roleType === 'project'
                        ? 'var(--color-accent)'
                        : 'var(--color-paper)',
                    color:
                      formData.roleType === 'project'
                        ? 'var(--color-accent-ink)'
                        : 'var(--color-ink)',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="radio"
                    name="roleType"
                    value="project"
                    checked={formData.roleType === 'project'}
                    onChange={() => setFormData((p) => ({ ...p, roleType: 'project' }))}
                    style={{ position: 'absolute', opacity: 0, width: '1px', height: '1px' }}
                  />
                  <span>{lang === 'vi' ? 'Hợp tác dự án web' : 'Web project inquiry'}</span>
                </label>
              </div>
            </fieldset>

            <div className="field-cell">
              <label htmlFor="contact-name" className="field-label">
                {lang === 'vi' ? 'Họ tên người liên hệ (bắt buộc)' : 'Your name (required)'}
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-required="true"
                value={formData.name}
                onBlur={() => handleBlur('name')}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Trần Minh Quân"
                aria-invalid={Boolean(errors.name)}
                aria-describedby="contact-name-help"
                className="field-input"
              />
              <p
                id="contact-name-help"
                className={`field-help ${errors.name ? 'field-help--error' : ''}`}
              >
                {errors.name ?? ''}
              </p>
            </div>

            <div className="field-cell">
              <label htmlFor="contact-email" className="field-label">
                {lang === 'vi' ? 'Địa chỉ email (bắt buộc)' : 'Email address (required)'}
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                aria-required="true"
                value={formData.email}
                onBlur={() => handleBlur('email')}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="tuyendung@congty.vn"
                aria-invalid={Boolean(errors.email)}
                aria-describedby="contact-email-help"
                className="field-input"
              />
              <p
                id="contact-email-help"
                className={`field-help ${errors.email ? 'field-help--error' : ''}`}
              >
                {errors.email ?? ''}
              </p>
            </div>

            <div className="field-cell">
              <label htmlFor="contact-message" className="field-label">
                {lang === 'vi' ? 'Nội dung công việc (bắt buộc)' : 'Role or project details (required)'}
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={3}
                required
                aria-required="true"
                value={formData.message}
                onBlur={() => handleBlur('message')}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder={
                  lang === 'vi'
                    ? 'Vị trí tuyển dụng, tech stack và thời gian phỏng vấn dự kiến'
                    : 'Position, stack, and interview timeline'
                }
                aria-invalid={Boolean(errors.message)}
                aria-describedby="contact-message-help"
                className="field-input"
                style={{ minHeight: '96px', resize: 'vertical' }}
              />
              <p
                id="contact-message-help"
                className={`field-help ${errors.message ? 'field-help--error' : ''}`}
              >
                {errors.message ?? ''}
              </p>
            </div>

            <div
              style={{
                padding: 'var(--space-lg)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-md)',
                background: 'var(--color-paper-2)',
              }}
            >
              <button
                type="submit"
                disabled={formStatus === 'sending'}
                aria-busy={formStatus === 'sending'}
                className="btn btn--ink"
              >
                <PaperPlaneTilt size={20} weight="bold" aria-hidden="true" />
                <span>
                  {formStatus === 'sending'
                    ? lang === 'vi'
                      ? 'Đang gửi biểu mẫu…'
                      : 'Sending inquiry…'
                    : lang === 'vi'
                      ? 'Gửi thông tin'
                      : 'Send inquiry'}
                </span>
              </button>

              <p
                aria-live="polite"
                style={{
                  fontSize: 'var(--text-sm)',
                  color: formStatus === 'error' ? 'var(--color-error)' : 'var(--color-ink-2)',
                  minHeight: '1lh',
                }}
              >
                {formStatus === 'unconfigured' && (
                  <>
                    {lang === 'vi'
                      ? 'Biểu mẫu chưa gắn khóa gửi tự động: '
                      : 'Nothing was sent because this form has no API key yet: '}
                    <a href={mailtoHref} className="text-link">
                      {lang === 'vi' ? 'mở trình gửi email trực tiếp' : 'open your email client'}
                    </a>
                    .
                  </>
                )}
                {formStatus === 'success' &&
                  (lang === 'vi'
                    ? 'Đã nhận được lời nhắn, Trung Huy sẽ phản hồi qua email của bạn.'
                    : 'Inquiry received. Trung Huy will reply to your address shortly.')}
                {formStatus === 'error' &&
                  (lang === 'vi'
                    ? 'Không gửi được qua máy chủ. Hãy thử lại hoặc gửi thẳng tới huytrung0102@gmail.com.'
                    : 'Request did not go through. Try again or write directly to huytrung0102@gmail.com.')}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
