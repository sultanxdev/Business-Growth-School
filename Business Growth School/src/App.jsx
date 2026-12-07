import { useState } from "react";
import {
  MapPin, Search, Globe, Megaphone, Target, Share2, MessageCircle,
  Mail, Handshake, Phone, Menu, X, ChevronDown, ArrowUpRight, ArrowRight,
  Layers, Briefcase, ShieldCheck, MessagesSquare, TrendingUp, ArrowUp,
  CheckCircle2, Store, Stethoscope, ShoppingBag, GraduationCap, Headphones,
  Clock, Sparkles,
} from "lucide-react";
import "./App.css";

const PHONE_DISPLAY = "+91 82982 35995";
const PHONE_WA = "918298235995";

const services = [
  { icon: MapPin, title: "Google Business Profile Management", text: "Create, set up and optimize your Google Business Profile to help customers discover your business through Google Search and Maps." },
  { icon: Search, title: "Search Engine Optimization (SEO)", text: "Improve your website's search visibility and help potential customers discover your services through search engines." },
  { icon: Globe, title: "Website Development", text: "Professional business websites, e-commerce websites and landing pages designed to present your business online." },
  { icon: Megaphone, title: "Facebook & Instagram Advertising", text: "Reach relevant audiences and promote your products or services through targeted Meta advertising campaigns." },
  { icon: Target, title: "Google Ads", text: "Promote your business through Google advertising campaigns designed around your business goals and target audience." },
  { icon: Share2, title: "Social Media & Content Marketing", text: "Strengthen your online presence through content marketing and social media promotion, including YouTube marketing." },
  { icon: MessageCircle, title: "WhatsApp Marketing", text: "Use WhatsApp as a channel to communicate with customers and promote your business." },
  { icon: Mail, title: "LinkedIn & Email Marketing", text: "Reach professional audiences and communicate with potential customers through LinkedIn and email campaigns." },
  { icon: Handshake, title: "Affiliate & Call Marketing", text: "Explore additional marketing channels to support business promotion and customer outreach." },
];

const highlights = [
  { icon: Layers, title: "9+ Digital Services", text: "Websites, SEO, Google Business Profile & paid ads under one roof." },
  { icon: MapPin, title: "Local & Pan-India Reach", text: "Based in Kalyan, Mumbai, supporting growing local and regional brands." },
  { icon: Clock, title: "Clear Scope & Timelines", text: "Understand deliverables, process and budget clearly before starting." },
  { icon: Headphones, title: "Direct Team Support", text: "Quick communication with our team via phone and WhatsApp." },
];

const focus = [
  "Strengthening your business's online presence.",
  "Making your products and services easier to discover.",
  "Building professional business websites.",
  "Reaching relevant audiences through digital advertising.",
  "Supporting your business's digital marketing activities.",
];

const industries = [
  {
    icon: Store,
    title: "Local Shops & Showrooms",
    text: "Attract nearby customers searching on Google Maps and turn local searches into store visits and calls.",
    tags: ["Google Business Profile", "Local SEO", "WhatsApp"],
  },
  {
    icon: Stethoscope,
    title: "Clinics, Salons & Services",
    text: "Build trust online with a clean website, verified business profile and direct appointment enquiries.",
    tags: ["Business Website", "Google Ads", "Call Marketing"],
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-Commerce Brands",
    text: "Showcase your product catalogue online and drive targeted traffic with Meta and Google shopping ads.",
    tags: ["E-Commerce Site", "Meta Ads", "Content Marketing"],
  },
  {
    icon: GraduationCap,
    title: "Institutes, Coaches & B2B",
    text: "Generate qualified leads through high-converting landing pages, LinkedIn outreach and email campaigns.",
    tags: ["Landing Pages", "LinkedIn", "Email Marketing"],
  },
];

const why = [
  { icon: Layers, title: "Multiple Digital Services", text: "Access different digital marketing services through one reliable service provider." },
  { icon: Briefcase, title: "Business-Focused Approach", text: "Our services are planned around your business requirements and practical objectives." },
  { icon: ShieldCheck, title: "Professional Online Presence", text: "Present your business credibly through modern websites and verified digital platforms." },
  { icon: MessagesSquare, title: "Clear Communication", text: "Understand the services, project scope and process thoroughly before starting." },
  { icon: TrendingUp, title: "Growth-Oriented Strategies", text: "Focus on improving online visibility, customer reach and sustainable digital presence." },
  { icon: Headphones, title: "Dedicated Team Support", text: "Stay connected directly via phone and WhatsApp for timely updates and guidance." },
];

const steps = [
  { num: "01", title: "Understand Your Business", text: "We learn about your business, services, audience and requirements." },
  { num: "02", title: "Plan the Right Solution", text: "We identify the relevant website or digital marketing services for your goals." },
  { num: "03", title: "Execute the Work", text: "We work on the agreed website, optimization or advertising activities." },
  { num: "04", title: "Review and Improve", text: "We review the work and make improvements according to the agreed scope." },
];

const packages = [
  {
    badge: "Starter Presence",
    title: "Digital Foundation",
    subtitle: "Ideal for local businesses establishing their online presence.",
    serviceValue: "Google Business Profile Management",
    items: [
      "Google Business Profile setup & optimization",
      "Business website or single-page landing site",
      "Mobile-friendly layout & WhatsApp enquiry link",
      "Basic on-page SEO structure",
    ],
  },
  {
    badge: "Most Popular",
    title: "Growth & Lead Generation",
    subtitle: "Designed for businesses ready to attract consistent customer enquiries.",
    serviceValue: "Facebook & Instagram Advertising",
    featured: true,
    items: [
      "Multi-page business website or dedicated landing page",
      "Search Engine Optimization (SEO) setup",
      "Facebook, Instagram or Google Ads campaign management",
      "Google Business Profile optimization & WhatsApp integration",
    ],
  },
  {
    badge: "Full-Funnel",
    title: "Custom Growth Plan",
    subtitle: "Tailored multi-channel marketing for expanding brands and e-commerce.",
    serviceValue: "Website Development",
    items: [
      "Custom business or e-commerce website development",
      "Multi-channel Meta, Google & YouTube promotion",
      "Social media, LinkedIn & email marketing support",
      "Ongoing review and campaign optimization",
    ],
  },
];

// Optional: add your own real photo for any card, e.g. { title: "Landing Pages", img: "/images/landing.jpg" }
// Without "img", the card shows a built-in illustration (works offline, no external images needed).
const work = [
  { title: "Business Website Development", cat: "Web Design", desc: "Clean, mobile-responsive company websites structured for trust and customer enquiries.", art: "website" },
  { title: "E-Commerce Websites", cat: "Online Store", desc: "Organized product catalogues with smooth browsing and direct enquiry or checkout flows.", art: "shop" },
  { title: "Landing Pages", cat: "Lead Capture", desc: "Focused campaign pages built to convert ad clicks into WhatsApp messages and calls.", art: "landing" },
  { title: "Google Business Profile Projects", cat: "Local Visibility", desc: "Complete profile setup, category tuning and local search optimization on Google Maps.", art: "map" },
  { title: "Digital Advertising Campaigns", cat: "Paid Media", desc: "Targeted Google Ads and Meta campaigns tailored to your service area and budget.", art: "ads" },
  { title: "Social Media Marketing", cat: "Brand Reach", desc: "Consistent visual content and promotional campaigns across Instagram, Facebook and YouTube.", art: "social" },
];

const W = "#fff", B = "#1266C5", Y = "#FFC928", O = "#F28C18", N = "#0B1F46";
const Browser = ({ children }) => (
  <>
    <rect x="50" y="40" width="300" height="220" rx="16" fill={W} />
    <path d="M50 56a16 16 0 0 1 16-16h268a16 16 0 0 1 16 16v14H50z" fill={B} />
    <circle cx="68" cy="55" r="4" fill={Y} /><circle cx="82" cy="55" r="4" fill={O} /><circle cx="96" cy="55" r="4" fill={W} />
    {children}
  </>
);
const arts = {
  website: (<Browser>
    <rect x="70" y="86" width="140" height="14" rx="7" fill={N} /><rect x="70" y="110" width="110" height="8" rx="4" fill={B} opacity=".4" />
    <rect x="70" y="124" width="90" height="8" rx="4" fill={B} opacity=".4" /><rect x="70" y="146" width="64" height="24" rx="12" fill={O} />
    <rect x="230" y="86" width="100" height="84" rx="10" fill={B} /><path d="M240 160l22-26 18 16 22-30 18 40z" fill={Y} />
    <rect x="70" y="190" width="80" height="54" rx="8" fill={N} opacity=".12" /><rect x="160" y="190" width="80" height="54" rx="8" fill={N} opacity=".12" /><rect x="250" y="190" width="80" height="54" rx="8" fill={N} opacity=".12" />
  </Browser>),
  shop: (<Browser>
    {[0, 1, 2].map((i) => (<g key={i}><rect x={70 + i * 90} y="88" width="76" height="86" rx="10" fill={N} opacity=".1" />
      <circle cx={108 + i * 90} cy="124" r="20" fill={i === 1 ? Y : B} /><rect x={78 + i * 90} y="152" width="40" height="7" rx="3.5" fill={N} />
      <rect x={70 + i * 90} y="182" width="76" height="22" rx="11" fill={O} /></g>))}
    <path d="M70 222h40l10-14h-50z" fill="none" /><circle cx="318" cy="232" r="14" fill={Y} /><path d="M310 226h5l3 10h10l3-7h-17" stroke={N} strokeWidth="2.5" fill="none" strokeLinecap="round" />
  </Browser>),
  landing: (<Browser>
    <rect x="130" y="84" width="140" height="16" rx="8" fill={N} /><rect x="150" y="108" width="100" height="8" rx="4" fill={B} opacity=".4" />
    <rect x="160" y="128" width="80" height="28" rx="14" fill={O} />
    {[0, 1, 2].map((i) => (<g key={i}><circle cx={110 + i * 90} cy="198" r="16" fill={i === 1 ? Y : B} /><rect x={86 + i * 90} y="224" width="48" height="7" rx="3.5" fill={N} opacity=".3" /></g>))}
  </Browser>),
  map: (<>
    <rect x="50" y="40" width="300" height="220" rx="16" fill={W} />
    <path d="M50 150c60-40 100 30 160-10s90-20 140-10v130H66a16 16 0 0 1-16-16z" fill={B} opacity=".15" />
    <path d="M110 40v220M220 40v220M50 110h300M50 190h300" stroke={B} strokeWidth="2" opacity=".2" />
    <path d="M200 70a42 42 0 0 0-42 42c0 32 42 78 42 78s42-46 42-78a42 42 0 0 0-42-42z" fill={O} /><circle cx="200" cy="112" r="16" fill={W} />
    <rect x="236" y="196" width="96" height="40" rx="10" fill={N} />
    {[0, 1, 2, 3, 4].map((i) => (<path key={i} d={`M${248 + i * 16} 206l3 6h6l-5 4 2 7-6-4-6 4 2-7-5-4h6z`} fill={Y} />))}
  </>),
  ads: (<>
    <rect x="50" y="40" width="300" height="220" rx="16" fill={W} />
    {[50, 85, 70, 120, 150].map((h, i) => (<rect key={i} x={80 + i * 52} y={230 - h} width="34" height={h} rx="6" fill={i === 4 ? Y : B} />))}
    <path d="M84 150c50-10 80-40 120-60s70-20 100-40" stroke={O} strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M286 44l28 4-12 24z" fill={O} />
  </>),
  social: (<>
    <rect x="130" y="30" width="140" height="240" rx="24" fill={W} />
    <rect x="170" y="40" width="60" height="8" rx="4" fill={N} opacity=".2" />
    <rect x="146" y="62" width="108" height="94" rx="12" fill={B} /><circle cx="200" cy="109" r="20" fill={Y} /><path d="M193 100l16 9-16 9z" fill={N} />
    <path d="M152 186c0-8 12-10 14 0 2-10 14-8 14 0 0 10-14 18-14 18s-14-8-14-18z" fill={O} />
    <rect x="196" y="182" width="52" height="8" rx="4" fill={N} opacity=".3" /><rect x="196" y="198" width="36" height="8" rx="4" fill={N} opacity=".2" />
    <circle cx="80" cy="90" r="22" fill={O} /><path d="M72 90h16M80 82v16" stroke={W} strokeWidth="3" strokeLinecap="round" />
    <circle cx="322" cy="200" r="24" fill={Y} /><path d="M312 200l8 8 14-16" stroke={N} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>),
};

const faqs = [
  ["What services does Business Growth School provide?", "We provide website development, Google Business Profile setup and optimization, SEO, Facebook and Instagram Ads, Google Ads, WhatsApp marketing, LinkedIn and email marketing, and related digital growth services."],
  ["Can you build a website for my business?", "Yes. We offer business website development, e-commerce website development and landing page services. Contact us to discuss your requirements."],
  ["Do you provide Google Business Profile services?", "Yes. Our services include Google Business Profile creation, setup and optimization to help customers find your business on Google Search and Maps."],
  ["Do you manage Facebook and Instagram advertising?", "Yes. We provide Facebook and Instagram advertising services. Campaign scope and advertising budget are discussed and agreed upon before starting."],
  ["Do you work with businesses outside Kalyan and Mumbai?", "Yes. While our office is based in Kalyan, Mumbai, Maharashtra, we support businesses across Mumbai, Maharashtra and other regions remotely via phone and WhatsApp."],
  ["How long does it take to launch a website or campaign?", "Timelines depend on the service scope—a landing page or Google Business Profile setup is typically faster than a full multi-page or e-commerce website. We share an estimated schedule after understanding your requirements."],
  ["How can I get started?", "Call or WhatsApp our team, or submit the enquiry form below. Share your business requirements and the service you are interested in."],
  ["How much do your services cost?", "Pricing depends on the selected service and project requirements. Contact us for a tailored quotation with clear scope before you commit."],
];

const nav = [
  ["Home", "home"],
  ["Services", "services"],
  ["About Us", "about"],
  ["Our Work", "work"],
  ["Packages", "packages"],
  ["FAQ", "faq"],
];

const heroBars = [
  { label: "GBP", h: 32 },
  { label: "SEO", h: 46 },
  { label: "Web", h: 60 },
  { label: "Social", h: 74 },
  { label: "Ads", h: 92 },
];

function Heading({ eyebrow, title, text, center }) {
  return (
    <div className={`head ${center ? "center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}

export default function BusinessGrowthSchool() {
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", business: "", phone: "", service: "", message: "" });

  const set = (k) => (e) => {
    setSent(false);
    setForm({ ...form, [k]: e.target.value });
  };

  const chooseService = (serviceName) => {
    setForm((prev) => ({ ...prev, service: serviceName }));
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const submit = (e) => {
    e.preventDefault();
    const msg = `Hello Business Growth School,%0A%0AName: ${encodeURIComponent(form.name)}%0ABusiness: ${encodeURIComponent(form.business)}%0APhone: ${encodeURIComponent(form.phone)}%0AService: ${encodeURIComponent(form.service)}%0AMessage: ${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/${PHONE_WA}?text=${msg}`, "_blank", "noopener");
    setSent(true);
  };

  const go = () => setMenu(false);

  return (
    <div className="bgs" id="home">
      <header className="hdr">
        <div className="wrap">
          <a href="#home" className="brand">
            <span className="mark"><TrendingUp size={19} /></span>
            Business Growth School
          </a>
          <nav className="links" aria-label="Main">
            {nav.map(([l, id]) => (
              <a key={id} href={`#${id}`}>{l}</a>
            ))}
          </nav>
          <div className="hdr-actions">
            <a href={`tel:+${PHONE_WA}`} className="hdr-phone">
              <Phone size={15} /> {PHONE_DISPLAY}
            </a>
            <a href="#contact" className="btn primary">Talk to Our Team</a>
          </div>
          <button
            className="burger"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle menu"
            aria-expanded={menu}
          >
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menu && (
          <nav className="drawer" aria-label="Mobile">
            {nav.map(([l, id]) => (
              <a key={id} href={`#${id}`} onClick={go}>{l}</a>
            ))}
            <div className="drawer-cta">
              <a href="#contact" className="btn primary" onClick={go}>Talk to Our Team</a>
              <a href={`https://wa.me/${PHONE_WA}`} target="_blank" rel="noopener noreferrer" className="btn ghost" onClick={go}>
                <MessageCircle size={17} /> Chat on WhatsApp
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Digital Marketing &amp; Business Growth Services</span>
              <h1>
                Grow Your Business with <span className="hl">Smarter Digital Marketing.</span>
              </h1>
              <p className="sub">
                Establish a strong online presence, attract more potential customers and grow your business with custom websites, SEO, Google Business Profile optimization and targeted digital advertising.
              </p>
              <ul className="hero-points">
                <li><CheckCircle2 size={16} /> Websites &amp; Landing Pages</li>
                <li><CheckCircle2 size={16} /> Google Business &amp; SEO</li>
                <li><CheckCircle2 size={16} /> Meta &amp; Google Ads</li>
              </ul>
              <div className="cta-row">
                <a href="#services" className="btn primary">
                  Explore Our Services <ArrowRight size={17} />
                </a>
                <a href="#contact" className="btn ghost">Talk to Our Team</a>
              </div>
              <div className="hero-meta">
                <span><MapPin size={16} /> Kalyan, Mumbai, Maharashtra</span>
                <span><Phone size={16} /> {PHONE_DISPLAY}</span>
              </div>
            </div>

            <div className="hero-visual" aria-hidden="true">
              <div className="growth">
                <div className="growth-top">
                  <span className="growth-pill"><i /> Digital Growth Channels</span>
                  <span className="growth-trend"><ArrowUpRight size={14} /> Learn · Apply · Grow</span>
                </div>
                <div className="growth-chart">
                  <div className="bars">
                    {heroBars.map((b) => (
                      <div className="bar-col" key={b.label}>
                        <span className="bar-fill" style={{ height: `${b.h}%` }} />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="growth-labels">
                  {heroBars.map((b) => (
                    <span key={b.label}>{b.label}</span>
                  ))}
                </div>
                <div className="growth-metrics">
                  <div className="growth-metric">
                    <strong>Websites</strong>
                    <span>Built for trust</span>
                  </div>
                  <div className="growth-metric">
                    <strong>Visibility</strong>
                    <span>Search &amp; Maps</span>
                  </div>
                  <div className="growth-metric">
                    <strong>Enquiries</strong>
                    <span>Targeted ads</span>
                  </div>
                </div>
                <div className="cap">
                  <span>Website · Visibility · Leads</span>
                  <b>Digital Skills for a Bigger Business</b>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="strip" aria-label="Key Highlights">
          <div className="wrap strip-grid">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div className="strip-item" key={title}>
                <div className="strip-ico"><Icon size={20} /></div>
                <div>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="sec soft">
          <div className="wrap">
            <Heading
              center
              eyebrow="Our Services"
              title="Everything Your Business Needs to Grow Online"
              text="From building your business website to reaching potential customers through digital advertising, we provide practical digital marketing services to support your business growth."
            />
            <div className="grid g3">
              {services.map(({ icon: Icon, title, text }) => (
                <article className="card" key={title}>
                  <div className="ico"><Icon size={24} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <button
                    type="button"
                    className="card-link"
                    onClick={() => chooseService(title)}
                  >
                    Enquire about this <ArrowRight size={15} />
                  </button>
                </article>
              ))}
            </div>
            <div className="cta-c">
              <a href="#contact" className="btn primary">Discuss Your Marketing Requirements</a>
            </div>
          </div>
        </section>

        <section id="about" className="sec white">
          <div className="wrap about">
            <div className="about-copy">
              <span className="eyebrow">About Us</span>
              <h2>Helping Businesses Build a Stronger Digital Presence</h2>
              <p style={{ marginTop: 20 }}>
                Business Growth School is a digital marketing and business growth service provider based in Kalyan, Mumbai, Maharashtra.
              </p>
              <p>
                We help businesses improve their online presence, showcase their services professionally and reach potential customers through digital platforms.
              </p>
              <p>
                Our services cover website development, search engine optimization, Google Business Profile management, social media marketing and online advertising.
              </p>
              <p>
                We believe that every business should have the opportunity to build a professional digital presence and connect with more customers.
              </p>
              <div className="about-badge">
                <MapPin size={18} />
                <span>Mohan Tribeca, Khadakpada, Kalyan (W), Mumbai – 421301</span>
              </div>
            </div>
            <div className="focus">
              <h3>Our Core Focus</h3>
              <ul>
                {focus.map((f) => (
                  <li key={f}>
                    <CheckCircle2 size={18} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="who-we-help" className="sec soft">
          <div className="wrap">
            <Heading
              center
              eyebrow="Who We Help"
              title="Tailored Support for Different Business Types"
              text="Whether you serve local walk-in customers or sell online across regions, we match the right digital channels to how your customers find and buy from you."
            />
            <div className="grid g4">
              {industries.map(({ icon: Icon, title, text, tags }) => (
                <article className="ind-card" key={title}>
                  <div className="ico"><Icon size={23} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="tag-row">
                    {tags.map((t) => (
                      <span className="tag-pill" key={t}>{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec white">
          <div className="wrap">
            <Heading
              center
              eyebrow="Why Choose Business Growth School?"
              title="Practical Digital Solutions for Your Business"
              text="Focused on clear communication, dependable execution and building a digital presence that supports real business enquiries."
            />
            <div className="grid g3">
              {why.map(({ icon: Icon, title, text }) => (
                <article className="card" key={title}>
                  <div className="ico"><Icon size={24} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec soft" id="process">
          <div className="wrap">
            <Heading
              center
              eyebrow="How We Work"
              title="A Simple Process to Get Started"
              text="From initial discussion to execution and review, we keep every step straightforward and transparent."
            />
            <div className="steps">
              {steps.map((s) => (
                <div className="step" key={s.title}>
                  <span className="step-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="sec white">
          <div className="wrap">
            <Heading
              center
              eyebrow="Our Work"
              title="Explore Our Capabilities"
              text="See the core digital assets and marketing campaigns we build to help businesses stand out online."
            />
            <div className="grid g3">
              {work.map((w) => (
                <div className="wk" key={w.title}>
                  <div className="pic">
                    {w.img ? (
                      <img src={w.img} alt={w.title} loading="lazy" />
                    ) : (
                      <svg viewBox="0 0 400 300" role="img" aria-label={w.title}>{arts[w.art]}</svg>
                    )}
                  </div>
                  <div className="cap">
                    <span className="wk-cat">{w.cat}</span>
                    <h3>{w.title}</h3>
                    <p className="wk-desc">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="cta-c">
              <a href="#contact" className="btn primary">Discuss Your Project</a>
            </div>
          </div>
        </section>

        <section id="packages" className="sec soft">
          <div className="wrap">
            <Heading
              center
              eyebrow="Ways to Work With Us"
              title="Flexible Engagement Options"
              text="Choose a starting point that fits your stage of growth, or contact us for a custom quotation."
            />
            <div className="grid g3">
              {packages.map((p) => (
                <div className={`pkg ${p.featured ? "featured" : ""}`} key={p.title}>
                  <span className="pkg-badge">{p.badge}</span>
                  <h3>{p.title}</h3>
                  <p className="pkg-sub">{p.subtitle}</p>
                  <ul className="pkg-list">
                    {p.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={17} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`btn ${p.featured ? "accent" : "primary"}`}
                    onClick={() => chooseService(p.serviceValue)}
                  >
                    Request a Quote <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec white" aria-label="Consultation Call to Action" style={{ paddingTop: 24, paddingBottom: 24 }}>
          <div className="wrap">
            <div className="banner">
              <div>
                <span className="eyebrow" style={{ color: "#FFC928", marginBottom: 10 }}>
                  <Sparkles size={14} /> Free Initial Discussion
                </span>
                <h2>Not sure which digital marketing service fits your business?</h2>
                <p>
                  Tell us about your business and goals. Our team will recommend the right mix of website, Google Business Profile, SEO or ad campaigns.
                </p>
              </div>
              <div className="banner-actions">
                <a
                  href={`https://wa.me/${PHONE_WA}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn accent"
                >
                  <MessageCircle size={18} /> WhatsApp Us
                </a>
                <a href={`tel:+${PHONE_WA}`} className="btn outline-light">
                  <Phone size={18} /> Call Now
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="sec white">
          <div className="wrap">
            <Heading
              center
              eyebrow="FAQ"
              title="Frequently Asked Questions"
              text="Answers to common questions about our services, process and how to get started."
            />
            <div className="faq">
              {faqs.map(([q, a], i) => (
                <div className={`q ${open === i ? "open" : ""}`} key={q}>
                  <button
                    type="button"
                    onClick={() => setOpen(open === i ? -1 : i)}
                    aria-expanded={open === i}
                  >
                    <span>{q}</span>
                    <ChevronDown size={22} />
                  </button>
                  {open === i && <p className="a">{a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="sec contact">
          <div className="wrap cgrid">
            <div>
              <span className="eyebrow" style={{ color: "#FFC928" }}>Contact Us</span>
              <h2>Let&apos;s Discuss Your Business Growth.</h2>
              <p className="lead" style={{ color: "#D5DDEE" }}>
                Looking to build your website, improve your online visibility or promote your business through digital marketing? Get in touch with Business Growth School.
              </p>
              <div className="info">
                <div className="info-card">
                  <Phone size={22} />
                  <div>
                    <h3>Phone / WhatsApp</h3>
                    <a href={`tel:+${PHONE_WA}`}>{PHONE_DISPLAY}</a>
                  </div>
                </div>
                <div className="info-card">
                  <MessageCircle size={22} />
                  <div>
                    <h3>Direct WhatsApp Chat</h3>
                    <a href={`https://wa.me/${PHONE_WA}`} target="_blank" rel="noopener noreferrer">
                      Message our team on WhatsApp
                    </a>
                  </div>
                </div>
                <div className="info-card">
                  <MapPin size={22} />
                  <div>
                    <h3>Business Address</h3>
                    <address>
                      805, Mohan Tribeca, Godrej Hill,<br />
                      Near Agrawal College, Khadakpada,<br />
                      Kalyan, Mumbai, Maharashtra – 421301, India.
                    </address>
                  </div>
                </div>
              </div>
            </div>

            <form className="form" onSubmit={submit}>
              <div className="form-row">
                <label htmlFor="contact-name">
                  Full Name
                  <input id="contact-name" name="name" required placeholder="Your name" value={form.name} onChange={set("name")} autoComplete="name" />
                </label>
                <label htmlFor="contact-business">
                  Business Name
                  <input id="contact-business" name="business" placeholder="Your business or brand" value={form.business} onChange={set("business")} autoComplete="organization" />
                </label>
              </div>
              <div className="form-row">
                <label htmlFor="contact-phone">
                  Phone Number
                  <input id="contact-phone" name="phone" required type="tel" placeholder="+91 98XXX XXXXX" value={form.phone} onChange={set("phone")} autoComplete="tel" />
                </label>
                <label htmlFor="contact-service">
                  Service Required
                  <select id="contact-service" name="service" required value={form.service} onChange={set("service")}>
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s.title} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label htmlFor="contact-message">
                Message
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us briefly about your business and what you'd like to achieve..."
                  value={form.message}
                  onChange={set("message")}
                />
              </label>
              <button type="submit" className="btn accent">
                <MessageCircle size={18} /> Send Your Enquiry on WhatsApp
              </button>
              {sent && (
                <p className="form-sent">
                  WhatsApp opened with your enquiry details. Simply press Send in WhatsApp to reach our team!
                </p>
              )}
              <p className="note">Your enquiry opens in WhatsApp, ready to send to our team.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="wrap">
          <div className="fgrid">
            <div className="fbrand">
              <div className="brand">
                <span className="mark"><TrendingUp size={19} /></span>
                Business Growth School
              </div>
              <p className="tag">Digital marketing that grows your business online.</p>
              <div className="fcon">
                <a href={`tel:+${PHONE_WA}`}><Phone size={17} />{PHONE_DISPLAY}</a>
                <a href={`https://wa.me/${PHONE_WA}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={17} />WhatsApp: {PHONE_DISPLAY}
                </a>
                <span>
                  <MapPin size={17} />
                  805, Mohan Tribeca, Godrej Hill, Khadakpada, Kalyan, Mumbai, Maharashtra – 421301
                </span>
              </div>
            </div>
            <div>
              <h3>Services</h3>
              <ul>
                {[
                  "Google Business Profile",
                  "SEO",
                  "Website Development",
                  "Facebook & Instagram Ads",
                  "Google Ads",
                  "Social Media Marketing",
                  "WhatsApp Marketing",
                ].map((x) => (
                  <li key={x}><a href="#services">{x}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Company</h3>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#who-we-help">Who We Help</a></li>
                <li><a href="#process">How We Work</a></li>
                <li><a href="#work">Our Work</a></li>
                <li><a href="#packages">Packages</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3>Connect</h3>
              <ul>
                <li><a href="#contact">Contact Us</a></li>
                <li><a href="#contact">Send Your Enquiry</a></li>
                <li>
                  <a href={`https://wa.me/${PHONE_WA}`} target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </li>
                <li><a href={`tel:+${PHONE_WA}`}>Call {PHONE_DISPLAY}</a></li>
              </ul>
            </div>
          </div>
          <div className="fbar">
            <span>Copyright © 2026 Business Growth School. All rights reserved.</span>
            <span>Kalyan, Mumbai · {PHONE_DISPLAY}</span>
          </div>
        </div>
        <div className="mega" aria-hidden="true">Business Growth School</div>
        <button
          type="button"
          className="totop"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={20} />
        </button>
      </footer>
    </div>
  );
}
