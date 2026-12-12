import { useState, type FormEvent } from 'react';
import {
  Github,
  Facebook,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Copy,
  Check,
  MessageCircle,
} from 'lucide-react';
import { PERSONAL_INFO, WEB3FORMS_KEY } from '@/data/portfolio';
import { useLanguage } from '@/contexts/LanguageContext';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const { lang, t } = useLanguage();
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const hasWeb3FormsKey = Boolean(WEB3FORMS_KEY);
  const hasErrors = Object.keys(errors).length > 0;

  const copyToClipboard = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const validateForm = (data: ContactFormData) => {
    const nextErrors: FormErrors = {};

    if (data.name.length < 2) {
      nextErrors.name =
        lang === 'vi'
          ? 'Vui lòng nhập họ tên từ 2 ký tự trở lên.'
          : 'Please enter at least 2 characters for your name.';
    }

    if (!EMAIL_PATTERN.test(data.email)) {
      nextErrors.email =
        lang === 'vi' ? 'Email chưa đúng định dạng.' : 'Please enter a valid email address.';
    }

    if (data.message.length < 10) {
      nextErrors.message =
        lang === 'vi'
          ? 'Tin nhắn nên có ít nhất 10 ký tự.'
          : 'Message should contain at least 10 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }

    if (formStatus !== 'idle' && formStatus !== 'sending') {
      setFormStatus('idle');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const normalizedData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    if (!validateForm(normalizedData)) return;

    setFormData(normalizedData);
    setFormStatus('sending');

    if (hasWeb3FormsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: normalizedData.name,
            email: normalizedData.email,
            message: normalizedData.message,
            from_name: 'Portfolio Contact',
            subject: `Portfolio Contact from ${normalizedData.name}`,
          }),
        });
        const data = (await res.json()) as { success?: boolean };

        if (res.ok && data.success) {
          setFormStatus('success');
          setFormData({ name: '', email: '', message: '' });
        } else {
          setFormStatus('error');
        }
      } catch {
        setFormStatus('error');
      }
    } else {
      const subject = encodeURIComponent(`Portfolio Contact from ${normalizedData.name}`);
      const body = encodeURIComponent(
        `Name: ${normalizedData.name}\nEmail: ${normalizedData.email}\n\nMessage:\n${normalizedData.message}`,
      );

      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
      setFormStatus('success');
    }

    window.setTimeout(() => setFormStatus('idle'), 4000);
  };

  const submitLabel = (() => {
    if (formStatus === 'sending') {
      return lang === 'vi'
        ? hasWeb3FormsKey
          ? 'Đang gửi...'
          : 'Đang mở email...'
        : hasWeb3FormsKey
          ? 'Sending...'
          : 'Opening email...';
    }
    if (formStatus === 'success') {
      return lang === 'vi'
        ? hasWeb3FormsKey
          ? 'Đã gửi thành công!'
          : 'Đã mở email'
        : hasWeb3FormsKey
          ? 'Message Sent!'
          : 'Email Client Opened';
    }
    if (formStatus === 'error') {
      return lang === 'vi' ? 'Lỗi — Thử lại' : 'Error — Try Again';
    }
    return lang === 'vi'
      ? hasWeb3FormsKey
        ? 'Gửi tin nhắn'
        : 'Mở email để gửi'
      : hasWeb3FormsKey
        ? 'Send Message'
        : 'Send via Email';
  })();

  const feedbackMessage = (() => {
    if (hasErrors) {
      return lang === 'vi'
        ? 'Vui lòng kiểm tra lại thông tin trước khi gửi.'
        : 'Please review the highlighted fields before submitting.';
    }
    if (formStatus === 'success' && hasWeb3FormsKey) {
      return lang === 'vi'
        ? 'Cảm ơn bạn! Mình sẽ phản hồi trong thời gian sớm nhất.'
        : 'Thank you! I will get back to you as soon as possible.';
    }
    if (formStatus === 'success') {
      return lang === 'vi'
        ? 'Ứng dụng email đã mở sẵn nội dung. Hãy nhấn gửi trong trình quản lý email của bạn.'
        : 'Your email client has opened with a prefilled draft. Please hit send there.';
    }
    if (formStatus === 'error') {
      return lang === 'vi'
        ? 'Chưa gửi được tin nhắn. Bạn có thể thử lại hoặc liên hệ trực tiếp qua Email / Zalo.'
        : 'Could not send message. Please try again or reach out directly via Email / Zalo.';
    }
    return '';
  })();

  return (
    <section
      id="contact"
      className="py-20 sm:py-32 md:py-40 px-4 sm:px-6 md:px-12 relative z-10 border-t border-white/5"
      aria-label="Contact"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-10 sm:gap-12 items-center">
        {/* Left - CTA text */}
        <div className="col-span-12 lg:col-span-6">
          <div className="text-xs font-mono uppercase tracking-[0.25em] text-accent mb-4">
            {lang === 'vi' ? 'Kết nối & Hợp tác' : 'Get In Touch'}
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-black leading-[0.94] tracking-tighter mb-6 sm:mb-8">
            {lang === 'vi' ? (
              <>
                CÙNG XÂY DỰNG
                <br />
                SẢN PHẨM
                <br />
                <span className="text-accent-2">GIÁ TRỊ.</span>
              </>
            ) : (
              <>
                LET&apos;S BUILD
                <br />
                SOMETHING
                <br />
                <span className="text-accent-2">TOGETHER.</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-white/65 font-light mb-8 sm:mb-10 max-w-lg leading-relaxed">
            {lang === 'vi'
              ? 'Mình đang sẵn sàng cho vị trí Fresher / Intern Fullstack Developer tại Đà Nẵng hoặc Remote. Rất mong được trao đổi cùng quý công ty và anh/chị tuyển dụng!'
              : 'Currently seeking Fresher / Intern Fullstack Developer roles in Da Nang or Remote. Feel free to reach out for interviews, collaborations, or engineering inquiries!'}
          </p>

          {/* Contact info with quick copy */}
          <div className="space-y-3.5 mb-8 max-w-md">
            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-3 text-sm sm:text-base text-white/80 hover:text-accent transition-colors min-w-0"
              >
                <Mail size={17} className="text-accent flex-shrink-0" />
                <span className="truncate font-mono text-xs sm:text-sm">{PERSONAL_INFO.email}</span>
              </a>
              <button
                type="button"
                onClick={() => copyToClipboard(PERSONAL_INFO.email, 'email')}
                className="p-1.5 rounded-md bg-white/5 hover:bg-white/15 text-white/60 hover:text-white transition-colors cursor-pointer"
                aria-label="Copy email"
              >
                {copiedField === 'email' ? (
                  <Check size={14} className="text-emerald-400" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/10">
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center gap-3 text-sm sm:text-base text-white/80 hover:text-accent transition-colors"
              >
                <Phone size={17} className="text-accent flex-shrink-0" />
                <span className="font-mono text-xs sm:text-sm">{PERSONAL_INFO.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => copyToClipboard(PERSONAL_INFO.phone, 'phone')}
                className="p-1.5 rounded-md bg-white/5 hover:bg-white/15 text-white/60 hover:text-white transition-colors cursor-pointer"
                aria-label="Copy phone number"
              >
                {copiedField === 'phone' ? (
                  <Check size={14} className="text-emerald-400" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-white/70">
              <MapPin size={17} className="text-accent-2 flex-shrink-0" />
              <span>{t(PERSONAL_INFO.location)}</span>
            </div>
          </div>

          {/* Direct Social & Messaging Channels */}
          <div className="flex flex-wrap gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 border border-white/20 rounded-full flex items-center gap-2 text-xs font-mono hover:bg-white hover:text-black transition-all"
              aria-label="GitHub profile"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={`https://zalo.me/${PERSONAL_INFO.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 border border-accent/40 bg-accent/10 text-accent rounded-full flex items-center gap-2 text-xs font-mono hover:bg-accent hover:text-black transition-all font-bold"
              aria-label="Chat via Zalo"
            >
              <MessageCircle size={16} />
              <span>Zalo ({PERSONAL_INFO.phone})</span>
            </a>
            <a
              href={PERSONAL_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 border border-white/20 rounded-full flex items-center gap-2 text-xs font-mono hover:bg-[#1877f2] hover:border-[#1877f2] hover:text-white transition-all"
              aria-label="Facebook profile"
            >
              <Facebook size={16} />
              <span>Facebook</span>
            </a>
          </div>
        </div>

        {/* Right - Contact form */}
        <div className="col-span-12 lg:col-span-5 lg:col-start-8 mt-4 lg:mt-0">
          <div className="bg-surface/70 p-6 sm:p-8 md:p-10 rounded-2xl border border-white/10 backdrop-blur-md relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-accent/5 rounded-full blur-[70px]"
              aria-hidden="true"
            />

            <form className="relative z-10 flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] uppercase tracking-widest text-white/50 mb-2 font-mono"
                >
                  {lang === 'vi' ? 'Họ tên / Quý công ty' : 'Your Name / Company'}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder={
                    lang === 'vi' ? 'Nguyễn Văn A / Công ty ABC' : 'Jane Doe / Acme Corp'
                  }
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`w-full bg-transparent border-b py-3 font-display outline-none transition-colors placeholder:text-white/20 text-base sm:text-lg ${
                    errors.name
                      ? 'border-red-400 focus:border-red-300'
                      : 'border-white/20 focus:border-accent'
                  }`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-2 text-xs text-red-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] uppercase tracking-widest text-white/50 mb-2 font-mono"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="hr@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`w-full bg-transparent border-b py-3 font-display outline-none transition-colors placeholder:text-white/20 text-base sm:text-lg ${
                    errors.email
                      ? 'border-red-400 focus:border-red-300'
                      : 'border-white/20 focus:border-accent'
                  }`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-2 text-xs text-red-300">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] uppercase tracking-widest text-white/50 mb-2 font-mono"
                >
                  {lang === 'vi' ? 'Nội dung trao đổi' : 'Message'}
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder={
                    lang === 'vi'
                      ? 'Trao đổi về cơ hội tuyển dụng hoặc dự án...'
                      : 'Tell me about the role or project...'
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full bg-transparent border-b py-3 font-display outline-none transition-colors placeholder:text-white/20 text-base sm:text-lg resize-none ${
                    errors.message
                      ? 'border-red-400 focus:border-red-300'
                      : 'border-white/20 focus:border-accent'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-2 text-xs text-red-300">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className="group mt-2 px-6 sm:px-8 py-4 bg-white text-black font-bold font-display text-sm tracking-widest uppercase rounded-lg flex items-center justify-between hover:bg-accent transition-colors duration-300 disabled:opacity-50 cursor-pointer"
              >
                <span>{submitLabel}</span>
                {formStatus === 'success' ? (
                  <CheckCircle size={17} className="text-emerald-700" />
                ) : formStatus === 'error' ? (
                  <AlertCircle size={17} className="text-red-600" />
                ) : (
                  <Send
                    size={16}
                    className="transform group-hover:translate-x-1 transition-transform"
                  />
                )}
              </button>

              {feedbackMessage && (
                <p
                  className={`text-xs leading-relaxed ${
                    hasErrors || formStatus === 'error' ? 'text-red-300' : 'text-white/60'
                  }`}
                  aria-live="polite"
                >
                  {feedbackMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
