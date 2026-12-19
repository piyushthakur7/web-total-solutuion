<<<<<<< HEAD
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, BedDouble, Blocks, Building2, Check, CheckCheck, Gauge, Globe2, GraduationCap, HeartPulse, House, Layers3, LayoutTemplate, MessageCircle, MonitorSmartphone, MousePointer2, Phone, Ruler, Search, ShieldCheck, ShoppingBag } from 'lucide-react';
import { ADS_CTA, ADS_FAQS, ADS_WHATSAPP, ADS_WEBSITE_TYPES } from '../../adsLanding';
import { PHONE_DISPLAY, PHONE_HREF, STUDIO_STATS, WEBSITE_STARTING_PRICE, LANDING_PAGE_PACKAGE, STARTUP_GROWTH_PACKAGE, CUSTOM_PRODUCT_PACKAGE, SUPPORT_PERIOD, SUPPORT_TERM, revisionLabel } from '../../siteContent';
=======
import { getPricingMarket } from '../../pricing.server';
import { formatPackagePrice, pricingCurrency, websitePackagesForMarket } from '../../pricing';
import PricingMarketSwitch from '../PricingMarket';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, BedDouble, Blocks, Building2, Check, CheckCheck, Gauge, Globe2, GraduationCap, HeartPulse, House, Layers3, LayoutTemplate, MessageCircle, MonitorSmartphone, MousePointer2, Phone, Ruler, Search, ShieldCheck, ShoppingBag } from 'lucide-react';
import { ADS_CTA, adsFaqs, ADS_WHATSAPP, ADS_WEBSITE_TYPES } from '../../adsLanding';
import { PHONE_DISPLAY, PHONE_HREF, STUDIO_STATS, INDIA_DOMAIN_HOSTING_TERM, SUPPORT_TERM, revisionLabel } from '../../siteContent';
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
import { WORK_CASE_STUDIES } from '../../work';
import CampaignForm from './CampaignForm';
import WhatsAppIcon from '../WhatsAppIcon';
import { CampaignHeader, CampaignFooter } from './CampaignChrome';
import styles from './campaign.module.css';

const features = [
  { icon: LayoutTemplate, title: 'A website that looks good', text: 'Show customers what you do and the services you offer.' },
  { icon: MonitorSmartphone, title: 'Works on phones and computers', text: 'Your website is easy to use on a phone, tablet or computer.' },
  { icon: Search, title: 'Set up for Google', text: 'Clear page titles and headings help Google understand what your website is about.' },
  { icon: MessageCircle, title: 'Chat on WhatsApp', text: 'Customers can tap a button to message your business on WhatsApp.' },
  { icon: Gauge, title: 'Pages that load quickly', text: 'We keep images and files small so your pages open quickly.' },
  { icon: MousePointer2, title: 'Easy to contact you', text: 'Simple buttons and forms help customers call you or send a message.' },
];
const process = [
  ['Tell us what you need', 'A conversation about your business, audience and website requirements.'],
  ['Agree the plan & quote', 'Pages, features, costs and the schedule, set out in writing.'],
  ['Review your design', 'See the proposed design and approve it before development.'],
  ['Build, test & refine', 'We develop the website and check layouts, links and forms.'],
  ['Launch with support', 'Go live, receive the handover and begin your agreed support period.'],
];
const proof = WORK_CASE_STUDIES.filter((work) => ['medara-labs', 'mechverses', 'faw-dubai'].includes(work.slug));
const industryIcons = [Building2, ShoppingBag, GraduationCap, House, Ruler, HeartPulse, BedDouble, Blocks];

function QuoteButton({ label = ADS_CTA, className = '' }: { label?: string; className?: string }) {
  return <a href="#quote" className={`${styles.primary} ${className}`}>{label}<ArrowUpRight size={18} aria-hidden="true" /></a>;
}

<<<<<<< HEAD
export default function CampaignPage({ preview }: { preview: boolean }) {
  const faqs = ADS_FAQS;
=======
export default async function CampaignPage({ preview }: { preview: boolean }) {
  const market = await getPricingMarket();
  const currency = pricingCurrency(market);
  const [starter, business, growth] = websitePackagesForMarket(market);
  const faqs = adsFaqs(market);
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
  return <div className={styles.page}>
    <CampaignHeader />
    <section className={styles.hero} aria-labelledby="campaign-title"><div className={`${styles.container} ${styles.heroGrid}`}>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}><span /> WEBSITE DESIGN & DEVELOPMENT</p>
        <h1 id="campaign-title">Your business deserves <span>a better website.</span></h1>
        <p className={styles.heroDescription}>Get a modern, mobile-friendly website that showcases your services, builds credibility and helps potential customers connect with your business.</p>
<<<<<<< HEAD
        <div className={styles.offer}><span className={styles.offerMark} aria-hidden="true"><Globe2 size={23} /></span><div><span>A PROFESSIONAL START, WITH A CLEAR QUOTE</span><p>Website packages from <strong>{WEBSITE_STARTING_PRICE}<span>*</span></strong></p></div></div>
=======
        <div className={styles.offer}><span className={styles.offerMark} aria-hidden="true"><Globe2 size={23} /></span><div><span>A PROFESSIONAL START, WITH A CLEAR QUOTE</span><p>Website packages from <strong>{formatPackagePrice(starter, market)} {currency}<span>*</span></strong></p></div></div>
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0
        <div className={styles.heroActions}><QuoteButton /><a className={styles.secondary} href={ADS_WHATSAPP} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-5" /> WhatsApp Us</a></div>
        <p className={styles.offerNote}>*We confirm the final price after reviewing your scope. Taxes and third-party costs are itemised separately.</p>
        <div className={styles.heroReassurance}><span><Check size={15} /> Free consultation</span><span><Check size={15} /> Written quote first</span><span><Check size={15} /> You own your website</span></div>
      </div>
      <div className={styles.heroShowcase}>
        <div className={styles.showcaseHeading}><span>GOOD DESIGN MAKES A DIFFERENCE.</span><span>01 / DESIGN</span></div>
        <div className={styles.heroArtwork}>
        <Image
          src="/images/hero/flowpay-landing-page.png"
          alt="FlowPay payment landing page with orange payment cards and the headline Payments that feel effortless"
          width={1586}
          height={992}
          sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1100px) 48vw, 680px"
          priority
          className={styles.heroArtworkImage}
        />
        </div>
        <div className={styles.showcaseBadge}><span><MonitorSmartphone size={23} strokeWidth={1.6} aria-hidden="true" /></span><div><strong>Made for every screen.</strong><p>A considered experience, at every size.</p></div><Check size={17} aria-hidden="true" /></div>
        <p className={styles.showcaseCaption}>FlowPay · Design reference</p>
      </div>
    </div>
      <ul className={`${styles.container} ${styles.offerHighlights}`} aria-label="Website package highlights">
        <li><LayoutTemplate size={21} strokeWidth={1.6} aria-hidden="true" /><span>A custom website, built for you</span></li>
        <li><MousePointer2 size={21} strokeWidth={1.6} aria-hidden="true" /><span>Turn visitors into enquiries</span></li>
        <li><ShieldCheck size={21} strokeWidth={1.6} aria-hidden="true" /><span>Your website. You own it.</span></li>
        <li><MessageCircle size={21} strokeWidth={1.6} aria-hidden="true" /><span>{SUPPORT_PERIOD} of support included</span></li>
      </ul>
    </section>

    <section className={styles.trust} aria-label="About our studio"><div className={styles.container}><p>A small studio.<br /><strong>A proven body of work.</strong></p>{STUDIO_STATS.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}<a href="#work">See the work <ArrowDown size={17} /></a></div></section>

    <section className={`${styles.section} ${styles.container}`} aria-labelledby="features-title"><div className={styles.sectionHeading}><div><p className={styles.kicker}>MADE FOR YOUR BUSINESS</p><h2 id="features-title">Everything your business<br className={styles.desktopBreak} /> needs to go online.</h2></div><p>Help customers understand what you do, see your services and get in touch with you.</p></div>
      <div className={styles.featureGrid}>{features.map(({ icon: Icon, title, text }, i) => <article className={styles.feature} key={title}><div className={styles.featureTop}><Icon size={23} strokeWidth={1.5} aria-hidden="true" /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div><p className={styles.scopeNote}>Your written quote lists the features included in your website.</p>
    </section>

    <section className={styles.industries}><div className={styles.container}><div><p className={styles.kicker}>A WEBSITE THAT FITS</p><h2>Different businesses.<br />The same attention to detail.</h2><p>From your first business website to a custom build, we start with what your customers need.</p></div><ul>{ADS_WEBSITE_TYPES.map((type, i) => { const Icon = industryIcons[i]; return <li key={type}><Icon size={20} strokeWidth={1.5} aria-hidden="true" />{type}</li>; })}</ul></div></section>

    <section id="work" className={`${styles.section} ${styles.container}`} aria-labelledby="work-title"><div className={styles.sectionHeading}><div><p className={styles.kicker}>REAL BUSINESSES. REAL WEBSITES.</p><h2 id="work-title">Explore our website<br />design work.</h2></div><p>A few projects from our studio. Open the live websites and see the work for yourself.</p></div><div className={styles.workGrid}>{proof.map((work) => <a href={work.websiteUrl} target="_blank" rel="noopener noreferrer" className={styles.workCard} key={work.slug}><div className={styles.workImage}><Image src={work.cover.src} alt={work.cover.alt} width={1440} height={1000} sizes="(max-width: 760px) 90vw, 32vw" loading="lazy" /></div><div className={styles.workInfo}><div><p>{work.category}</p><h3>{work.name}</h3></div><ArrowUpRight size={22} aria-hidden="true" /></div><p className={styles.workSummary}>{work.summary}</p><span className={styles.liveLink}>Visit {work.websiteLabel} <ArrowUpRight size={14} /></span></a>)}</div><p className={styles.scopeNote}>Portfolio examples illustrate our wider work. Your written quote confirms which features and pages are included.</p></section>

    <section id="packages" className={styles.pricing} aria-labelledby="pricing-title"><div className={styles.container}><div className={styles.sectionHeading}><div><p className={styles.kicker}>START WITH A CLEAR QUOTE</p><h2 id="pricing-title">A clear starting point.<br />Room for what’s next.</h2></div><p>Know what you’re getting before the project begins. No vague “everything included” promises.</p></div><div className={styles.pricingGrid}>
<<<<<<< HEAD
      <article className={styles.starter}><p className={styles.packageTag}>YOUR FIRST STEP ONLINE</p><h3>{LANDING_PAGE_PACKAGE.name}</h3><p className={styles.packageIntro}>{LANDING_PAGE_PACKAGE.scope}</p><p className={styles.price}><span>Starting at</span>{WEBSITE_STARTING_PRICE}<span>Final quote after scope review</span></p><QuoteButton /><p className={styles.pricingSmall}>Your requirements decide the final scope and price.</p><div className={styles.packageFeatures}>{[...LANDING_PAGE_PACKAGE.includes, revisionLabel(LANDING_PAGE_PACKAGE), SUPPORT_TERM].map((item) => <p key={item}><CheckCheck size={17} /> {item}</p>)}</div></article>
      <article className={styles.customPackage}><Layers3 size={29} strokeWidth={1.5} aria-hidden="true" /><h3>Need something more?</h3><p>The {STARTUP_GROWTH_PACKAGE.name} and {CUSTOM_PRODUCT_PACKAGE.name} also start at {WEBSITE_STARTING_PRICE}.</p><ul><li><Check size={16} /> E-commerce & online payments</li><li><Check size={16} /> Custom features & integrations</li><li><Check size={16} /> Larger sites & website redesigns</li></ul><QuoteButton label="Get My Website Quote" className={styles.customButton} /><span>Final quote after scope review. Online stores and applications are quoted separately.</span></article>
    </div><div className={styles.terms}><div><ShieldCheck size={22} /><h3>What your written quote will confirm</h3><p>The starting price is an invitation to scope your project. These details are agreed before you commit.</p></div><dl><div><dt>Pages & features</dt><dd>Exact page count, included features and content responsibilities.</dd></div><div><dt>Revisions & delivery</dt><dd>{revisionLabel(LANDING_PAGE_PACKAGE)} for the Landing Page Sprint; delivery agreed after scope review.</dd></div><div><dt>Domain & hosting</dt><dd>Provider charges, account ownership and renewal costs itemised separately.</dd></div><div><dt>Support, taxes & recurring costs</dt><dd>{SUPPORT_TERM} included. Optional care plans, applicable taxes and ongoing fees stated in writing.</dd></div></dl></div></div></section>
=======
      <article className={styles.starter}><p className={styles.packageTag}>YOUR FIRST STEP ONLINE</p><h3>{starter.name}</h3><p className={styles.packageIntro}>{starter.scope}</p><p className={styles.price}><span>Starting at</span>{formatPackagePrice(starter, market)}<span>{currency} &middot; final quote after scope review</span></p><QuoteButton /><p className={styles.pricingSmall}>Your requirements decide the final scope and price.</p><div className={styles.packageFeatures}>{[...starter.includes, revisionLabel(starter), SUPPORT_TERM].map((item) => <p key={item}><CheckCheck size={17} /> {item}</p>)}</div></article>
      <article className={styles.customPackage}><Layers3 size={29} strokeWidth={1.5} aria-hidden="true" /><h3>Need something more?</h3><p>{business.name} from {formatPackagePrice(business, market)} {currency}. {growth.name} from {formatPackagePrice(growth, market)} {currency}.</p><ul>{market === 'india' ? <><li><Check size={16} /> {business.scope}</li><li><Check size={16} /> {growth.scope}</li><li><Check size={16} /> Custom projects receive a written quote after we discuss the scope.</li></> : <><li><Check size={16} /> E-commerce & online payments</li><li><Check size={16} /> Custom features & integrations</li><li><Check size={16} /> Larger sites & website redesigns</li></>}</ul><QuoteButton label="Get My Website Quote" className={styles.customButton} /><span>Final quote after scope review. Online stores and applications are quoted separately.</span></article>
    </div><div className={styles.terms}><div><ShieldCheck size={22} /><h3>What your written quote will confirm</h3><p>The starting price is an invitation to scope your project. These details are agreed before you commit.</p></div><dl><div><dt>Pages & features</dt><dd>Exact page count, included features and content responsibilities.</dd></div><div><dt>Revisions & delivery</dt><dd>{revisionLabel(starter)} for the {starter.name}; delivery agreed after scope review.</dd></div><div><dt>Domain & hosting</dt><dd>{market === 'india' ? INDIA_DOMAIN_HOSTING_TERM : 'Provider charges, account ownership and renewal costs itemised separately.'}</dd></div><div><dt>Support, taxes & recurring costs</dt><dd>{SUPPORT_TERM} included. Optional care plans, applicable taxes and ongoing fees stated in writing.</dd></div></dl></div></div></section>
>>>>>>> 975926e32cf2b95e321fb0a597130c2d840e15d0

    <section className={`${styles.section} ${styles.container}`} aria-labelledby="partner-title"><div className={styles.partner}><div><p className={styles.kicker}>A PARTNER, FROM START TO LAUNCH</p><h2 id="partner-title">A website partner focused<br />on your business goals.</h2><p>We work through the requirements with you, show the design before we build, and keep the next step clear.</p><a href="#quote" className={styles.textLink}>Tell us about your business <ArrowUpRight size={17} /></a></div><div className={styles.commitments}>{[['Built for your requirements', 'A scope based on your services, audience and goals.'], ['Clear communication', 'Direct discussions and shared previews throughout the project.'], ['Your website, your ownership', 'Domain, hosting account, content and delivered source code belong to you.'], ['Support agreed up front', 'Know the support period and ongoing options before work begins.']].map(([title, text]) => <div key={title}><Check size={18} /><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div>
      <div className={styles.processHeading}><p className={styles.kicker}>NO GUESSWORK ABOUT WHAT’S NEXT</p><h2>From idea to website launch.</h2></div><ol className={styles.process}>{process.map(([title, text], i) => <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </section>

    <section id="quote" className={styles.quote} aria-labelledby="quote-title"><div className={`${styles.container} ${styles.quoteGrid}`}><div className={styles.quoteCopy}><p className={styles.kicker}>LET’S TALK ABOUT YOUR WEBSITE</p><h2 id="quote-title">Let’s build your<br />business website.</h2><p>Tell us about your business and requirements. Our team will contact you to discuss the next steps.</p><ol><li><span>01</span>Share a few details about your project.</li><li><span>02</span>Hear from us within one working day.</li><li><span>03</span>Get a clear scope and a written quote.</li></ol><div className={styles.quoteContact}><p>Prefer a conversation?</p><a href={PHONE_HREF}><Phone size={17} /> {PHONE_DISPLAY}</a><a href={ADS_WHATSAPP} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-5" /> Chat on WhatsApp <ArrowUpRight size={16} /></a></div></div><div className={styles.formCard}><p className={styles.formKicker}>YOUR NEXT STEP STARTS HERE</p><h3>Tell us what you have in mind.</h3><CampaignForm preview={preview} /></div></div></section>

    <section className={`${styles.section} ${styles.container} ${styles.faq}`} aria-labelledby="faq-title"><div><p className={styles.kicker}>A FEW THINGS YOU MIGHT BE WONDERING</p><h2 id="faq-title">Good questions.<br />Clear answers.</h2><p>Still have a question? <a href={ADS_WHATSAPP} target="_blank" rel="noopener noreferrer">Let’s talk.</a></p></div><div className={styles.faqRows}>{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div></section>

    <section className={styles.finalCta}><div className={styles.container}><p className={styles.kicker}>YOUR NEXT CHAPTER STARTS ONLINE</p><h2>Ready to take your<br />business online?</h2><p>Let’s turn your requirements into a website plan.</p><div><QuoteButton /><a className={styles.secondary} href={ADS_WHATSAPP} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-5" /> Chat on WhatsApp</a><a className={styles.callNow} href={PHONE_HREF}><Phone size={16} /> Call now</a></div></div></section>
    <CampaignFooter />
    <div className={styles.mobileBar}><a href={PHONE_HREF} aria-label="Call Web Total Solution"><Phone size={19} /> Call</a><a href={ADS_WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp"><WhatsAppIcon className="size-5" /> WhatsApp</a><QuoteButton /></div>
  </div>;
}
