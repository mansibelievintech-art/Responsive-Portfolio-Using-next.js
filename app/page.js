import Image from "next/image";

const stack = ["Java", "JavaScript", "React", "Next.js", "Node.js", "HTML / CSS", "MySQL", "Git & GitHub"];

function Rule({ number, label, id }) {
  return <div className="rule" id={id}><span>{number}</span><p>{label}</p></div>;
}

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="logo" href="#top">M/M</a>
        <p className="role">Software developer<br />Portfolio ’26</p>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#work">Work</a><a href="#contact">Contact</a></nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-type"><p className="kicker">Hello, I’m Mansi Mishra</p><h1>Ideas,<br /><em>made useful.</em></h1></div>
        <div className="portrait"><Image src="/portfolioimg.jpeg" alt="Mansi Mishra" fill priority sizes="(max-width: 760px) 88vw, 32vw" /></div>
        <div className="hero-note"><span>↳</span><p>I build responsive web products and solve problems with code. Currently growing from frontend craft into full-stack development.</p><a href="mailto:mishramansee2005@gmail.com">Start a conversation</a></div>
        <p className="scroll">Scroll to explore ↓</p>
      </section>

      <section className="about section"><Rule number="01" label="About" id="about" /><div className="about-layout"><h2>Curiosity drives<br />the work.</h2><div><p>I’m a software developer and DSA problem solver with a strong programming foundation. I enjoy building interfaces that are clear, responsive, and genuinely useful.</p><p>I’m expanding my backend knowledge while exploring different areas of software development. I’m looking for a place to contribute, learn from experienced people, and take on real-world challenges.</p><a className="underlink" href="/Mansi-Mishra-CV.pdf" target="_blank">Read my résumé ↗</a></div></div></section>

      <section className="experience section"><Rule number="02" label="Experience" id="experience" /><div className="experience-row"><p className="date">2024</p><div><h2>Frontend Development Intern</h2><p className="company">CodSoft</p></div><div className="details"><p>Built responsive pages and landing experiences using HTML, CSS, JavaScript, and React.</p><p>Worked with dynamic content, debugging, Java concepts, Node.js, and Next.js fundamentals.</p></div></div></section>

      <section className="stack section"><Rule number="03" label="Selected toolkit" id="skills" /><div className="stack-head"><h2>Things I use<br />to make things.</h2><p>Strong fundamentals first.<br />New tools when they earn their place.</p></div><div className="stack-list">{stack.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item}</h3><b>↗</b></div>)}</div></section>

      <section className="work section"><Rule number="04" label="Work" id="work" /><div className="work-layout"><div className="work-title"><p>Project archive</p><h2>Learning<br />in public.</h2></div><a className="work-card" href="https://github.com/mansibelievintech-art" target="_blank" rel="noreferrer"><div className="card-top"><span>GitHub / 2026</span><b>↗</b></div><div className="code-mark">{`{ M }`}</div><div><h3>Code, experiments &amp; builds</h3><p>Web interfaces, programming exercises, and projects charting my progress as a developer.</p></div></a></div></section>

      <footer id="contact"><Rule number="05" label="Contact" /><div className="footer-line"><p>© {new Date().getFullYear()} Mansi Mishra</p><div><a href="mailto:mishramansee2005@gmail.com">Email</a><a href="https://www.linkedin.com/in/mansi-mishra-b23430281" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/mansibelievintech-art" target="_blank" rel="noreferrer">GitHub</a></div><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
