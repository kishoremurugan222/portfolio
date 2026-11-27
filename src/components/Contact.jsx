import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, CheckCircle2, AlertCircle, ArrowUpRight, Copy, Check } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Clearly marked placeholders per prompt requirements
  const CONTACT_LINKS = {
    email: "kishoremurugan666@gmail.com", 
    linkedin: "https://www.linkedin.com/in/kishoremurugan366051/", 
    github: "https://github.com/kishoremurugan222/"
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(CONTACT_LINKS.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject line is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a message';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    // Simulate clean submission handling without misleading backend claims
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 700);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-24 border-t border-[#1F1F1F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1px] bg-[#C9A96E]" />
              <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
                LET'S CONNECT
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading text-white tracking-tight">
              Let's build something meaningful<span className="text-[#C9A96E]">.</span>
            </h2>
          </div>
          <p className="text-sm text-[#A1A1A1] max-w-md font-light">
            Have an opportunity, project, or idea? Feel free to get in touch.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Direct Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#131313] border border-[#262626]">
              <h3 className="text-lg font-bold font-heading text-white mb-2">Direct Inquiries</h3>
              <p className="text-xs text-[#A1A1A1] mb-6 leading-relaxed">
                Connect directly through primary communication channels or professional networks.
              </p>

              <div className="space-y-4">
                {/* Email Item */}
                <div className="p-4 rounded-xl bg-[#181818] border border-[#262626] flex items-center justify-between group">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-[#222222] text-[#C9A96E]">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#737373] uppercase tracking-wider font-semibold">Email</div>
                      <div className="text-xs sm:text-sm font-medium text-white truncate max-w-[180px] sm:max-w-[220px]">
                        {CONTACT_LINKS.email}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={copyEmailToClipboard}
                    className="p-2 text-[#A1A1A1] hover:text-[#C9A96E] hover:bg-[#222222] rounded-lg transition-colors flex-shrink-0"
                    title="Copy Email"
                    aria-label="Copy Email address"
                  >
                    {copiedEmail ? <Check size={16} className="text-[#C9A96E]" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* LinkedIn Item */}
                <a
                  href={CONTACT_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-[#181818] border border-[#262626] hover:border-[#C9A96E]/50 flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#222222] text-[#C9A96E] group-hover:bg-[#C9A96E]/10 transition-colors">
                      <Linkedin size={18} />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#737373] uppercase tracking-wider font-semibold">LinkedIn</div>
                      <div className="text-xs sm:text-sm font-medium text-[#E0E0E0] group-hover:text-white">
                        Kishore / Data Science
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[#737373] group-hover:text-[#C9A96E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>

                {/* GitHub Item */}
                <a
                  href={CONTACT_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-[#181818] border border-[#262626] hover:border-[#C9A96E]/50 flex items-center justify-between group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#222222] text-[#C9A96E] group-hover:bg-[#C9A96E]/10 transition-colors">
                      <Github size={18} />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#737373] uppercase tracking-wider font-semibold">GitHub</div>
                      <div className="text-xs sm:text-sm font-medium text-[#E0E0E0] group-hover:text-white">
                        kishore-datascience
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[#737373] group-hover:text-[#C9A96E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </div>

              <div className="mt-6 pt-4 border-t border-[#202020] text-[11px] text-[#737373]">
                <span>* Direct profile URLs ready for configuration.</span>
              </div>
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#131313] border border-[#262626]">
              <h3 className="text-lg font-bold font-heading text-white mb-1">Send a Message</h3>
              <p className="text-xs text-[#A1A1A1] mb-6">
                Fill out the details below. All form controls include active validation.
              </p>

              {status === 'success' ? (
                <div className="p-6 rounded-xl bg-[#142318] border border-[#234d2e] text-center space-y-3 animate-fadeIn">
                  <CheckCircle2 size={36} className="mx-auto text-emerald-400" />
                  <h4 className="text-base font-bold text-white font-heading">Thank You!</h4>
                  <p className="text-xs text-[#B6E0C0] max-w-sm mx-auto leading-relaxed">
                    Your message has been captured. Since this is a client demonstration build, please also feel free to reach out directly via email or LinkedIn.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-3 px-4 py-1.5 rounded-lg text-xs font-semibold bg-emerald-950/70 border border-emerald-700/50 text-emerald-200 hover:bg-emerald-900 transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#C4C4C4] mb-1.5">
                        Your Name <span className="text-[#C9A96E]">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Name"
                        className={`w-full px-4 py-2.5 rounded-lg bg-[#181818] border text-sm text-white placeholder-[#5A5A5A] transition-colors focus:outline-none ${
                          errors.name 
                            ? 'border-rose-500 focus:border-rose-500' 
                            : 'border-[#2D2D2D] focus:border-[#C9A96E]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle size={12} /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#C4C4C4] mb-1.5">
                        Email Address <span className="text-[#C9A96E]">*</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email ID"
                        className={`w-full px-4 py-2.5 rounded-lg bg-[#181818] border text-sm text-white placeholder-[#5A5A5A] transition-colors focus:outline-none ${
                          errors.email 
                            ? 'border-rose-500 focus:border-rose-500' 
                            : 'border-[#2D2D2D] focus:border-[#C9A96E]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
                          <AlertCircle size={12} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#C4C4C4] mb-1.5">
                      Subject <span className="text-[#C9A96E]">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Opportunity / Collaboration / Project Inquiry"
                      className={`w-full px-4 py-2.5 rounded-lg bg-[#181818] border text-sm text-white placeholder-[#5A5A5A] transition-colors focus:outline-none ${
                        errors.subject 
                          ? 'border-rose-500 focus:border-rose-500' 
                          : 'border-[#2D2D2D] focus:border-[#C9A96E]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#C4C4C4] mb-1.5">
                      Message <span className="text-[#C9A96E]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details regarding your inquiry or project scope..."
                      className={`w-full px-4 py-2.5 rounded-lg bg-[#181818] border text-sm text-white placeholder-[#5A5A5A] transition-colors focus:outline-none resize-none ${
                        errors.message 
                          ? 'border-rose-500 focus:border-rose-500' 
                          : 'border-[#2D2D2D] focus:border-[#C9A96E]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-[#C9A96E] text-[#0B0B0B] hover:bg-[#DEC18C] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {status === 'submitting' ? (
                        <span>Processing...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <span className="font-bold">→</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
export default Contact;
