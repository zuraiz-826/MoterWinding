import { useEffect, useRef, useState } from 'react';
import { business, telHref, mailtoHref } from '../../config/business';
import { SERVICES } from '../../config/routes';
import { trackEvent } from '../../lib/analytics';
import './location.css';

const EMPTY_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  website: '',
};

const buildWhatsAppUrl = (form) => {
  const lines = [
    'Website enquiry',
    form.name && `Name: ${form.name}`,
    form.company && `Company: ${form.company}`,
    form.email && `Email: ${form.email}`,
    form.phone && `Phone: ${form.phone}`,
    form.service && `Service: ${form.service}`,
    form.message && `Message: ${form.message}`,
  ].filter(Boolean);

  return `${business.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
};

const Location = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const [fallbackUrl, setFallbackUrl] = useState('');
  const startedAtRef = useRef(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const openWhatsAppFallback = (message) => {
    const url = buildWhatsAppUrl(form);
    setFallbackUrl(url);
    setStatus('whatsapp');
    setFeedback(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setFeedback('');

    const payload = {
      ...form,
      elapsedMs: startedAtRef.current
        ? Date.now() - startedAtRef.current
        : undefined,
    };

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') || '';
      const data = contentType.includes('application/json')
        ? await response.json()
        : null;

      if (!data) {
        openWhatsAppFallback(
          'We could not reach the email service. We have opened WhatsApp with your message — please press send there to reach our team.',
        );
        return;
      }

      if (response.ok && data.ok === true) {
        setStatus('success');
        setFeedback(
          'Thank you. Your enquiry has been sent to our team in Ras Al Khor.',
        );
        setForm(EMPTY_FORM);
        trackEvent('generate_lead', {
          method: 'form',
          service: form.service || 'unspecified',
        });
        return;
      }

      if (response.status === 429) {
        setStatus('error');
        setFeedback(
          'Too many enquiries have been sent from this connection. Please try again later, or contact us directly.',
        );
        return;
      }

      if (response.status === 400) {
        setStatus('error');
        setFeedback(
          'Some details could not be accepted. Please check the form and try again.',
        );
        return;
      }

      if (response.status === 503) {
        openWhatsAppFallback(
          'Email delivery for this form is not active yet. We have opened WhatsApp with your message — please press send there to reach our team.',
        );
        return;
      }

      if (response.status >= 500) {
        openWhatsAppFallback(
          'Your enquiry could not be delivered by email right now. We have opened WhatsApp with your message as a backup.',
        );
        return;
      }

      setStatus('error');
      setFeedback(
        'Your enquiry could not be sent. Please contact us on WhatsApp or by phone.',
      );
    } catch {
      openWhatsAppFallback(
        'We could not reach the email service. We have opened WhatsApp with your message — please press send there to reach our team.',
      );
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <>
      <section className="LocationSection" id="contact">
        <div className="LocationContainer">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div className="contactInfo">
                  <h2 className="mdHeading mb-3">Send Message</h2>
                  <p className="contactIntro">
                    Tell us about the equipment and the problem. We will get
                    back to you about the next step.
                  </p>
                  <form onSubmit={handleSubmit}>
                    <div className="inputHolder">
                      <label htmlFor="name" className="inputLabal">
                        Your Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        className="inputArea"
                        autoComplete="name"
                        value={form.name}
                        onChange={updateField}
                        minLength={2}
                        maxLength={80}
                        required
                      />
                    </div>

                    <div className="inputHolder">
                      <label htmlFor="company" className="inputLabal">
                        Organization / Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="Organization or company"
                        className="inputArea"
                        autoComplete="organization"
                        value={form.company}
                        onChange={updateField}
                        maxLength={100}
                      />
                    </div>

                    <div className="inputHolder">
                      <label htmlFor="email" className="inputLabal">
                        Your Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="name@example.com"
                        className="inputArea"
                        autoComplete="email"
                        value={form.email}
                        onChange={updateField}
                        maxLength={120}
                        required
                      />
                    </div>

                    <div className="inputHolder">
                      <label htmlFor="phone" className="inputLabal">
                        Your Phone Number <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+971 50 123 4567"
                        className="inputArea"
                        autoComplete="tel"
                        inputMode="tel"
                        minLength={7}
                        maxLength={20}
                        value={form.phone}
                        onChange={updateField}
                        required
                      />
                    </div>

                    <div className="inputHolder">
                      <label htmlFor="service" className="inputLabal">
                        Service Needed <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        className="inputArea"
                        value={form.service}
                        onChange={updateField}
                        required
                      >
                        <option value="">Select a service</option>
                        {SERVICES.map((service) => (
                          <option key={service.slug} value={service.navLabel}>
                            {service.navLabel}
                          </option>
                        ))}
                        <option value="Other / general enquiry">
                          Other / general enquiry
                        </option>
                      </select>
                    </div>

                    <div className="inputHolder">
                      <label htmlFor="message" className="inputLabal">
                        Your Message <span aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Describe the equipment, the symptoms and your location in Dubai."
                        className="inputArea"
                        value={form.message}
                        onChange={updateField}
                        minLength={10}
                        maxLength={2000}
                        required
                      ></textarea>
                    </div>

                    <div className="hpField" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={updateField}
                      />
                    </div>

                    <button
                      type="submit"
                      className="mainBtn"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>

                    <div className="formStatus" role="status" aria-live="polite">
                      {feedback && (
                        <p className={`formMessage ${status}`}>
                          {feedback}
                          {status === 'whatsapp' && fallbackUrl && (
                            <>
                              {' '}
                              <a
                                href={fallbackUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Open WhatsApp
                              </a>
                            </>
                          )}
                        </p>
                      )}
                    </div>

                    <p className="formAlt">
                      Prefer WhatsApp?{' '}
                      <a
                        href={buildWhatsAppUrl(form)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Send your enquiry directly
                      </a>
                      . You can also call{' '}
                      <a href={telHref}>{business.phoneDisplay}</a> or email{' '}
                      <a href={mailtoHref}>{business.email}</a>.
                    </p>
                  </form>
                </div>
              </div>
              <div className="col-lg-6">
                <div
                  className="mapContainer"
                  data-aos="fade-up"
                  data-aos-duration="2000"
                >
                  <iframe
                    className="mapIframe"
                    title="Map showing Azhar Suhail Equipment Repairing in Ras Al Khor Industrial Area, Dubai"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4320.429864839061!2d55.3440067!3d25.18486330000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f678ef856e8b7%3A0x402d627b9789a78b!2sAzhar%20Suhail%20Equipment%20Repairing!5e1!3m2!1sen!2s!4v1732608007575!5m2!1sen!2s"
                    width="100%"
                    loading="lazy"
                  ></iframe>
                  <a
                    className="mapFallback"
                    href={business.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Location;
