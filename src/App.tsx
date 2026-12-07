import { FormEvent, useState } from "react";

type View = "landing" | "access" | "login" | "studio";

const Arrow = () => <span aria-hidden="true">→</span>;

const features = [
  ["✦", "Creative Voice Archive", "DirectorOS reads your past scripts, treatments, and notes to build a living model of your narrative DNA — your sentence rhythm, your act beats, your signature moves."],
  ["◎", "Character Archetype Mapping", "Extracts the psychological patterns behind your recurring characters. Knows the kinds of protagonists you return to. Suggests new archetypes in your tradition."],
  ["◫", "Visual Language Intelligence", "Upload your lookbook, mood boards, or reference stills. DirectorOS identifies your cinematographic signatures and keeps them consistent across the entire arc."],
  ["≡", "Screenplay Collaborator", "Drafts scenes, dialogue, and structure in your established style. Not generic screenplay AI — your screenplay AI. It knows you prefer long silences over exposition."],
  ["⌁", "Production Memory", "Never loses context between sessions. Remembers decisions made in January when you are shooting in October. Your entire creative arc, searchable in seconds."],
  ["◉", "Voice & Dictation Mode", "Directors think out loud. Capture creative decisions, on-set insights, and midnight ideas by voice. DirectorOS transcribes, organises, and learns from every word."],
];

const pipeline = [
  ["01", "Idea Capture", "Seed concepts, raw images, and the first feeling of a story"],
  ["02", "Story Development", "Character arcs, narrative structure, and treatment writing"],
  ["03", "Screenplay Generation", "Scene-by-scene drafting, dialogue, and action lines"],
  ["04", "Visual Development", "Cinematography language, tone, colour palette, and lookbook"],
  ["05", "Storyboarding", "Shot lists, frame compositions, and visual sequencing"],
  ["06", "Production Planning", "Schedules, budgets, crew, and logistical preparation"],
  ["07", "Pitching & Financing", "Decks, investor packages, festival submissions, and co-production"],
  ["", "Project is ready to screen", ""],
];

const languages = [
  ["हिन्दी", "Hindi"], ["বাংলা", "Bengali"], ["தமிழ்", "Tamil"], ["తెలుగు", "Telugu"],
  ["ಕನ್ನಡ", "Kannada"], ["മലയാളം", "Malayalam"], ["मराठी", "Marathi"], ["ਪੰਜਾਬੀ", "Punjabi"],
  ["English", "English"], ["Français", "French"], ["Español", "Spanish"], ["Italiano", "Italian"],
  ["Deutsch", "German"], ["Português", "Portuguese"], ["Polski", "Polish"], ["Nederlands", "Dutch"],
];

function Logo() {
  return <span className="logo">Director<span>OS</span></span>;
}

function Header({ navigate }: { navigate: (view: View) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="nav-wrap">
        <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><Logo /></a>
        <nav className={open ? "open" : ""}>
          <a href="#features" onClick={() => setOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setOpen(false)}>How It Works</a>
          <a href="#languages" onClick={() => setOpen(false)}>Languages</a>
          <a href="#privacy" onClick={() => setOpen(false)}>Privacy</a>
        </nav>
        <div className="nav-actions">
          <button className="btn btn-outline small" onClick={() => navigate("login")}>Sign In</button>
          <button className="btn btn-gold small" onClick={() => navigate("access")}>Request Access <Arrow /></button>
        </div>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? "×" : "☰"}</button>
      </div>
    </header>
  );
}

function SectionTitle({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return <div className="section-title reveal"><p className="eyebrow">{eyebrow}</p><h2>{children}</h2></div>;
}

function Landing({ navigate }: { navigate: (view: View) => void }) {
  return (
    <main>
      <Header navigate={navigate} />
      <section className="hero">
        <div className="hero-bg" />
        <div className="container hero-content">
          <p className="eyebrow">Movie Director&apos;s Private AI Studio — Invitation Only</p>
          <h1>Your Vision.<br /><em>Your Voice.</em><br />Your Studio.</h1>
          <div className="gold-rule" />
          <p className="hero-copy">DirectorOS is a private AI workspace that learns your storytelling style, visual language, and creative process — and grows with you across every project. Built exclusively for directors who refuse to fragment their vision.</p>
          <div className="hero-actions">
            <button className="btn btn-gold" onClick={() => navigate("access")}>Apply for Private Access <Arrow /></button>
            <a className="btn btn-outline" href="#features">See How It Works</a>
          </div>
        </div>
        <div className="scroll"><i /><span>Scroll</span></div>
      </section>

      <section className="manifesto">
        <div className="container">
          <p className="quote">&ldquo;Every frame you have shot carries a fingerprint. Every cut reveals a philosophy. Most tools ignore it entirely.<strong> DirectorOS learns it.</strong>&rdquo;</p>
          <p className="quote-by"><i />Built for directors. Not production companies.</p>
        </div>
      </section>

      <section className="stats">
        <div className="container stat-grid">
          {[["16", "Languages Supported"], ["100%", "Private by Architecture"], ["1", "Director Per Studio"], ["∞", "Creative Memory"]].map(([value, label]) => (
            <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="problem section-pad">
        <div className="container">
          <SectionTitle eyebrow="The Problem">The Cost of<br /><em>Fragmented Creation</em></SectionTitle>
          <div className="three-grid bordered-grid">
            {[
              ["01", "12 Tools. Zero Creative Coherence.", "Final Draft. Google Docs. Notion. Slack. Miro. Emails at midnight. Your creative vision gets diluted across a dozen disconnected surfaces, none of which knows who you are as a director."],
              ["02", "Your Style Gets Lost in Handoff.", "Every time a new collaborator, assistant, or AI tool enters the picture, you spend hours re-explaining your aesthetic — your rhythm, your silences, your colour grammar. Again."],
              ["03", "No Memory Between Projects.", "There is no institutional record of how you work. Your best creative processes live in your head alone. That makes you powerful — and dangerously dependent on yourself."],
            ].map(([number, title, copy]) => <article className="problem-card" key={number}><span className="number">{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section id="features" className="section-pad dark-section">
        <div className="container">
          <SectionTitle eyebrow="Capabilities">What DirectorOS<br /><em>Learns About Your Working Style</em></SectionTitle>
          <div className="three-grid bordered-grid">
            {features.map(([icon, title, body]) => <article className="feature-card" key={title}><div className="feature-head"><span className="feature-icon">{icon}</span><h3>{title}</h3></div><p>{body}</p></article>)}
          </div>
        </div>
      </section>

      <section id="creativepipeline" className="section-pad dark-section pipeline-section">
        <div className="container">
          <SectionTitle eyebrow="Idea to Screen - Stages">How DirectorOS<br /><em>Guides with Creative Pipeline</em></SectionTitle>
          <div className="four-grid bordered-grid">
            {pipeline.map(([num, title, body]) => <article className="pipeline-card" key={title}><span className="feature-icon">{num ? "✦" : "✓"}</span><h3>{num}<br />{title}</h3><p>{body}</p></article>)}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section-pad">
        <div className="container split">
          <div>
            <SectionTitle eyebrow="The AI Layer">A Studio That<br /><em>Listens, Remembers,<br />and Grows</em></SectionTitle>
            <p>DirectorOS is not a general-purpose AI with a filmmaking prompt pasted in. It is a personalized intelligence trained on your work, shaped by your decisions, and deepened by every session.</p>
            <div className="timeline">
              {[
                ["After 5 sessions", "Understands your preferred act structure, scene-entry patterns, and narrative pacing"],
                ["After 15 sessions", "Knows your dialogue rhythm, how you handle silence, and your recurring thematic preoccupations"],
                ["After 30 sessions", "Anticipates your next creative move before you fully articulate it — and can push back with purpose"],
                ["After a full project", "Becomes a permanent, searchable record of how this film was made — every decision, every instinct"],
              ].map(([label, copy]) => <div className="timeline-item" key={label}><i /><div><span>{label}</span><p>{copy}</p></div></div>)}
            </div>
          </div>
          <div className="framed-image tall"><img src="https://images.unsplash.com/photo-1596725858508-70543890c732?w=800&h=1000&fit=crop&auto=format" alt="Film editing workspace" /></div>
        </div>
      </section>

      <section id="languages" className="section-pad dark-section">
        <div className="container">
          <SectionTitle eyebrow="Multilingual by Design">Your Mother Tongue.<br /><em>Your Cinema.</em></SectionTitle>
          <p className="section-intro">Cinema is a cultural act. DirectorOS works natively in the languages that shaped your storytelling — not merely as translation, but as genuine creative fluency.</p>
          <div className="language-columns">
            {[["🇮🇳", "Indian Cinema", languages.slice(0, 8)], ["★", "European Cinema", languages.slice(8)]].map(([mark, title, list]) => (
              <div className="language-panel" key={title as string}>
                <h3><b>{mark as string}</b>{title as string}</h3>
                <div className="language-grid">{(list as string[][]).map(([native, name]) => <div key={name}><strong>{native}</strong><span>{name}</span></div>)}</div>
              </div>
            ))}
          </div>
          <p className="more-languages"><strong>More languages in development:</strong> Japanese, Korean, Turkish, Arabic, Persian, Urdu. If your language is not listed, <button onClick={() => navigate("access")}>tell us when you apply</button>.</p>
        </div>
      </section>

      <section id="privacy" className="section-pad">
        <div className="container split privacy">
          <div>
            <SectionTitle eyebrow="Privacy by Architecture">Your Vision<br /><em>Belongs to You</em></SectionTitle>
            <p>The ideas in DirectorOS are among the most sensitive intellectual property a creator can hold — an unproduced screenplay, a visual concept three years in the making. We built our privacy model before we built a single feature.</p>
            <div className="framed-image wide"><img src="https://images.unsplash.com/photo-1723723467478-eb4667116137?w=800&h=450&fit=crop&auto=format" alt="Film clapper on set" /></div>
          </div>
          <div className="privacy-list">
            {[["◇", "End-to-End Encrypted", "Your scripts, notes, visual references, and creative archives are encrypted at rest and in transit. We cannot read them."], ["♙", "Your Data Trains Only You", "Nothing you create in DirectorOS is used to train shared models. Your creative identity is not a commodity."], ["⌁", "Air-Gapped Option Available", "For directors on sensitive projects, we offer a fully isolated deployment that never touches the public internet."]].map(([icon, title, copy]) => <article key={title}><span>{icon}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-bg" />
        <div className="cta-content"><p className="eyebrow">Limited Private Beta</p><h2>Apply for<br /><em>Private Access</em></h2><p>We are onboarding <strong>100 directors</strong> this quarter — from India and across Europe. Each studio is individually configured for its director.</p><small>This is not a sign-up. This is an application.</small><button className="btn btn-gold" onClick={() => navigate("access")}>Begin Your Application <Arrow /></button><small>No subscription. No trial. Curated invitations only.</small></div>
      </section>

      <footer>
        <div className="container footer-main"><div><Logo /><p>For directors who take their craft seriously.</p></div><nav><a href="#">About</a><a href="#privacy">Privacy</a><a href="#">Terms</a><button onClick={() => navigate("access")}>Apply</button></nav><span>© 2025 DirectorOS</span></div>
        <div className="container footer-tags">Indian Cinema <b>·</b> European Cinema <b>·</b> Art House <b>·</b> Documentary <b>·</b> Festival Circuit</div>
      </footer>
    </main>
  );
}

const applicationSteps = [
  ["IDENTITY", "Who are you?", "Your name, and the city or country you direct from."],
  ["CINEMA TYPE", "What kind of cinema do you make?", "Select everything that applies. There are no wrong answers."],
  ["INFLUENCES", "Name three directors whose work lives in you.", "Not directors you admire from a distance. Directors whose sensibility has left a permanent mark on how you see."],
  ["LANGUAGE", "What language do you think in when you make films?", "The language in which your creative instincts operate — not necessarily the language you shoot in."],
  ["CURRENT STAGE", "Where are you in your creative cycle right now?", "Be honest. There is no correct stage to be at when applying."],
  ["YOUR PROCESS", "Walk us through your creative process today.", "How do you move from an idea to a script to a screen? What tools do you use today? Where does it fall apart?"],
  ["THE ASK", "What do you want DirectorOS to do for you?", "Be specific. What is the one thing nothing currently does for you as a director?"],
  ["CONTACT", "How do we reach you?", "Your application will be reviewed personally. We do not send automated replies."],
];

function Access({ back }: { back: () => void }) {
  const [step, setStep] = useState(0);
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  if (submitted) return <div className="success-screen"><div><p className="eyebrow">Studio Setup in Progress</p><h2>Your private studio<br /><em>is being built.</em></h2><p>There is nothing to accept. DirectorOS is now configuring a private AI workspace built around your voice, your influences, and your cinema.</p>{["Identity profile created", "Creative voice model initialised", "Private studio environment provisioned", "Onboarding sequence queued"].map((x) => <div className="success-row" key={x}><i />{x}</div>)}<button className="back-link" onClick={back}>← Return to DirectorOS</button></div></div>;
  const [label, question, hint] = applicationSteps[step];
  const next = () => { if (!value.trim()) return; if (step === 7) setSubmitted(true); else { setStep(step + 1); setValue(""); } };
  return <div className="application">
    <div className="progress"><i style={{ width: `${((step + 1) / 8) * 100}%` }} /></div>
    <div className="app-top"><button onClick={step ? () => { setStep(step - 1); setValue(""); } : back}>← {step ? "Previous" : "Back to DirectorOS"}</button><Logo /><span>{String(step + 1).padStart(2, "0")} / 08</span></div>
    <div className="step-bars">{applicationSteps.map((_, i) => <i className={i <= step ? "active" : ""} key={i} />)}</div>
    <div className="application-body">
      <span className="ghost-number">{String(step + 1).padStart(2, "0")}</span>
      <div className="application-form"><p className="eyebrow">Step {String(step + 1).padStart(2, "0")} — {label}</p><h2>{question}</h2><p>{hint}</p>
        {step === 5 || step === 6 ? <textarea autoFocus rows={6} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Tell us about your creative practice..." /> :
          step === 1 || step === 3 || step === 4 ? <div className="choice-grid">{(step === 1 ? ["Narrative Feature", "Documentary", "Short Film", "Series", "Experimental", "Commercial", "Music Video", "Animation"] : step === 3 ? languages.map((x) => x[1]) : ["Early Idea", "Developing a Project", "Pre-Production", "In Production", "Post-Production", "Between Projects"]).map((x) => <button className={value === x ? "selected" : ""} key={x} onClick={() => setValue(x)}>{x}</button>)}</div> :
          <input autoFocus type={step === 7 ? "email" : "text"} value={value} onChange={(e) => setValue(e.target.value)} placeholder={step === 7 ? "your@email.com" : step === 0 ? "Your full name" : "e.g. Satyajit Ray · Wong Kar-wai · Agnès Varda"} onKeyDown={(e) => e.key === "Enter" && next()} />}
        <div className="app-next"><button className="btn btn-gold" disabled={!value.trim()} onClick={next}>{step === 7 ? "Submit Application" : "Continue"} <Arrow /></button><span>{7 - step ? `${7 - step} questions remaining` : "Last question"}</span></div>
      </div>
    </div>
  </div>;
}

function Login({ back, success }: { back: () => void; success: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submit = (e: FormEvent) => { e.preventDefault(); if (email && password) success(); };
  return <div className="login">
    <div className="login-art"><img src="https://images.unsplash.com/photo-1577190651915-bf62d54d5b36?w=1200&h=1600&fit=crop&auto=format" alt="" /><Logo /><div><p className="eyebrow">Private Studio Access</p><h2>Your private<br /><em>studio awaits.</em></h2><p>Everything you shared during your application has been used to configure a workspace built around your voice and your cinema.</p></div><small>— Encrypted · Private · Yours alone</small></div>
    <div className="login-form"><button className="back-link" onClick={back}>← Back</button><form onSubmit={submit}><p className="eyebrow">Director Access</p><h2>Enter Your<br /><em>Studio</em></h2><p>Use the credentials sent to your registered email address.</p><input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} /><input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} /><button className="btn btn-gold" disabled={!email || !password}>Enter Studio <Arrow /></button><button type="button" className="forgot">Forgot your access credentials?</button></form></div>
  </div>;
}

function Studio({ exit }: { exit: () => void }) {
  return <div className="studio"><aside><Logo /><nav>{["◫  Studio", "✦  Projects", "◎  Creative Library", "◉  Voice Notes", "⌁  Intelligence"].map((x, i) => <button className={i === 0 ? "active" : ""} key={x}>{x}</button>)}</nav><button onClick={exit}>← Sign Out</button></aside><main><div className="studio-top"><div><p className="eyebrow">Private Creative Workspace</p><h1>Good evening, <em>Director.</em></h1></div><span>STUDIO ONLINE <i /></span></div><div className="studio-welcome"><div><p className="eyebrow">Begin Something New</p><h2>Create New Project</h2><p>Start a new film project and let your AI studio build its creative intelligence around it from day one — from idea capture all the way to pitching.</p></div><button className="btn btn-gold">New Project <Arrow /></button></div><p className="eyebrow">Your Creative Pipeline</p><div className="studio-grid">{pipeline.slice(0, 7).map(([n, title, copy]) => <article key={title}><span>{n}</span><h3>{title}</h3><p>{copy}</p><button>Open stage <Arrow /></button></article>)}</div></main></div>;
}

export default function App() {
  const [view, setView] = useState<View>("landing");
  const navigate = (next: View) => { window.scrollTo(0, 0); setView(next); };
  if (view === "access") return <Access back={() => navigate("landing")} />;
  if (view === "login") return <Login back={() => navigate("landing")} success={() => navigate("studio")} />;
  if (view === "studio") return <Studio exit={() => navigate("landing")} />;
  return <Landing navigate={navigate} />;
}
