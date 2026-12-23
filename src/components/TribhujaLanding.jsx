import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Picture from './Picture';
import EnquiryForm from './EnquiryForm';
import { analytics } from '../utils/analytics';
import { usePageMeta } from '../utils/pageMeta';
import {
  SITE_URL, PAGE_URL, meta, hero, highlights, whyKollur, nearby, residences,
  amenities, architecture, gallery, locationMap, faqs, siteVisit, relatedLinks,
} from '../data/tribhujaLanding';
import './TribhujaLanding.css';

const LEAD_API_URL = 'https://zuari.my.salesforce-sites.com/services/apexrest/WebsiteLead/';

const PAGE_META = { ...meta, url: PAGE_URL, robots: 'index, follow', ogType: 'website' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#tribhuja` },
      primaryImageOfPage: { '@type': 'ImageObject', url: meta.image },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Tribhuja: 3 & 4 BHK Apartments in Kollur', item: PAGE_URL },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: faqs.items.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

const Eyebrow = ({ children }) => <p className="tl-eyebrow">{children}</p>;

function SiteVisitForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', when: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const update = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    setSubmitting(true);

    const payload = {
      lastName: form.name.trim().slice(0, 80),
      mobile: form.phone.trim(),
      project: 'Zuari Gangothri Tribhuja',
      source: 'Website',
      subSource: 'Site Visit',
    };
    if (form.when) payload.description = `Site visit: ${form.when.replace('T', ' ')} (/tribhuja)`.slice(0, 80);

    try {
      const res = await fetch(LEAD_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const raw = await res.text();
      let ok = res.ok;
      try {
        const data = JSON.parse(raw);
        if (typeof data?.success === 'boolean') ok = data.success;
        if (!ok && data?.message) throw new Error(data.message);
      } catch (parseError) {
        if (raw.trim().toUpperCase().startsWith('FAIL')) throw new Error(raw.trim());
      }
      if (!ok) throw new Error('Submission failed. Please try again.');

      analytics.trackFormSubmit('site_visit_tribhuja_page');
      navigate('/thank-you');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <form className="tl-form" onSubmit={submit}>
      <label>
        <span>{siteVisit.fields.name} *</span>
        <input type="text" name="name" value={form.name} onChange={update} autoComplete="name" maxLength={80} required />
      </label>
      <label>
        <span>{siteVisit.fields.phone} *</span>
        <input type="tel" name="phone" value={form.phone} onChange={update} autoComplete="tel" required />
      </label>
      <label>
        <span>{siteVisit.fields.when}</span>
        <input type="datetime-local" name="when" value={form.when} onChange={update} />
      </label>
      {error && <div className="tl-form-error" role="alert">{error}</div>}
      <button type="submit" className="tl-btn tl-btn-solid" disabled={submitting}>
        {submitting ? 'Submitting…' : siteVisit.submit}
      </button>
      <p className="tl-form-consent">
        By submitting this form, you agree to be contacted regarding Tribhuja and related project information.
      </p>
    </form>
  );
}

const TribhujaLanding = () => {
  usePageMeta(PAGE_META);
  const [enquiry, setEnquiry] = useState({ open: false, type: 'general' });

  const openEnquiry = (type, label) => {
    if (label) analytics.trackButtonClick(label, 'Tribhuja SEO Page');
    setEnquiry({ open: true, type });
  };

  return (
    <div className="tl-page">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="tl-hero" aria-labelledby="tl-h1">
          <Picture
            src={hero.image}
            alt={hero.imageAlt}
            className="tl-hero-img"
            loading="eager"
            fetchpriority="high"
            width="1920"
            height="1081"
            sizes="100vw"
          />
          <div className="tl-hero-shade" aria-hidden="true" />
          <div className="tl-wrap tl-hero-inner">
            <div className="tl-crumbs" role="navigation" aria-label="Breadcrumb">
              <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span>Tribhuja</span>
            </div>
            <h1 id="tl-h1">{hero.h1}</h1>
            {hero.intro.map((p) => <p key={p} className="tl-lead">{p}</p>)}
            <div className="tl-hero-ctas">
              <a href="#book-site-visit" className="tl-btn tl-btn-solid">{siteVisit.h2}</a>
              <button type="button" className="tl-btn" onClick={() => openEnquiry('price_sheet', residences.secondaryCta)}>
                {residences.secondaryCta}
              </button>
            </div>
            <p className="tl-rera">
              {hero.rera.label} {hero.rera.numbers.join(' | ')}
            </p>
          </div>
        </section>

        {/* PROJECT HIGHLIGHTS */}
        <section className="tl-section tl-highlights" aria-labelledby="tl-highlights">
          <div className="tl-wrap">
            <h2 id="tl-highlights" className="tl-h2 tl-center">{highlights.h2}</h2>
            <ul className="tl-stats">
              {highlights.items.map((it) => (
                <li key={it.label}>
                  <strong>{it.value}</strong>
                  <span>{it.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* WHY KOLLUR */}
        <section className="tl-section" aria-labelledby="tl-why">
          <div className="tl-wrap tl-split">
            <div>
              <Eyebrow>{whyKollur.eyebrow}</Eyebrow>
              <h2 id="tl-why" className="tl-h2">{whyKollur.h2}</h2>
              {whyKollur.paragraphs.map((p) => <p key={p} className="tl-body">{p}</p>)}
              <h3 className="tl-h3">{whyKollur.advantage.h3}</h3>
              <table className="tl-table">
                <thead>
                  <tr>{whyKollur.advantage.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
                </thead>
                <tbody>
                  {whyKollur.advantage.rows.map(([place, time]) => (
                    <tr key={place}><td>{place}</td><td>{time}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figure className="tl-figure tl-figure-tall">
              <Picture src={whyKollur.image} alt={whyKollur.imageAlt} width="1920" height="1080" sizes="(max-width: 900px) 100vw, 50vw" />
            </figure>
          </div>
        </section>

        {/* NEARBY SOCIAL INFRASTRUCTURE */}
        <section className="tl-section tl-alt" aria-labelledby="tl-nearby">
          <div className="tl-wrap">
            <Eyebrow>{nearby.eyebrow}</Eyebrow>
            <h2 id="tl-nearby" className="tl-h2">{nearby.h2}</h2>
            <div className="tl-accordions">
              {nearby.groups.map((g, i) => (
                <details key={g.h3} className="tl-acc" open={i === 0}>
                  <summary><h3 className="tl-h3">{g.h3}</h3></summary>
                  <ul className="tl-places">
                    {g.items.map(([place, time]) => (
                      <li key={place}><span>{place}</span><span>{time}</span></li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* RESIDENCES */}
        <section className="tl-section" aria-labelledby="tl-res">
          <div className="tl-wrap">
            <Eyebrow>{residences.eyebrow}</Eyebrow>
            <h2 id="tl-res" className="tl-h2">{residences.h2}</h2>
            <div className="tl-split tl-split-top">
              <div>
                {residences.paragraphs.map((p) => <p key={p} className="tl-body">{p}</p>)}
                <p className="tl-config">
                  <span>{residences.configLabel}</span> <strong>{residences.configValue}</strong>
                </p>
                <div className="tl-hero-ctas">
                  <button type="button" className="tl-btn tl-btn-solid" onClick={() => openEnquiry('brochure', residences.primaryCta)}>
                    {residences.primaryCta}
                  </button>
                  <button type="button" className="tl-btn" onClick={() => openEnquiry('price_sheet', residences.secondaryCta)}>
                    {residences.secondaryCta}
                  </button>
                </div>
              </div>
              <div className="tl-duo">
                {residences.images.map((img) => (
                  <figure key={img.src} className="tl-figure">
                    <Picture src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 900px) 100vw, 50vw" />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* AMENITIES */}
        <section className="tl-section tl-alt" aria-labelledby="tl-amen">
          <div className="tl-wrap">
            <Eyebrow>{amenities.eyebrow}</Eyebrow>
            <h2 id="tl-amen" className="tl-h2">{amenities.h2}</h2>
            {amenities.paragraphs.map((p) => <p key={p} className="tl-body tl-narrow">{p}</p>)}
            <div className="tl-amen-grid">
              {amenities.groups.map((g) => (
                <details key={g.h3} className="tl-acc tl-amen-card" open>
                  <summary><h3 className="tl-h3">{g.h3}</h3></summary>
                  <figure className="tl-figure">
                    <Picture src={g.image.src} alt={g.image.alt} width="1920" height="1080" sizes="(max-width: 900px) 100vw, 33vw" />
                  </figure>
                  <ul className="tl-ticks">
                    {g.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ARCHITECTURE */}
        <section className="tl-section" aria-labelledby="tl-arch">
          <div className="tl-wrap tl-split">
            <figure className="tl-figure tl-figure-tall">
              <Picture src={architecture.image} alt={architecture.imageAlt} width="1920" height="1080" sizes="(max-width: 900px) 100vw, 50vw" />
            </figure>
            <div>
              <Eyebrow>{architecture.eyebrow}</Eyebrow>
              <h2 id="tl-arch" className="tl-h2">{architecture.h2}</h2>
              {architecture.paragraphs.map((p) => <p key={p} className="tl-body">{p}</p>)}
              <dl className="tl-principles">
                {architecture.principles.map((pr) => (
                  <div key={pr.name}>
                    <dt>{pr.name}</dt>
                    <dd>{pr.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="tl-section tl-alt" aria-labelledby="tl-gallery">
          <div className="tl-wrap">
            <h2 id="tl-gallery" className="tl-h2">{gallery.h2}</h2>
            {gallery.paragraphs.map((p) => <p key={p} className="tl-body tl-narrow">{p}</p>)}
            <div className="tl-gallery">
              {gallery.images.map((img) => (
                <figure key={img.src} className="tl-figure">
                  <Picture src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                  <figcaption>{img.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATION MAP */}
        <section className="tl-section" aria-labelledby="tl-map">
          <div className="tl-wrap">
            <h2 id="tl-map" className="tl-h2">{locationMap.h2}</h2>
            <div className="tl-map-grid">
              <div className="tl-map-frame">
                <iframe
                  title={locationMap.caption}
                  src={locationMap.embedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <figure className="tl-figure tl-map-art">
                <Picture src={locationMap.image} alt={locationMap.imageAlt} width="1920" height="2384" sizes="(max-width: 900px) 100vw, 40vw" />
              </figure>
            </div>
            <a
              href={locationMap.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tl-btn tl-btn-solid tl-directions"
              onClick={() => analytics.trackButtonClick(locationMap.directionsLabel, 'Tribhuja SEO Page')}
            >
              {locationMap.directionsLabel} ↗
            </a>
          </div>
        </section>

        {/* FAQS */}
        <section className="tl-section tl-alt" aria-labelledby="tl-faq">
          <div className="tl-wrap tl-faq-wrap">
            <h2 id="tl-faq" className="tl-h2">{faqs.h2}</h2>
            <div className="tl-accordions">
              {faqs.items.map((f) => (
                <details key={f.q} className="tl-acc">
                  <summary><h3 className="tl-h3">{f.q}</h3></summary>
                  <p className="tl-body">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BOOK A SITE VISIT */}
        <section id="book-site-visit" className="tl-section tl-visit" aria-labelledby="tl-visit">
          <div className="tl-wrap tl-split">
            <div>
              <h2 id="tl-visit" className="tl-h2">{siteVisit.h2}</h2>
              {siteVisit.paragraphs.map((p) => <p key={p} className="tl-body">{p}</p>)}
              <p className="tl-body">
                Prefer to talk? Call <a href="tel:+919000358004">+91 90003 58004</a>.
              </p>
            </div>
            <div className="tl-form-panel">
              <SiteVisitForm />
            </div>
          </div>
        </section>

        <div className="tl-section tl-related" role="navigation" aria-label={relatedLinks.h2}>
          <div className="tl-wrap">
            <p className="tl-eyebrow">{relatedLinks.h2}</p>
            <ul>
              {relatedLinks.links.map((l) => (
                <li key={l.href}><Link to={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <Footer
        onDownloadBrochure={() => openEnquiry('brochure')}
        onDownloadPriceSheet={() => openEnquiry('price_sheet')}
        onDownloadPaymentPlan={() => openEnquiry('payment_plan')}
        onSiteVisit={() => openEnquiry('site_visit')}
      />

      <EnquiryForm
        isOpen={enquiry.open}
        type={enquiry.type}
        onClose={() => setEnquiry((e) => ({ ...e, open: false }))}
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
};

export default TribhujaLanding;
