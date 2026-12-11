import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';

const INSTAGRAM = 'https://www.instagram.com/heliodore_massage/';

function BrandMark({ small = false }) {
  return (
    <span className={`brand-mark${small ? ' brand-mark-small' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="15.5" />
        <circle cx="22" cy="22" r="5.5" />
        <path d="M22 1.5v7M22 35.5v7M1.5 22h7M35.5 22h7M7.5 7.5l5 5m19 19 5 5m0-29-5 5m-19 19-5 5" />
      </svg>
    </span>
  );
}

function Arrow({ diagonal = false }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="Héliodore Massage, accueil">
          <img className="brand-logo-image" src="/images/logo-cyrielle-gold.png" alt="" />
          <span className="brand-copy"><strong>HÉLIODORE</strong><small>MASSAGE & BIEN-ÊTRE</small></span>
        </Link>
        <button className={`menu-toggle${open ? ' is-open' : ''}`} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <nav className={`main-nav${open ? ' nav-open' : ''}`} aria-label="Navigation principale">
          <NavLink to="/" end onClick={closeMenu}>Accueil</NavLink>
          <NavLink to="/a-propos" onClick={closeMenu}>À propos</NavLink>
          <NavLink to="/prestations" onClick={closeMenu}>Prestations</NavLink>
          <Link className="nav-cta" to="/contact" onClick={closeMenu}>Prendre contact <Arrow /></Link>
        </nav>
      </div>
      {location.pathname !== '/' && <div className="header-rule" />}
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link to="/" className="brand footer-brand"><img className="brand-logo-image" src="/images/logo-cyrielle-gold.png" alt="" /><span className="brand-copy"><strong>HÉLIODORE</strong><small>MASSAGE & BIEN-ÊTRE</small></span></Link>
        <p>Le luxe de ralentir,<br />le temps de se retrouver.</p>
        <div className="footer-links"><Link to="/a-propos">À propos</Link><Link to="/prestations">Prestations</Link><Link to="/contact">Contact</Link><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Héliodore Massage</span><span>Une parenthèse pour soi, tout simplement.</span></div>
    </footer>
  );
}

function ButtonLink({ to, children, light = false, className = '' }) {
  return <Link to={to} className={`button${light ? ' button-light' : ''} ${className}`}>{children}<Arrow /></Link>;
}

function SectionIntro({ eyebrow, title, text, centered = false }) {
  return <div className={`section-intro${centered ? ' centered' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

const services = [
  { number: '01', title: 'Massage détente', text: 'Une pause enveloppante pour délier les tensions et laisser le corps retrouver son calme.', note: 'Un moment rien qu’à vous' },
  { number: '02', title: 'Massage ciblé', text: 'Une attention particulière portée aux zones qui en ont le plus besoin, à votre rythme.', note: 'Dos · nuque · épaules' },
  { number: '03', title: 'Rituel sur mesure', text: 'Un temps d’échange pour imaginer une parenthèse adaptée à vos envies du moment.', note: 'Chaque séance est unique' },
];

function ServiceCards({ compact = false }) {
  return <div className={`service-grid${compact ? ' service-grid-compact' : ''}`}>{services.map((item) => (
    <article className="service-card animate-in" key={item.number}>
      <div className="service-card-top"><span>{item.number}</span><span className="service-sun"><BrandMark small /></span></div>
      <div><h3>{item.title}</h3><p>{item.text}</p></div>
      <div className="service-card-bottom"><span>{item.note}</span><Arrow /></div>
    </article>
  ))}</div>;
}

function Home() {
  return <>
    <main>
      <section className="hero">
        <div className="hero-photo" />
        <div className="hero-shade" />
        <div className="hero-content page-width">
          <span className="eyebrow eyebrow-gold"><span className="eyebrow-line" />CANNES · MASSAGE & BIEN-ÊTRE</span>
          <h1>Le temps<br />de <em>revenir</em><br />à soi.</h1>
          <p>Une parenthèse de douceur pour ralentir, respirer et laisser le corps retrouver son harmonie.</p>
          <div className="hero-actions"><ButtonLink to="/prestations" light>Découvrir les massages</ButtonLink><Link className="text-link light-link" to="/a-propos">L’esprit Héliodore <Arrow /></Link></div>
          <div className="hero-signature"><span className="signature-rule" /><span>Un instant suspendu,<br />une présence à soi.</span></div>
        </div>
        <div className="hero-side-note">PRENDRE SOIN DE SOI EST UN ART</div>
        <div className="hero-bottom page-width"><span>01 — 04</span><span className="scroll-cue"><span /> FAITES DÉFILER</span><span>CALME · ÉCOUTE · HARMONIE</span></div>
      </section>

      <section className="welcome section-pad page-width">
        <div className="welcome-art animate-in"><div className="welcome-image"/><div className="welcome-caption"><BrandMark small /><span>Un espace de douceur<br />pour se retrouver.</span></div><span className="image-index">H · 01</span></div>
        <div className="welcome-copy animate-in"><span className="eyebrow">BIENVENUE CHEZ HÉLIODORE</span><h2>Déposer le quotidien.<br /><em>Retrouver l’essentiel.</em></h2><p>Dans un monde qui va vite, Héliodore vous invite à faire une pause. Un espace pensé comme un cocon, où chaque geste accompagne un retour au calme et à vos sensations.</p><p>Une approche attentive, douce et personnalisée — parce que chaque corps, chaque jour, est différent.</p><Link className="text-link" to="/a-propos">Découvrir mon approche <Arrow /></Link></div>
      </section>

      <section className="offer-section section-pad">
        <div className="page-width"><div className="offer-heading animate-in"><SectionIntro eyebrow="LES PRESTATIONS" title={<>Des gestes justes,<br /><em>un mieux-être durable.</em></>} text="Des instants de soin pensés pour vous, selon vos besoins et vos envies."/><Link className="text-link offer-more" to="/prestations">Voir toutes les prestations <Arrow /></Link></div><ServiceCards compact /></div>
      </section>

      <section className="session-feature section-pad page-width">
        <div className="session-photo animate-in"><img src="/images/massage-session.webp" alt="Une séance de massage du dos dans un espace de soin." loading="lazy" /><div className="session-photo-label"><BrandMark small /><span>UN GESTE À L’ÉCOUTE</span></div></div>
        <div className="session-copy animate-in"><span className="eyebrow">UNE PAUSE QUI VOUS RESSEMBLE</span><h2>Écouter le corps,<br /><em>geste après geste.</em></h2><p>Chaque séance est un temps de présence et d’attention. Les gestes s’adaptent à vos besoins du moment, pour vous offrir une parenthèse de détente tout en douceur.</p><Link className="text-link" to="/prestations">Découvrir les massages <Arrow /></Link></div>
      </section>

      <section className="quote-band"><div className="quote-decoration"><img src="/images/logo-cyrielle-gold.png" alt="" /></div><span className="eyebrow eyebrow-gold animate-in">L’INTENTION HÉLIODORE</span><blockquote className="animate-in">« S’accorder une pause,<br />c’est déjà <em>prendre soin de soi.</em> »</blockquote><span className="quote-rule"/><p>Un toucher à l’écoute. Un espace où l’on peut simplement être.</p></section>

      <section className="journal-section section-pad page-width">
        <div className="journal-heading animate-in"><SectionIntro eyebrow="LE CARNET HÉLIODORE" title={<>Des nouvelles, des <em>inspirations.</em></>} text="Retrouvez les coulisses et les petits instants de douceur sur Instagram."/><a className="text-link" href={INSTAGRAM} target="_blank" rel="noreferrer">@heliodore_massage <Arrow diagonal /></a></div>
        <div className="journal-feature animate-in">
          <div className="journal-photo"><div className="journal-photo-inner"/><div className="journal-stamp"><BrandMark small /><span>Héliodore<br />Massage</span></div></div>
          <div className="journal-copy"><span className="eyebrow">UN INSTANT POUR SOI</span><h3>La douceur se cultive,<br /><em>un geste après l’autre.</em></h3><p>Les gestes, les rituels et les inspirations qui font l’univers Héliodore — à retrouver au fil des jours sur Instagram.</p><a className="button button-dark" href={INSTAGRAM} target="_blank" rel="noreferrer">Suivre sur Instagram <Arrow diagonal /></a></div>
        </div>
        <p className="social-note">Les dernières publications sont à retrouver directement sur le compte Instagram.</p>
      </section>

      <ContactBanner />
    </main>
  </>;
}

function PageHero({ eyebrow, title, lead, image = true }) {
  return <section className={`page-hero${image ? ' page-hero-image' : ''}`}><div className="page-width page-hero-content animate-in"><span className="eyebrow eyebrow-gold"><span className="eyebrow-line" />{eyebrow}</span><h1>{title}</h1>{lead && <p>{lead}</p>}</div>{image && <div className="page-hero-shade" />}</section>;
}

function About() {
  return <main className="inner-page">
    <PageHero eyebrow="L’UNIVERS HÉLIODORE" title={<>Enchantée,<br /><em>moi c’est Cyrielle.</em></>} lead="Solaire, chaleureuse et souriante, je vous accueille avec douceur pour un moment d’écoute et de bien-être." />
    <section className="about-story section-pad page-width"><div className="about-image-wrap animate-in"><div className="about-image" role="img" aria-label="Cyrielle masse délicatement les pieds d’une cliente."/><span className="image-index">CYRIELLE · À L’ÉCOUTE</span></div><div className="about-story-copy animate-in"><span className="eyebrow">MA PHILOSOPHIE</span><h2>Le massage,<br /><em>un lien humain.</em></h2><p>Je m’appelle Cyrielle. J’aime avant tout accueillir chaque personne avec attention et bienveillance.</p><p>Pour moi, le massage est bien plus qu’une vocation : c’est un partage, un temps d’écoute et une parenthèse de bien-être.</p><p>À chaque séance, je prends le temps de sentir ce dont votre corps a besoin. J’adapte mes gestes avec douceur pour favoriser le relâchement des muscles et des tensions, dans le respect de votre rythme et de votre confort.</p><p>Mon souhait : vous offrir un cocon où déposer le quotidien et retrouver une sensation d’apaisement, dans le corps comme dans l’esprit.</p><div className="signature"><span>Avec douceur,</span><strong>Cyrielle</strong></div></div></section>
    <section className="values-band"><div className="page-width values-inner"><SectionIntro eyebrow="LES VALEURS DU SOIN" title={<>Une attention portée<br /><em>à chaque détail.</em></>} /><div className="values-list"><div className="animate-in"><span>01</span><h3>Écoute</h3><p>Accueillir vos besoins et vos limites avec attention.</p></div><div className="animate-in"><span>02</span><h3>Douceur</h3><p>Créer un cadre apaisant, propice au lâcher-prise.</p></div><div className="animate-in"><span>03</span><h3>Sur mesure</h3><p>Faire de chaque rendez-vous un moment qui vous ressemble.</p></div></div></div></section>
    <ContactBanner />
  </main>;
}

function Services() {
  return <main className="inner-page">
    <PageHero eyebrow="PRENDRE SOIN DE SOI" title={<>Votre moment.<br /><em>À votre manière.</em></>} lead="Des massages bien-être et des parenthèses personnalisées, toujours à l’écoute de vos envies." image={false} />
    <section className="all-services section-pad page-width"><div className="services-intro"><SectionIntro eyebrow="LES MASSAGES" title={<>Un soin pensé<br /><em>autour de vous.</em></>} text="Chaque rendez-vous débute par un temps d’échange pour adapter le soin à vos besoins du jour. La durée et les modalités se définissent ensemble."/><div className="service-aside"><BrandMark /><p>Vous hésitez ?<br />Parlons de vos envies et trouvons ensemble le soin qui vous convient.</p><Link className="text-link" to="/contact">Poser une question <Arrow /></Link></div></div><ServiceCards /></section>
    <section className="service-note-band"><div className="page-width"><span className="eyebrow eyebrow-gold">UNE PETITE NOTE</span><p>Les massages proposés sont des soins de bien-être et de détente. Ils ne remplacent pas un suivi ou un avis médical.</p><ButtonLink to="/contact" light>Prendre contact</ButtonLink></div></section>
    <ContactBanner />
  </main>;
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: 'Prise de rendez-vous', message: '' });
  const [status, setStatus] = useState('');
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    const message = `Bonjour Héliodore,\n\nJe souhaite vous contacter pour : ${form.type.toLowerCase()}.\n\nNom : ${form.name}\nE-mail : ${form.email}\nTéléphone : ${form.phone || 'non renseigné'}\n\n${form.message}\n\nÀ bientôt !`;
    try {
      await navigator.clipboard.writeText(message);
      setStatus('Votre message est copié. Ouvrez Instagram et collez-le dans votre message privé.');
    } catch {
      setStatus('Votre demande est prête. Contactez-moi sur Instagram et copiez-y les informations saisies.');
    }
  };

  return <main className="inner-page">
    <PageHero eyebrow="PRENONS CONTACT" title={<>Et si l’on<br /><em>se retrouvait ?</em></>} lead="Une question, une envie de rendez-vous ou un besoin particulier ? Écrivez-moi, je vous répondrai avec plaisir." image={false} />
    <section className="contact-section section-pad page-width"><div className="contact-details animate-in"><span className="eyebrow">JE SUIS À VOTRE ÉCOUTE</span><h2>Un premier mot<br /><em>pour commencer.</em></h2><p>Expliquez-moi ce que vous recherchez. Nous prendrons le temps de trouver ensemble le moment et le soin qui vous conviennent.</p><a className="contact-instagram" href={INSTAGRAM} target="_blank" rel="noreferrer"><span className="instagram-icon">◎</span><span><small>RETROUVEZ-MOI SUR INSTAGRAM</small><strong>@heliodore_massage</strong></span><Arrow diagonal /></a><div className="contact-mini-note"><BrandMark small /><span>Je vous répondrai dès que possible.</span></div></div>
      <form className="contact-form animate-in" onSubmit={submit}><div className="form-heading"><h3>Votre demande</h3><span>Les champs marqués * sont obligatoires.</span></div><div className="form-row"><label>Votre nom *<input name="name" value={form.name} onChange={update} required placeholder="Prénom et nom" autoComplete="name" /></label><label>Votre e-mail *<input name="email" type="email" value={form.email} onChange={update} required placeholder="vous@exemple.fr" autoComplete="email" /></label></div><div className="form-row"><label>Téléphone<input name="phone" type="tel" value={form.phone} onChange={update} placeholder="06 00 00 00 00" autoComplete="tel" /></label><label>Votre demande *<select name="type" value={form.type} onChange={update}><option>Prise de rendez-vous</option><option>Demande de devis</option><option>Une question</option></select></label></div><label>Votre message *<textarea name="message" value={form.message} onChange={update} required rows="5" placeholder="Parlez-moi de vos envies, vos disponibilités…" /></label><button className="button button-dark form-submit" type="submit">Préparer mon message <Arrow /></button>{status && <p className="form-status" role="status">{status} <a href={INSTAGRAM} target="_blank" rel="noreferrer">Ouvrir Instagram <Arrow diagonal /></a></p>}<p className="form-privacy">En envoyant ce formulaire, les informations sont utilisées uniquement pour préparer votre prise de contact. Elles ne sont pas enregistrées sur ce site.</p></form>
    </section>
    <section className="contact-bottom"><span className="eyebrow eyebrow-gold animate-in">HÉLIODORE MASSAGE</span><p>Un temps pour soi.<br /><em>Une douceur à emporter.</em></p></section>
  </main>;
}

function ContactBanner() {
  return <section className="contact-banner"><div className="page-width contact-banner-inner"><div><span className="eyebrow eyebrow-gold">LE PROCHAIN PAS VOUS APPARTIENT</span><h2>Offrez-vous<br /><em>une vraie pause.</em></h2></div><div className="contact-banner-right"><p>Une envie, une question ?<br />Je serais ravie d’en parler avec vous.</p><ButtonLink to="/contact" light>Me contacter</ButtonLink></div><img className="contact-banner-watermark" src="/images/logo-cyrielle-gold.png" alt="" /></div></section>;
}

function NotFound() {
  return <main className="not-found page-width"><span className="eyebrow">OUPS, CETTE PAGE N’EXISTE PAS</span><h1>Retrouvons<br /><em>le chemin.</em></h1><ButtonLink to="/">Retour à l’accueil</ButtonLink></main>;
}

export default function App() {
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [location.pathname]);
  useEffect(() => {
    const elements = document.querySelectorAll('.animate-in');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    elements.forEach((element, index) => {
      element.style.setProperty('--animate-delay', `${(index % 4) * 85}ms`);
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [location.pathname]);
  return <><Header /><Routes><Route path="/" element={<Home />} /><Route path="/a-propos" element={<About />} /><Route path="/prestations" element={<Services />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<NotFound />} /></Routes><Footer /></>;
}
