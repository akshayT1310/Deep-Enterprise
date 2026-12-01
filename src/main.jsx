import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Menu, X, HardHat, Building2, DraftingCompass,
  Layers3, CheckCircle2, MoveUpRight, Phone, Mail, MapPin,
  ShieldCheck, Clock3, Award, Ruler, Handshake
} from 'lucide-react';
import './styles.css';

const services = [
  { icon: Building2, n: '01', title: 'Residential Construction', desc: 'Complete planning and construction for villas, houses, duplexes and residential developments.' },
  { icon: Building2, n: '02', title: 'Commercial Construction', desc: 'Offices, shops, showrooms, warehouses and commercial buildings built for real operations.' },
  { icon: DraftingCompass, n: '03', title: 'Civil & Structural Work', desc: 'Structural execution, RCC work, foundations, formwork, beams, slabs and site engineering.' },
  { icon: Ruler, n: '04', title: 'Planning & Estimation', desc: 'Detailed project planning, quantity estimation, BOQ support and practical cost control.' },
  { icon: HardHat, n: '05', title: 'Renovation & Repair', desc: 'Structural repairs, remodeling, extension work and complete building renovation.' },
  { icon: Layers3, n: '06', title: 'Interior & Exterior Finish', desc: 'Flooring, plaster, painting, false ceilings, facades and premium finishing work.' },
  { icon: ShieldCheck, n: '07', title: 'Waterproofing & Protection', desc: 'Roof, terrace, bathroom and basement waterproofing for long-term building protection.' },
  { icon: DraftingCompass, n: '08', title: 'Infrastructure Works', desc: 'Roads, drainage, paving, boundary works, excavation and civil infrastructure development.' }
];

const projects = [
  { n: '01', title: 'Modern Commercial Spaces', type: 'COMMERCIAL CONSTRUCTION', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85' },
  { n: '02', title: 'Built for Better Living', type: 'RESIDENTIAL CONSTRUCTION', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85' },
  { n: '03', title: 'Infrastructure That Connects', type: 'CIVIL & INFRASTRUCTURE', image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85' }
];

const testimonials = [
  { quote: 'Add a verified client review about project quality, communication and timely execution.', name: 'Approved client name', project: 'Project type / location' },
  { quote: 'Add a verified client review about construction planning and site coordination.', name: 'Approved client name', project: 'Project type / location' },
  { quote: 'Add a verified client review about renovation quality and final finishing.', name: 'Approved client name', project: 'Project type / location' }
];

const faqs = [
  { question: 'What construction services does Deep Enterprise provide?', answer: 'Deep Enterprise provides residential and commercial construction, civil and structural work, renovation, finishing, waterproofing, planning, estimation and civil infrastructure services.' },
  { question: 'Do you handle projects from planning to completion?', answer: 'Yes. Our approach covers project understanding, planning, material and resource coordination, site execution, quality checks and final handover.' },
  { question: 'Can I get an estimate for my construction project?', answer: 'Yes. Share your project location, area, requirements and preferred timeline through the enquiry form or WhatsApp to request an initial estimate.' },
  { question: 'Do you undertake renovation and repair work?', answer: 'Yes. Renovation and repair services can include structural repair, remodeling, extensions, finishing, waterproofing and building upgrades.' }
];

function App() {
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState({
    name: '',
    phone: ' 8770113899',
    service: 'Building Construction',
    message: ''
  });

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const close = () => setOpen(false);
  const submit = (event) => {
    event.preventDefault();
    const body = `Hello Deep Enterprise,%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0AService: ${encodeURIComponent(form.service)}%0ADetails: ${encodeURIComponent(form.message)}`;
    window.open(`https://wa.me/918770113899?text=${body}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <header className="header">
        <a className="brand" href="#home" aria-label="Deep Enterprise home">
          <span className="brand-mark" aria-hidden="true"><b>DE</b></span>
          <span className="brand-name"><span>DEEP</span> <b>ENTERPRISE</b><small>CONSTRUCTION & INFRASTRUCTURE</small></span>
        </a>
        <nav className={open ? 'nav show' : 'nav'} aria-label="Main navigation">
          <a href="#about" onClick={close}>About</a>
          <a href="#services" onClick={close}>Services</a>
          <a href="#projects" onClick={close}>Projects</a>
          <a href="#testimonials" onClick={close}>Reviews</a>
          <a href="#contact" onClick={close}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={close}>Start a project <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-heading">
            <div>
              <div className="eyebrow"><span /> Deep Enterprise · Construction & Civil Works</div>
              <h1>Innovative construction<br />for <em>modern living.</em></h1>
            </div>
            <div className="hero-seal" aria-label="Built with care and quality">
              <span>BUILT WITH CARE</span><b>DE</b><span>MADE TO LAST</span>
            </div>
          </div>
          <div className="hero-showcase">
            <div className="hero-photo">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=88"
                alt="Construction professionals working at an active building site"
                fetchPriority="high"
              />
              <span className="photo-caption"><HardHat size={15} /> Built on site. Finished with care.</span>
              <figure className="site-team-photo">
                <img
                  src="https://images.unsplash.com/photo-1652303518379-c0ef1c9fb2b1?auto=format&fit=crop&w=700&q=85"
                  alt="Construction workers wearing hard hats and high-visibility safety vests at an active site"
                  loading="lazy"
                />
                <figcaption><HardHat size={13} /> Site team · safety first</figcaption>
              </figure>
            </div>
            <div className="hero-copy">
              <span className="kicker">Your complete construction partner</span>
              <p>From the first plan to the final finish, we bring civil expertise, skilled execution and dependable coordination to every build.</p>
              <div className="hero-actions">
                <a className="btn-primary" href="#contact">Request a quote <ArrowUpRight size={17} /></a>
                <a className="hero-call" href="tel:+918770113899"><Phone size={15} /> Call our team</a>
              </div>
              <a className="hero-services-link" href="#services">Explore all construction services <MoveUpRight size={15} /></a>
            </div>
          </div>
          <div className="hero-metrics">
            <div><b>01</b><span>Plan & estimate</span></div>
            <div><b>02</b><span>Civil & structure</span></div>
            <div><b>03</b><span>Build & renovate</span></div>
            <div><b>04</b><span>Finish & handover</span></div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-head">
            <div><span className="kicker">Complete construction services</span><h2>From foundation<br /><em>to final finish.</em></h2></div>
            <p>One experienced team for planning, civil work, structures, interiors, repairs and infrastructure—managed from start to handover.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.n}>
                <div className="service-top"><span>{service.n}</span><service.icon size={30} strokeWidth={1.35} /></div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a href="#contact" aria-label={`Enquire about ${service.title}`}>Get quote <ArrowUpRight /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="intro section" id="about">
          <div className="intro-label"><span className="kicker">About Deep Enterprise</span><span className="vertical-line" /><span className="muted">A dependable construction partner</span></div>
          <div className="intro-main">
            <h2>Built with intent.<br /><em>Made to endure.</em></h2>
            <div className="intro-copy">
              <p>We bring structure, clarity and accountability to every build. From early planning through final handover, our team stays focused on what matters: quality execution, transparent communication and dependable delivery.</p>
              <a className="under-link" href="#contact">Plan your project <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="stats">
            <div><strong>01</strong><span>Dedicated project mindset</span></div>
            <div><strong>100%</strong><span>Commitment to quality</span></div>
            <div><strong>360°</strong><span>End-to-end coordination</span></div>
          </div>
        </section>

        <section className="feature">
          <div className="feature-image" role="img" aria-label="Construction professionals at an active building site"></div>
          <div className="feature-content">
            <span className="kicker">The Deep standard</span>
            <h2>Precision in every<br /><em>single detail.</em></h2>
            <p>We see construction as a responsibility. Every decision, material, timeline and finishing detail contributes to the final result—and to trust built over time.</p>
            <ul>
              <li><CheckCircle2 /> Structured project planning</li>
              <li><CheckCircle2 /> Clear, consistent communication</li>
              <li><CheckCircle2 /> Safety-conscious site practices</li>
              <li><CheckCircle2 /> Quality checks through execution</li>
            </ul>
            <a className="btn-primary" href="#contact">Build with us <ArrowUpRight size={18} /></a>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-head">
            <div><span className="kicker">Project capability</span><h2>Designed for impact.<br /><em>Built for life.</em></h2></div>
            <p>From individual developments to essential infrastructure, we approach every project with the scale of ambition it deserves.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.n}>
                <div className="project-image">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <span>{project.n}</span>
                </div>
                <div className="project-meta">
                  <div><small>{project.type}</small><h3>{project.title}</h3></div>
                  <ArrowUpRight />
                </div>
              </article>
            ))}
          </div>
          <p className="disclaimer">Project imagery is illustrative and should be replaced with completed work photographs.</p>
        </section>

        <section className="process">
          <div className="process-head">
            <span className="kicker">How we work</span>
            <h2>A clear path from<br /><em>plan to handover.</em></h2>
          </div>
          <div className="process-grid">
            <article><Ruler /><span>01</span><h3>Understand</h3><p>We clarify scope, requirements and project priorities.</p></article>
            <article><Handshake /><span>02</span><h3>Plan</h3><p>We coordinate resources, timelines and execution details.</p></article>
            <article><HardHat /><span>03</span><h3>Build</h3><p>We execute with control, quality checks and clear updates.</p></article>
          </div>
        </section>

        <section className="testimonials section" id="testimonials">
          <div className="section-head">
            <div><span className="kicker">Client feedback</span><h2>Trust is earned<br /><em>on every project.</em></h2></div>
            <p>Replace these review slots with approved testimonials from real clients to build verified local trust.</p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial, index) => (
              <article className="testimonial-card" key={testimonial.name + index}>
                <span className="quote-mark">“</span>
                <blockquote>{testimonial.quote}</blockquote>
                <div className="testimonial-author">
                  <span>{testimonial.name.charAt(0)}</span>
                  <div><b>{testimonial.name}</b><small>{testimonial.project}</small></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="faq section" id="faq">
          <div className="faq-heading">
            <span className="kicker">Frequently asked</span>
            <h2>Project questions,<br /><em>answered clearly.</em></h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0}>
                <summary>{faq.question}<span>+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="trust">
          <div>
            <span className="kicker">Why Deep Enterprise</span>
            <h2>Confidence built<br /><em>into every project.</em></h2>
          </div>
          <div className="trust-points">
            <div><ShieldCheck /><b>Quality mindset</b><span>Care and accountability at every stage.</span></div>
            <div><Clock3 /><b>Reliable coordination</b><span>Clear planning and consistent communication.</span></div>
            <div><Award /><b>Professional delivery</b><span>Responsibility from first conversation to finish.</span></div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-copy">
            <span className="kicker">Let's build something</span>
            <h2>Bring us<br /><em>your vision.</em></h2>
            <p>Tell us what you want to build. Our team will help you take the next step with clarity.</p>
            <div className="contact-item"><Phone /><span><small>CALL / WHATSAPP</small><b>+91 8770113899</b></span></div>
            <div className="contact-item"><Mail /><span><small>EMAIL</small><b>info@deepenterprise.in</b></span></div>
            <div className="contact-item"><MapPin /><span><small>LOCATION</small><b>India</b></span></div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>Your name<input name="name" value={form.name} onChange={change} placeholder="Enter your name" required /></label>
            <label>Phone number<input name="phone" value={form.phone} onChange={change} placeholder="8770113899" type="tel" required /></label>
            <label>Service required
              <select name="service" value={form.service} onChange={change}>
                {services.map((service) => <option key={service.n}>{service.title}</option>)}
              </select>
            </label>
            <label>Project details<textarea name="message" value={form.message} onChange={change} placeholder="Tell us about your project..." rows="4" /></label>
            <button className="btn-primary submit" type="submit">Send WhatsApp enquiry <ArrowUpRight size={18} /></button>
            <small className="form-note">Your enquiry opens securely in WhatsApp.</small>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <a className="brand footer-brand" href="#home" aria-label="Deep Enterprise home">
            <span className="brand-mark" aria-hidden="true"><b>DE</b></span>
            <span className="brand-name"><span>DEEP</span> <b>ENTERPRISE</b><small>CONSTRUCTION & INFRASTRUCTURE</small></span>
          </a>
          <p>Quality construction, civil work and infrastructure solutions—planned with care and built to endure.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <b>Explore</b>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#testimonials">Reviews</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-contact">
          <b>Start a project</b>
          <a href="tel:+918770113899">+91 8770113899</a>
          <a href="mailto:info@deepenterprise.in">info@deepenterprise.in</a>
          
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Deep Enterprise. All rights reserved.</span>
          
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);