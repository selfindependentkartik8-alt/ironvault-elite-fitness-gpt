"use client";

import { useEffect, useState } from "react";

const programs = [
  { no: "01", title: "Strength & Weight Training", text: "Build muscle, develop strength and improve overall performance.", tag: "STRENGTH", image: "/images/gym-dumbbells.jpg" },
  { no: "02", title: "Weight Loss & Fat Burning", text: "Structured cardio and resistance sessions built around your goals.", tag: "TRANSFORMATION", image: "/images/gym-cardio.jpg" },
  { no: "03", title: "Muscle Gain Program", text: "Progressive training focused on muscle development and consistency.", tag: "MUSCLE", image: "/images/gym-deadlift.jpg" },
  { no: "04", title: "Functional Training & HIIT", text: "Improve conditioning, mobility, coordination and endurance.", tag: "PERFORMANCE", image: "/images/gym-functional.jpg" },
  { no: "05", title: "Personal Training", text: "One-to-one guidance, technique correction and progress tracking.", tag: "COACHING", image: "/images/gym-training.jpg" },
  { no: "06", title: "Yoga & Zumba", text: "Build flexibility, balance and a stronger mind-body connection.", tag: "WELLNESS", image: "/images/gym-yoga.jpg" },
];

const trainers = [
  { name: "Rohit Malhotra", role: "Strength & Bodybuilding", exp: "12 YEARS", file: "trainer-rohit-malhotra.webp", initials: "RM" },
  { name: "Sneha Kapoor", role: "Weight Loss & Women's Fitness", exp: "8 YEARS", file: "trainer-sneha-kapoor.webp", initials: "SK" },
  { name: "Vikram Singh", role: "Muscle Building & Hypertrophy", exp: "10 YEARS", file: "trainer-vikram-singh.webp", initials: "VS" },
  { name: "Karan Thakur", role: "CrossFit & Functional Training", exp: "7 YEARS", file: "trainer-karan-thakur.webp", initials: "KT" },
  { name: "Meera Sharma", role: "Yoga & Flexibility", exp: "9 YEARS", file: "trainer-meera-sharma.webp", initials: "MS" },
  { name: "Aditya Rana", role: "Cardio & Endurance", exp: "6 YEARS", file: "trainer-aditya-rana.webp", initials: "AR" },
];

const plans = [
  { name: "STARTER", duration: "1 MONTH", price: "₹1,999", desc: "A strong start to your fitness journey.", features: ["Full gym access", "Cardio & weight training", "Locker access", "Fitness assessment"] },
  { name: "PRO", duration: "3 MONTHS", price: "₹4,999", desc: "Build consistency and keep progressing.", features: ["All Starter benefits", "2 fitness consultations", "Group training classes", "Monthly progress tracking"] },
  { name: "ELITE", duration: "6 MONTHS", price: "₹8,999", desc: "More guidance. More commitment.", features: ["All Pro benefits", "3 personal training sessions", "Nutrition consultation", "Priority group class booking"], featured: true },
  { name: "BLACK", duration: "12 MONTHS", price: "₹14,999", desc: "The complete IronVault experience.", features: ["All Elite benefits", "6 personal training sessions", "Quarterly fitness assessments", "Exclusive member merchandise"] },
];

const faqs = [
  ["Do you offer a free trial workout?", "Yes, the demo information includes one complimentary trial session for new visitors."],
  ["Are beginners welcome?", "Absolutely. The proposed programs include beginner-friendly guidance and support."],
  ["Are there separate ladies' workout hours?", "The supplied demo schedule lists exclusive ladies' hours from 11 AM to 2 PM, Monday to Saturday."],
  ["Do you provide personal trainers?", "Yes. Personal training is listed as a one-to-one coaching service."],
  ["Can I join for one month?", "Yes. The proposed Starter plan is listed at ₹1,999 for one month."],
  ["Do you provide diet plans?", "Personalized diet planning and nutrition consultations are included in the supplied service details."],
  ["Is parking available?", "Parking is listed among the proposed facilities."],
  ["Can couples join together?", "A couple membership is listed in the supplied demo details."],
  ["What should I bring for my first workout?", "Bring comfortable workout clothes, sports shoes, a water bottle and a towel."],
  ["Do you provide online coaching?", "Online fitness coaching is listed at ₹2,499 per month in the supplied demo details."],
  ["Can I freeze my membership?", "The supplied demo information mentions a pause of up to 15 days for eligible memberships, subject to approval."],
  ["Is there a joining fee?", "The supplied demo details list a one-time admission fee of ₹500."],
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", goal: "Weight Loss",
    plan: "PRO", time: "Morning", gender: "Male", experience: "Beginner", message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const updateForm = (key: string, value: string) =>
    setForm((old) => ({ ...old, [key]: value }));

  function submitForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Add your n8n webhook URL here when the workflow is ready.
    setSubmitted(true);
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="top-progress" />

      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">IV</span>
          <span>IRON<span className="brand-red">VAULT</span><small>ELITE FITNESS</small></span>
        </a>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {["Home", "About", "Programs", "Trainers", "Membership", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cta" href="#join" onClick={closeMenu}>JOIN THE CLUB <Arrow /></a>
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-bg" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><span className="red-dot" /> SHIMLA · EST. 2018 · FITNESS REDEFINED</p>
          <h1>BUILT<br />NOT <span>BORN.</span></h1>
          <p className="hero-sub">TRAIN HARD. STAY STRONG.<br />BECOME UNSTOPPABLE.</p>
          <p className="hero-copy">Your next chapter starts with one decision. Step inside and make every rep count.</p>
          <div className="hero-actions">
            <a className="btn btn-red" href="#join">START YOUR JOURNEY <Arrow /></a>
            <a className="text-link" href="#programs">EXPLORE PROGRAMS <Arrow /></a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>DISCIPLINE OVER MOTIVATION</span>
          <span>31°06&apos; N · SHIMLA, INDIA</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
        <div className="hero-index">01 <i /> 08</div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-label reveal"><span>01 / THE IRONVAULT MINDSET</span><i /></div>
        <div className="intro-grid">
          <h2 className="display-title reveal">MORE THAN<br />A <span>WORKOUT.</span></h2>
          <div className="intro-copy reveal">
            <p className="lead">A place to challenge limits, build confidence and become stronger — inside and out.</p>
            <p>IronVault Elite Fitness is a proposed premium fitness destination concept built around strength, performance and sustainable progress. Our philosophy is simple: consistency creates results, discipline creates strength.</p>
            <a href="#experience" className="under-link">DISCOVER THE EXPERIENCE <Arrow /></a>
          </div>
        </div>
        <div className="stats-grid reveal">
          <div><strong>1,200<span>+</span></strong><small>ACTIVE MEMBERS*</small></div>
          <div><strong>08</strong><small>EXPERT TRAINERS*</small></div>
          <div><strong>8,500</strong><small>SQ. FT. FACILITY*</small></div>
          <div><strong>07<span>+</span></strong><small>YEARS EXPERIENCE*</small></div>
        </div>
        <p className="fine-print">*Illustrative figures supplied for this portfolio concept.</p>
      </section>

      <section className="experience section-pad" id="experience">
        <div className="section-label reveal"><span>02 / INSIDE THE VAULT</span><i /></div>
        <div className="experience-grid">
          <div className="experience-heading reveal">
            <p className="eyebrow">THE SPACE. THE ENERGY. THE STANDARD.</p>
            <h2 className="display-title">MADE FOR<br /><span>PROGRESS.</span></h2>
            <p>Purposeful spaces. Serious equipment. An atmosphere that keeps you moving.</p>
          </div>
          <div className="experience-photo reveal">
            <img src="/images/gym-interior.jpg" alt="Premium gym interior" loading="lazy" />
            <span className="photo-caption">THE IRONVAULT FLOOR / 001</span>
          </div>
        </div>
        <div className="zones-grid">
          {["Heavy Weight Training Zone", "Premium Cardio Zone", "Functional Training Arena", "CrossFit & HIIT Zone", "Personal Training Studio", "Yoga & Zumba Studio"].map((zone, i) => (
            <div className="zone reveal" key={zone}><span>0{i + 1}</span><strong>{zone}</strong><Arrow /></div>
          ))}
        </div>
      </section>

      <section className="programs section-pad" id="programs">
        <div className="section-label reveal"><span>03 / TRAIN WITH PURPOSE</span><i /></div>
        <div className="section-heading reveal">
          <div><p className="eyebrow">FIND YOUR FOCUS</p><h2 className="display-title">THE <span>PROGRAMS.</span></h2></div>
          <p>Different goals. One mindset. Find the training that moves you forward.</p>
        </div>
        <div className="program-grid">
          {programs.map((p) => (
            <article className="program-card reveal" key={p.no}>
              <div className="program-image"><img src={p.image} alt={p.title} loading="lazy" /><span>{p.tag}</span></div>
              <div className="program-info"><span>{p.no}</span><div><h3>{p.title}</h3><p>{p.text}</p></div><a href="#join" aria-label={`Enquire about ${p.title}`}><Arrow /></a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="facility-banner">
        <img src="/images/gym-red-interior.jpg" alt="IronVault inspired gym floor" loading="lazy" />
        <div className="facility-overlay" />
        <div className="facility-content reveal">
          <p className="eyebrow">NO SHORTCUTS. NO COMPROMISES.</p>
          <h2 className="display-title">RAISE YOUR<br /><span>STANDARD.</span></h2>
          <a className="btn btn-red" href="#membership">FIND YOUR MEMBERSHIP <Arrow /></a>
        </div>
      </section>

      <section className="trainers section-pad" id="trainers">
        <div className="section-label reveal"><span>04 / THE PEOPLE BEHIND THE PROGRESS</span><i /></div>
        <div className="section-heading reveal">
          <div><p className="eyebrow">EXPERIENCE MEETS ENERGY</p><h2 className="display-title">MEET THE <span>COACHES.</span></h2></div>
          <p>Guidance, accountability and the right support for every stage of your journey.</p>
        </div>
        <div className="trainer-grid">
          {trainers.map((t, i) => (
            <article className="trainer-card reveal" key={t.name}>
              <div className="trainer-photo">
                <div className="trainer-placeholder"><span>{t.initials}</span><small>ADD TRAINER PHOTO</small></div>
                <img src={`/images/trainers/${t.file}`} alt={t.name} onError={(e) => { e.currentTarget.style.display = "none"; }} loading="lazy" />
                <span className="trainer-number">0{i + 1}</span>
              </div>
              <div className="trainer-info"><small>{t.exp} EXPERIENCE*</small><h3>{t.name}</h3><p>{t.role}</p></div>
            </article>
          ))}
        </div>
        <p className="fine-print">*Trainer profiles are illustrative portfolio content and require verification.</p>
      </section>

      <section className="membership section-pad" id="membership">
        <div className="section-label reveal"><span>05 / INVEST IN YOURSELF</span><i /></div>
        <div className="section-heading reveal">
          <div><p className="eyebrow">YOUR COMMITMENT. YOUR PLAN.</p><h2 className="display-title">CHOOSE YOUR <span>LEVEL.</span></h2></div>
          <p>Start where you are. Build from there. Every plan is a step towards a stronger you.</p>
        </div>
        <div className="plans-grid">
          {plans.map((plan) => (
            <article className={`plan-card reveal ${plan.featured ? "plan-featured" : ""}`} key={plan.name}>
              {plan.featured && <span className="popular">MOST POPULAR</span>}
              <p className="plan-duration">{plan.duration}</p><h3>{plan.name}</h3>
              <strong className="plan-price">{plan.price}</strong><p className="plan-desc">{plan.desc}</p>
              <div className="plan-line" />
              <ul>{plan.features.map((f) => <li key={f}><span>+</span>{f}</li>)}</ul>
              <a className={plan.featured ? "btn btn-red" : "btn btn-outline"} href="#join">CHOOSE {plan.name} <Arrow /></a>
            </article>
          ))}
        </div>
        <p className="fine-print">Membership prices are illustrative and must be confirmed by the actual gym before publication.</p>
      </section>

      <section className="gallery section-pad">
        <div className="section-label reveal"><span>06 / THE ATMOSPHERE</span><i /></div>
        <div className="section-heading reveal"><div><p className="eyebrow">A LOOK INSIDE</p><h2 className="display-title">THE <span>GALLERY.</span></h2></div><p>Every corner built to keep your focus on what matters.</p></div>
        <div className="gallery-grid">
          <img className="gallery-large reveal" src="/images/gym-dumbbell-sunrise.jpg" alt="Dumbbells in the gym" loading="lazy" />
          <img className="reveal" src="/images/gym-treadmills.jpg" alt="Cardio treadmill area" loading="lazy" />
          <img className="reveal" src="/images/gym-training.jpg" alt="Personal training" loading="lazy" />
          <img className="reveal" src="/images/gym-yoga.jpg" alt="Yoga studio" loading="lazy" />
          <img className="reveal" src="/images/gym-functional.jpg" alt="Functional training" loading="lazy" />
        </div>
      </section>

      <section className="reviews section-pad">
        <div className="section-label reveal"><span>07 / MEMBER STORIES</span><i /></div>
        <div className="review-layout">
          <div className="reveal"><p className="eyebrow">REAL EFFORT. INCREDIBLE TRANSFORMATIONS.</p><h2 className="display-title">PROGRESS<br />IS <span>PERSONAL.</span></h2><p className="review-intro">Every transformation starts with a decision to become better.</p></div>
          <div className="review-card reveal"><span className="quote-mark">“</span><p>IronVault completely changed my approach towards fitness. The trainers are knowledgeable, equipment is excellent, and the atmosphere keeps me motivated.</p><strong>RAHUL SHARMA</strong><small>MEMBER STORY · DEMO TESTIMONIAL</small></div>
        </div>
      </section>

      <section className="faq section-pad" id="faq">
        <div className="section-label reveal"><span>08 / GOOD TO KNOW</span><i /></div>
        <div className="faq-layout">
          <div className="reveal"><p className="eyebrow">QUESTIONS, ANSWERED</p><h2 className="display-title">THE <span>FAQ.</span></h2><p>Everything you need to know before your first session.</p></div>
          <div className="faq-list reveal">
            {faqs.map(([q, a], i) => (
              <div className={`faq-item ${activeFaq === i ? "faq-active" : ""}`} key={q}>
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)}><span>{q}</span><b>{activeFaq === i ? "−" : "+"}</b></button>
                {activeFaq === i && <p>{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="join section-pad" id="join">
        <div className="section-label reveal"><span>09 / YOUR NEXT MOVE</span><i /></div>
        <div className="join-layout">
          <div className="join-copy reveal"><p className="eyebrow">THE FIRST REP STARTS HERE</p><h2 className="display-title">TAKE THE<br /><span>FIRST STEP.</span></h2><p>Tell us what you are working towards. We&apos;ll help you explore a training plan that fits your goals.</p><div className="join-contact"><span>CALL / WHATSAPP</span><strong>+91 98765 12340</strong><span>HELLO@IRONVAULTFITNESS.IN</span></div></div>
          <form className="enquiry-form reveal" onSubmit={submitForm}>
            {submitted ? (
              <div className="form-success"><span>✓</span><h3>THANK YOU.</h3><p>Your demo enquiry has been captured on this page. Connect the form to your n8n webhook before using it for real enquiries.</p><button type="button" className="btn btn-outline" onClick={() => setSubmitted(false)}>SEND ANOTHER ENQUIRY</button></div>
            ) : (
              <>
                <div className="form-title"><span>MEMBERSHIP ENQUIRY</span><small>LET&apos;S GET STARTED.</small></div>
                <label>FULL NAME<input required value={form.name} onChange={(e) => updateForm("name", e.target.value)} placeholder="Your name" /></label>
                <div className="form-row">
                  <label>PHONE NUMBER<input required type="tel" pattern="[0-9+ -]{8,15}" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} placeholder="+91" /></label>
                  <label>EMAIL ADDRESS<input type="email" value={form.email} onChange={(e) => updateForm("email", e.target.value)} placeholder="you@email.com" /></label>
                </div>
                <div className="form-row">
                  <label>FITNESS GOAL<select value={form.goal} onChange={(e) => updateForm("goal", e.target.value)}>{["Weight Loss", "Muscle Gain", "Strength Building", "General Fitness", "Body Transformation", "Athletic Performance"].map((x) => <option key={x}>{x}</option>)}</select></label>
                  <label>MEMBERSHIP PLAN<select value={form.plan} onChange={(e) => updateForm("plan", e.target.value)}>{["STARTER", "PRO", "ELITE", "BLACK"].map((x) => <option key={x}>{x}</option>)}</select></label>
                </div>
                <div className="form-row">
                  <label>PREFERRED TIME<select value={form.time} onChange={(e) => updateForm("time", e.target.value)}>{["Early Morning", "Morning", "Afternoon", "Evening", "Night"].map((x) => <option key={x}>{x}</option>)}</select></label>
                  <label>EXPERIENCE<select value={form.experience} onChange={(e) => updateForm("experience", e.target.value)}>{["Beginner", "Intermediate", "Advanced"].map((x) => <option key={x}>{x}</option>)}</select></label>
                </div>
                <label>MESSAGE<textarea rows={3} value={form.message} onChange={(e) => updateForm("message", e.target.value)} placeholder="Tell us about your fitness goals..." /></label>
                <button className="btn btn-red form-submit" type="submit">SUBMIT ENQUIRY <Arrow /></button>
                <small className="form-note">Demo form only — connect your n8n webhook to receive enquiries.</small>
              </>
            )}
          </form>
        </div>
      </section>

      <section className="location section-pad" id="contact">
        <div className="section-label reveal"><span>10 / FIND YOUR WAY</span><i /></div>
        <div className="location-grid">
          <div className="reveal"><p className="eyebrow">YOUR SPACE IS WAITING</p><h2 className="display-title">MEET US<br /><span>AT THE VAULT.</span></h2><p className="location-address">2nd Floor, The Mall Plaza,<br />Near Victory Tunnel, Mall Road,<br />Shimla, Himachal Pradesh 171001, India.</p><a className="under-link" href="https://www.google.com/maps/search/?api=1&query=Victory+Tunnel+Shimla" target="_blank" rel="noreferrer">GET DIRECTIONS <Arrow /></a></div>
          <div className="hours-card reveal"><h3>OPENING HOURS</h3>{[["MON – FRI", "5:00 AM – 10:00 PM"], ["SATURDAY", "6:00 AM – 9:00 PM"], ["SUNDAY", "7:00 AM – 1:00 PM"], ["LADIES HOURS", "11:00 AM – 2:00 PM"]].map(([d, t]) => <div key={d}><span>{d}</span><strong>{t}</strong></div>)}<p>Hours shown are illustrative and subject to confirmation.</p></div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top"><a href="#home" className="brand"><span className="brand-mark">IV</span><span>IRON<span className="brand-red">VAULT</span><small>ELITE FITNESS</small></span></a><p>BUILT NOT BORN.<br />MADE FOR PROGRESS.</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div>
        <div className="footer-bottom"><span>© 2026 IRONVAULT ELITE FITNESS · PORTFOLIO CONCEPT BY KRISHAIWORKS</span><span>SHIMLA, INDIA</span></div>
        <p className="demo-disclaimer">Concept website for portfolio demonstration. Business details, prices, testimonials and contact information are sample content, not verified business information.</p>
      </footer>
    </main>
  );
}