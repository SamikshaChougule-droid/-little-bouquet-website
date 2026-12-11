import React, { useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Award, CakeSlice, CheckCircle2, ChefHat,
  Clock3, Heart, Instagram, Mail, MapPin, Menu as MenuIcon,
  MessageCircle, Phone, Play, Quote, Star, Truck, X
} from 'lucide-react';
import './style.css';

const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // Replace with country code + number, digits only.
const wa = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const image = (id, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=88`;

const cakes = [
  { id: 1, name: 'Chocolate Truffle', category: 'Chocolate', price: 'From ₹899', image: 'photo-1578985545062-69928b1d9587', description: 'Rich chocolate sponge, silky ganache and delicate chocolate curls.' },
  { id: 2, name: 'Strawberry Dream', category: 'Fresh & Fruity', price: 'From ₹1,099', image: 'photo-1565958011703-44f9829ba187', description: 'Soft vanilla sponge layered with strawberry cream and fresh berries.' },
  { id: 3, name: 'Red Velvet Love', category: 'Celebration', price: 'From ₹1,199', image: 'photo-1586788680434-30d324b2d46f', description: 'Velvety cocoa layers with a smooth cream cheese-style frosting.' },
  { id: 4, name: 'Classic Black Forest', category: 'Chocolate', price: 'From ₹999', image: 'photo-1606313564200-e75d5e30476c', description: 'Chocolate sponge, whipped cream, cherries and chocolate shavings.' },
  { id: 5, name: 'Vanilla Bloom', category: 'Celebration', price: 'From ₹999', image: 'photo-1571115177098-24ec42ed204d', description: 'A timeless vanilla cake with a beautifully simple finish.' },
  { id: 6, name: 'Berry Cupcakes', category: 'Cupcakes', price: 'Box of 6 · ₹549', image: 'photo-1486427944299-d1955d23e34d', description: 'Little buttercream swirls topped with seasonal berries.' },
];

const categories = ['All cakes', 'Chocolate', 'Fresh & Fruity', 'Celebration', 'Cupcakes'];

const chefs = [
  { name: 'Aarav Mehta', role: 'Head Pastry Chef', image: 'photo-1577219491135-ce391730fb2c' },
  { name: 'Ananya Rao', role: 'Cake Artist', image: 'photo-1583394293214-28ded15ee548' },
  { name: 'Riya Sharma', role: 'Dessert Specialist', image: 'photo-1556911220-e15b29be8c8f' },
];

function Brand() {
  return <a className="brand" href="#home" aria-label="Little Bouquet home">
    <span className="brand-mark"><CakeSlice size={21} /></span>
    <span><b>LITTLE <em>BOUQUET</em></b><small>CAKES · PASTRIES · CELEBRATIONS</small></span>
  </a>;
}

function Topbar() {
  return <div className="topbar">
    <div className="topbar-inner">
      <a href="mailto:hello@littlebouquet.in"><Mail size={14} /> hello@littlebouquet.in</a>
      <span className="topbar-center"><Heart size={13} fill="currentColor" /> Baked fresh. Shared with love.</span>
      <a href={wa('Hello Little Bouquet! I would like to enquire about an order.')} target="_blank" rel="noreferrer"><Phone size={14} /> Order enquiries</a>
    </div>
  </div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Home', '#home'], ['About us', '#about'], ['Our menu', '#menu'], ['Custom cakes', '#custom'], ['Our team', '#team'], ['Contact', '#contact']];
  return <>
    <Topbar />
    <header className="main-header">
      <div className="header-inner">
        <Brand />
        <nav className={open ? 'main-nav nav-open' : 'main-nav'}>
          {links.map(([label, href]) => <a href={href} key={label} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-order" href="#custom" onClick={() => setOpen(false)}>Order a cake <ArrowUpRight size={14} /></a>
        </nav>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <MenuIcon />}</button>
      </div>
    </header>
  </>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-bg" />
    <div className="hero-inner">
      <div className="hero-text">
        <p className="hero-kicker">A LITTLE SOMETHING WONDERFUL</p>
        <h1>Made fresh.<br /><em>Made happy.</em></h1>
        <p className="hero-lead">Beautiful cakes, joyful flavours and handmade sweetness for every moment worth celebrating.</p>
        <div className="hero-buttons">
          <a className="btn btn-accent" href="#menu">Explore our cakes <ArrowRight size={16} /></a>
          <a className="play-link" href="#about"><span><Play size={13} fill="currentColor" /></span> Discover our story</a>
        </div>
        <div className="hero-proof"><span><Star size={13} fill="currentColor" /> Made with care</span><i /> <span>Freshly baked every day</span></div>
      </div>
      <div className="hero-side-note"><span>01</span><i /> LITTLE BOUQUET SIGNATURE COLLECTION</div>
    </div>
    <div className="hero-bottom">
      <div><CakeSlice /><b>Handcrafted cakes</b><small>Thoughtfully finished</small></div>
      <div><Heart /><b>Premium ingredients</b><small>Quality in every bite</small></div>
      <div><Truck /><b>Made for your moments</b><small>Order ahead with ease</small></div>
      <div><Award /><b>Celebration ready</b><small>Big days, little joys</small></div>
    </div>
  </section>;
}

function SectionHeading({ kicker, title, text, light = false, center = true }) {
  return <div className={`section-heading ${light ? 'heading-light' : ''} ${center ? 'text-center' : ''}`}>
    <p className="section-kicker">{kicker}</p>
    <h2>{title}</h2>
    {text && <p className="section-description">{text}</p>}
  </div>;
}

function About() {
  return <section className="about-section section" id="about">
    <div className="about-photo">
      <img src={image('photo-1556217477-d325251ece38', 1100)} alt="Fresh cake being prepared by a baker" loading="lazy" />
      <div className="about-photo-badge"><span>BAKED</span><b>with love</b><span>EVERY SINGLE DAY</span></div>
    </div>
    <div className="about-content">
      <SectionHeading center={false} kicker="WELCOME TO LITTLE BOUQUET" title={<>A sweeter way<br />to <em>celebrate life.</em></>} text="We believe the best celebrations have a little sweetness at their heart. That's why every Little Bouquet bake is made with thoughtful ingredients, careful hands and plenty of love." />
      <p className="about-extra">From a simple afternoon treat to the centrepiece of your biggest celebration, we're here to make every slice feel special. Beautiful to look at, even better to share.</p>
      <div className="about-points">
        <div><span><Heart /></span><p><b>Made with care</b><small>Small details make the sweetest difference.</small></p></div>
        <div><span><Award /></span><p><b>Quality ingredients</b><small>Thoughtfully chosen for flavour and freshness.</small></p></div>
      </div>
      <a className="text-arrow" href="#custom">Get to know our cakes <ArrowRight size={15} /></a>
    </div>
  </section>;
}

function Stats() {
  const stats = [['12,345', 'Happy little moments'], ['250+', 'Celebration designs'], ['100%', 'Baked with love'], ['Fresh', 'Every single day']];
  return <section className="stats-band">
    {stats.map(([number, label], i) => <div className="stat" key={label}><span className="stat-icon">{[<Heart />, <CakeSlice />, <CheckCircle2 />, <Star />][i]}</span><p><b>{number}</b><small>{label}</small></p></div>)}
  </section>;
}

function MenuSection() {
  const [active, setActive] = useState('All cakes');
  const filtered = useMemo(() => active === 'All cakes' ? cakes : cakes.filter(c => c.category === active), [active]);
  return <section className="menu-section section" id="menu">
    <SectionHeading kicker="A LITTLE SOMETHING FOR EVERYONE" title={<>Explore our <em>cakes.</em></>} text="From rich chocolate favourites to light, fruity creations. Find the one that feels just right." />
    <div className="menu-tabs">{categories.map(c => <button key={c} className={active === c ? 'active' : ''} onClick={() => setActive(c)}>{c}</button>)}</div>
    <div className="cake-grid">
      {filtered.map((cake, i) => <article className="cake-card" key={cake.id}>
        <a className="cake-image" href={wa(`Hello Little Bouquet! I am interested in ${cake.name}. Please share sizes, flavours and availability.`)} target="_blank" rel="noreferrer">
          <img src={image(cake.image, 800)} alt={cake.name} loading="lazy" />
          <span className="cake-index">0{i + 1}</span><span className="cake-view"><ArrowUpRight /></span>
        </a>
        <div className="cake-info"><div><small>{cake.category}</small><h3>{cake.name}</h3></div><b>{cake.price}</b></div>
        <p>{cake.description}</p>
        <a className="cake-order" href={wa(`Hello Little Bouquet! I'd like to order ${cake.name}. Please share details.`)} target="_blank" rel="noreferrer">Enquire to order <ArrowRight size={14} /></a>
      </article>)}
    </div>
    <p className="menu-note">Our menu may change with the season. Please contact us for current availability and custom flavours.</p>
  </section>;
}

function Promo() {
  return <section className="promo-section">
    <div className="promo-overlay">
      <p className="section-kicker">A LITTLE EXTRA REASON TO CELEBRATE</p>
      <h2>Make every moment<br /><em>a little sweeter.</em></h2>
      <p>Planning a birthday, anniversary or a just-because surprise?</p>
      <a className="btn btn-accent" href="#custom">Create your custom cake <ArrowRight size={16} /></a>
    </div>
  </section>;
}

function Team() {
  return <section className="team-section section" id="team">
    <SectionHeading kicker="THE HANDS BEHIND THE MAGIC" title={<>Our little team of <em>makers.</em></>} text="A shared love for good ingredients, thoughtful design and making people smile." />
    <div className="team-grid">
      {chefs.map((chef, i) => <article className="team-card" key={chef.name}>
        <div className="team-photo"><img src={image(chef.image, 700)} alt={chef.name} loading="lazy" /><span>0{i + 1}</span></div>
        <div className="team-info"><div><h3>{chef.name}</h3><p>{chef.role}</p></div><a href="#contact" aria-label={`Contact about ${chef.name}`}><ArrowUpRight size={17} /></a></div>
      </article>)}
    </div>
  </section>;
}

function Signature() {
  return <section className="signature-section">
    <div className="signature-image"><img src={image('photo-1606313564200-e75d5e30476c', 1000)} alt="Rich chocolate cake" loading="lazy" /></div>
    <div className="signature-copy">
      <p className="section-kicker">THE LITTLE BOUQUET SIGNATURE</p>
      <h2>Super lovely.<br /><em>Super delicious.</em></h2>
      <p>Our bakes are made to bring people together. Choose your favourite flavour, tell us your occasion and we'll help you make it memorable.</p>
      <a className="btn btn-accent" href="#custom">Order your celebration cake <ArrowRight size={16} /></a>
    </div>
  </section>;
}

function Testimonials() {
  const reviews = [
    ['The cake looked beautiful and tasted even better. Everyone asked where we ordered it from!', 'A happy customer'],
    ['Such lovely attention to detail. The custom design was exactly what we had imagined.', 'A celebration customer'],
    ['Fresh, delicious and beautifully packed. Little Bouquet made our day feel extra special.', 'A returning customer'],
  ];
  return <section className="reviews-section section">
    <SectionHeading kicker="KIND WORDS, SWEET MEMORIES" title={<>Our clients <em>say it best.</em></>} text="A little love from the people who have shared our bakes." />
    <div className="review-grid">{reviews.map(([quote, author], i) => <article className="review-card" key={author}><Quote className="review-quote" /><div className="review-stars">{[1,2,3,4,5].map(n => <Star key={n} size={13} fill="currentColor" />)}</div><p>“{quote}”</p><b>{author}</b></article>)}</div>
    <small className="review-disclaimer">Sample review layout. Replace with genuine customer feedback before publishing.</small>
  </section>;
}

function CustomOrder() {
  const [form, setForm] = useState({ name: '', occasion: 'Birthday', size: '1 kg', date: '', flavour: '', details: '' });
  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
  const submit = e => {
    e.preventDefault();
    const msg = [
      'Hello Little Bouquet! I would like to enquire about a custom cake.',
      `Name: ${form.name || 'Not provided'}`,
      `Occasion: ${form.occasion}`,
      `Size: ${form.size}`,
      `Date: ${form.date || 'To be discussed'}`,
      `Flavour: ${form.flavour || 'Please suggest'}`,
      `Design/details: ${form.details || 'I would like to discuss ideas.'}`,
    ].join('\n');
    window.open(wa(msg), '_blank', 'noopener,noreferrer');
  };
  return <section className="custom-section section" id="custom">
    <div className="custom-copy">
      <SectionHeading center={false} kicker="MADE ESPECIALLY FOR YOUR DAY" title={<>Dream it.<br /><em>We'll bake it.</em></>} text="Tell us a little about your celebration and the cake you have in mind. We'll get back to you on WhatsApp to discuss the details." />
      <div className="custom-promise"><CheckCircle2 /><span>Personalised designs</span><CheckCircle2 /><span>Made fresh to order</span></div>
      <img src={image('photo-1557308536-ee471ef2c390', 1000)} alt="Elegant custom celebration cake" loading="lazy" />
    </div>
    <form className="custom-form" onSubmit={submit}>
      <h3>Let's plan something sweet.</h3>
      <label>Your name<input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your name" /></label>
      <div className="form-row">
        <label>Occasion<select value={form.occasion} onChange={e => update('occasion', e.target.value)}><option>Birthday</option><option>Wedding</option><option>Anniversary</option><option>Baby shower</option><option>Just because</option><option>Other</option></select></label>
        <label>Cake size<select value={form.size} onChange={e => update('size', e.target.value)}><option>500 g</option><option>1 kg</option><option>1.5 kg</option><option>2 kg</option><option>Not sure yet</option></select></label>
      </div>
      <div className="form-row">
        <label>Required date<input type="date" value={form.date} onChange={e => update('date', e.target.value)} /></label>
        <label>Flavour<input value={form.flavour} onChange={e => update('flavour', e.target.value)} placeholder="Chocolate, vanilla..." /></label>
      </div>
      <label>Design / message<textarea rows="4" value={form.details} onChange={e => update('details', e.target.value)} placeholder="Tell us about colours, theme or cake message..." /></label>
      <button className="btn btn-accent" type="submit">Send enquiry on WhatsApp <ArrowUpRight size={16} /></button>
      <small>Your enquiry opens in WhatsApp. Final pricing and availability will be confirmed by our team.</small>
    </form>
  </section>;
}

function Contact() {
  return <section className="contact-section section" id="contact">
    <div><SectionHeading center={false} kicker="LET'S TALK CAKE" title={<>Come say <em>hello.</em></>} text="Questions, custom ideas or a celebration around the corner? We'd love to hear from you." /><a className="btn btn-accent" href={wa('Hello Little Bouquet! I would like to know more about your cakes.')} target="_blank" rel="noreferrer">Chat with us <MessageCircle size={16} /></a></div>
    <div className="contact-details">
      <div><MapPin /><p><b>Visit / delivery area</b><span>Add your bakery address and delivery locations.</span></p></div>
      <div><Phone /><p><b>Call / WhatsApp</b><span>Replace with your bakery contact number.</span></p></div>
      <div><Mail /><p><b>Email</b><span>hello@littlebouquet.in</span></p></div>
      <div><Clock3 /><p><b>Order ahead</b><span>Custom cakes are best booked in advance.</span></p></div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div className="footer-brand"><Brand /><p>Sweet moments, thoughtfully made.</p></div>
      <div className="footer-links"><b>Explore</b><a href="#about">Our story</a><a href="#menu">Our menu</a><a href="#team">Our team</a><a href="#custom">Custom orders</a></div>
      <div className="footer-links"><b>Get in touch</b><a href="#contact">Contact us</a><a href={wa('Hello Little Bouquet!')} target="_blank" rel="noreferrer">WhatsApp orders</a><a href="mailto:hello@littlebouquet.in">Email us</a></div>
      <div className="footer-social"><b>Follow the sweetness</b><p>Little glimpses from our kitchen and your celebrations.</p><a href="#gallery"><Instagram size={17} /> Explore gallery</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} LITTLE BOUQUET. ALL RIGHTS RESERVED.</span><span>BAKED WITH CARE · SHARED WITH LOVE</span><a href="#home">BACK TO TOP ↑</a></div>
  </footer>;
}

export default function App() {
  return <>
    <Header />
    <main>
      <Hero />
      <About />
      <Stats />
      <MenuSection />
      <Promo />
      <Team />
      <Signature />
      <Testimonials />
      <CustomOrder />
      <Contact />
    </main>
    <Footer />
    <a className="floating-wa" href={wa('Hello Little Bouquet! I would like to place an order.')} target="_blank" rel="noreferrer" aria-label="WhatsApp Little Bouquet"><MessageCircle size={20} /><span>Order on WhatsApp</span></a>
  </>;
}
