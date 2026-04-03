'use client';

import { useState } from 'react';
import { Footer } from '@/components/sections';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <>
      {/* Hero */}
      <div
        className="relative pt-40 pb-20"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(140,79,36,0.12) 0%, #1F120B 60%)' }}
      >
        <div className="container-brew text-center">
          <span className="font-ui text-xs tracking-[0.35em] uppercase text-brew-caramel block mb-5">Let's Talk</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-brew-cream mb-6 leading-tight">
            Get in{' '}
            <span style={{ background: 'linear-gradient(135deg, #C98A3D, #D98C2B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Touch
            </span>
          </h1>
          <p className="font-body text-xl text-brew-cream/55 max-w-xl mx-auto" style={{ fontStyle: 'italic' }}>
            Whether it's a question, a press enquiry, or an event proposal — we'd love to hear from you.
          </p>
        </div>
      </div>

      <section className="section-gap">
        <div className="container-brew">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12">
            {/* Info */}
            <div className="space-y-8">
              {[
                { icon: MapPin, label: 'Location', value: '14 Artisan Quarter\nThe Bazaar District' },
                { icon: Phone, label: 'Reservations', value: '+1 (555) 326-2739' },
                { icon: Mail, label: 'Email', value: 'hello@foodbrew.com' },
                { icon: Clock, label: 'Hours', value: 'Mon–Thu: 11:00–22:00\nFri–Sat: 11:00–23:30\nSun: 12:00–21:00' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'rgba(201, 138, 61, 0.1)', border: '1px solid rgba(201, 138, 61, 0.2)' }}
                  >
                    <Icon size={16} style={{ color: '#C98A3D' }} />
                  </div>
                  <div>
                    <div className="font-ui text-xs tracking-[0.2em] uppercase text-brew-caramel/60 mb-1">{label}</div>
                    <div className="font-ui text-sm text-brew-cream/65 whitespace-pre-line leading-relaxed">{value}</div>
                  </div>
                </div>
              ))}

              {/* Social */}
              <div>
                <div className="font-ui text-xs tracking-[0.2em] uppercase text-brew-caramel/60 mb-3">Follow Us</div>
                <div className="flex gap-3">
                  {['Instagram', 'Facebook', 'Twitter'].map((platform) => (
                    <a
                      key={platform}
                      href="#"
                      className="px-4 py-2 rounded-full font-ui text-xs transition-all duration-200 hover:text-brew-caramel"
                      style={{
                        background: 'rgba(31, 18, 11, 0.8)',
                        border: '1px solid rgba(201, 138, 61, 0.15)',
                        color: 'rgba(246, 231, 216, 0.5)',
                      }}
                      aria-label={`Follow FOOD BREW on ${platform}`}
                    >
                      {platform}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div
              className="p-8 md:p-10 rounded-4xl"
              style={{ background: 'rgba(59, 36, 22, 0.4)', border: '1px solid rgba(201, 138, 61, 0.12)' }}
            >
              {sent ? (
                <div className="text-center py-12">
                  <div
                    className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center"
                    style={{ background: 'rgba(143, 175, 106, 0.15)', border: '1px solid rgba(143, 175, 106, 0.3)' }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8FAF6A" strokeWidth="2" aria-hidden>
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-brew-cream mb-3">Message Sent!</h3>
                  <p className="font-ui text-sm text-brew-cream/45 mb-8">We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSent(false)} className="btn-outline">Send Another</button>
                </div>
              ) : (
                <div className="space-y-5">
                  <h2 className="font-display text-2xl font-bold text-brew-cream mb-6">Send a Message</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      { label: 'Your Name', name: 'name', placeholder: 'Full name', required: true },
                      { label: 'Email', name: 'email', placeholder: 'your@email.com', required: true },
                    ].map(({ label, name, placeholder, required }) => (
                      <div key={name}>
                        <label htmlFor={name} className="block font-ui text-xs tracking-[0.15em] uppercase text-brew-cream/50 mb-2">
                          {label} {required && <span className="text-brew-caramel">*</span>}
                        </label>
                        <input
                          id={name}
                          name={name}
                          value={form[name as keyof typeof form]}
                          onChange={handleChange}
                          placeholder={placeholder}
                          className="w-full px-4 py-3 rounded-xl text-sm"
                          style={{
                            background: 'rgba(31, 18, 11, 0.8)',
                            border: '1px solid rgba(201, 138, 61, 0.15)',
                            color: '#F6E7D8',
                            fontFamily: 'Inter, sans-serif',
                            outline: 'none',
                          }}
                          onFocus={(e) => e.target.style.borderColor = 'rgba(201, 138, 61, 0.4)'}
                          onBlur={(e) => e.target.style.borderColor = 'rgba(201, 138, 61, 0.15)'}
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block font-ui text-xs tracking-[0.15em] uppercase text-brew-cream/50 mb-2">
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm appearance-none"
                      style={{
                        background: 'rgba(31, 18, 11, 0.8)',
                        border: '1px solid rgba(201, 138, 61, 0.15)',
                        color: form.subject ? '#F6E7D8' : 'rgba(246, 231, 216, 0.3)',
                        fontFamily: 'Inter, sans-serif',
                        outline: 'none',
                      }}
                    >
                      <option value="" disabled>Choose a topic</option>
                      {['General Enquiry', 'Event Catering', 'Press & Media', 'Feedback', 'Partnership', 'Careers'].map((s) => (
                        <option key={s} value={s} style={{ background: '#1F120B', color: '#F6E7D8' }}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-ui text-xs tracking-[0.15em] uppercase text-brew-cream/50 mb-2">
                      Message <span className="text-brew-caramel">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us what's on your mind..."
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl text-sm resize-none"
                      style={{
                        background: 'rgba(31, 18, 11, 0.8)',
                        border: '1px solid rgba(201, 138, 61, 0.15)',
                        color: '#F6E7D8',
                        fontFamily: 'Inter, sans-serif',
                        outline: 'none',
                      }}
                      onFocus={(e) => e.target.style.borderColor = 'rgba(201, 138, 61, 0.4)'}
                      onBlur={(e) => e.target.style.borderColor = 'rgba(201, 138, 61, 0.15)'}
                    />
                  </div>

                  <button onClick={handleSubmit} className="btn-primary w-full py-4">
                    Send Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
