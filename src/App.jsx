
import { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";
import {
  Menu, X, Mail, ArrowUpRight,
  Download, Code2, Globe, Server,
  GraduationCap, ExternalLink, Send, Terminal,
  BriefcaseBusiness
} from "lucide-react";
import "./App.css";

const roles = [
  "Python Developer",
  "React Developer",
  "Full Stack Developer",
  "Software Engineer"
];

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay,
        ease: "easeOut"
      }}
    >
      {children}
    </motion.div>
  );
}

const skills = [
  { name: "Python", icon: "🐍", category: "Programming" },
  { name: "JavaScript", icon: "⚡", category: "Programming" },
  { name: "React.js", icon: "⚛️", category: "Frontend" },
  { name: "HTML5", icon: "🌐", category: "Frontend" },
  { name: "CSS3", icon: "🎨", category: "Frontend" },
  { name: "Bootstrap", icon: "🅱️", category: "Frontend" },
  { name: "Django", icon: "🎯", category: "Backend" },
  { name: "FastAPI", icon: "🚀", category: "Backend" },
  { name: "MySQL", icon: "🗄️", category: "Database" },
  { name: "PostgreSQL", icon: "🐘", category: "Database" },
  { name: "Git & GitHub", icon: "🐙", category: "Tools" },
  { name: "VS Code", icon: "💻", category: "Tools" }
];

const projects = [
  {
    number: "01",
    title: "Student Management System",
    description:
      "A Python-based application to manage student records, add students, update information, delete records and display student details.",
    tech: ["Python", "CRUD", "File Handling"],
    icon: GraduationCap,
    color: "purple",
    github: "https://github.com/abhishek-babhulkar-1"
  },
  {
    number: "02",
    title: "Student Marks API",
    description:
      "A REST API built with Python and FastAPI to manage student information and marks with validation and grade calculation.",
    tech: ["Python", "FastAPI", "REST API"],
    icon: Server,
    color: "blue",
    github: "https://github.com/abhishek-babhulkar-1"
  },
  {
    number: "03",
    title: "React Portfolio Website",
    description:
      "A responsive personal portfolio website to showcase my technical skills, education, projects and contact information.",
    tech: ["React.js", "JavaScript", "CSS3"],
    icon: Globe,
    color: "pink",
    github: "https://github.com/abhishek-babhulkar-1"
  }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Contact", "#contact"]
  ];

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <a href="#home" className="logo">
          AB<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {links.map(([name, link]) => (
            <a
              href={link}
              key={name}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setMenuOpen(false)}
          >
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </nav>
  );
}

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const delay = deleting ? 55 : text === currentRole ? 1200 : 100;

    const timer = setTimeout(() => {
      if (deleting) {
        if (text.length === 0) {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
          setText(currentRole.substring(0, text.length - 1));
        }
      } else if (text.length === currentRole.length) {
        setDeleting(true);
      } else {
        setText(currentRole.substring(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <span className="gradient-text typing-text">
      {text}<span className="cursor" aria-hidden="true">|</span>
    </span>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            Available for opportunities
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1>
            Abhishek
            <span className="gradient-text"> Babhulkar.</span>
          </h1>

          <h2>
            I'm an Aspiring
            <br />
            <TypingText />
          </h2>

          <p className="hero-description">
            I'm a BCA graduate passionate about building modern,
            responsive and user-friendly web applications.
            I enjoy learning new technologies and turning ideas
            into real-world projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a
              href="/Abhishek-Resume.pdf.pdf"
              download
              className="btn btn-outline"
            >
              Download CV <Download size={18} />
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/abhishek-babhulkar-1"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <span aria-hidden="true">GH</span>
            </a>
            <a
              href="https://www.linkedin.com/in/abhishek-babhulkar-a9a552389"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <span aria-hidden="true">in</span>
            </a>
            <a href="mailto:babhulkarabhishek2@gamil.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="profile-card">
            <img
              className="profile-avatar"
              src="/profile.jpg.jpeg"
              alt="Abhishek Babhulkar"
            />
            <div className="profile-caption">
              <span className="caption-label">DEVELOPER</span>
              <h3>Building Digital Experiences</h3>
              <p>Code · Create · Innovate</p>
            </div>
          </div>

          <div className="floating-card float-top">
            <Code2 size={22} />
            <span>Clean Code</span>
          </div>

          <div className="floating-card float-bottom">
            <Terminal size={22} />
            <span>Always Learning</span>
          </div>

          <div className="hero-glow"></div>
        </div>
      </div>

      <div className="container hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">01 / ABOUT ME</span>
          <h2>Get to know <span className="gradient-text">me better.</span></h2>
          <p>A little introduction about who I am and what I do.</p>
        </div>

        <Reveal>
          <div className="about-grid">
            <div className="about-card about-main">
              <div className="about-icon"><Code2 size={30} /></div>
              <h3>Passionate Developer</h3>
              <p>
                I'm Abhishek Babhulkar, a BCA graduate and aspiring
                Full Stack Python Developer. I enjoy developing
                websites and applications using modern technologies.
                My focus is on writing clean code, learning new
                concepts and improving my problem-solving skills.
              </p>
              <p>
                I'm currently strengthening my knowledge of Python,
                React.js, Django, FastAPI and databases while
                developing practical projects.
              </p>
            </div>

            <div className="about-card about-stat">
              <GraduationCap size={28} />
              <h3>BCA Graduate</h3>
              <p>Graduation Year: 2026</p>
            </div>

            <div className="about-card about-stat">
              <BriefcaseBusiness size={28} />
              <h3>Career Goal</h3>
              <p>Entry-Level Software Developer</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">02 / MY SKILLS</span>
          <h2>Technologies I <span className="gradient-text">work with.</span></h2>
          <p>Tools and technologies I use while learning and building projects.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.06, y: -6 }}
            >
              <span className="skill-icon">{skill.icon}</span>
              <div>
                <h3>{skill.name}</h3>
                <p>{skill.category}</p>
              </div>
              <ArrowUpRight className="skill-arrow" size={17} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">03 / MY PROJECTS</span>
          <h2>Things I've <span className="gradient-text">built.</span></h2>
          <p>Some practical projects that demonstrate my development skills.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const ProjectIcon = project.icon;

            return (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: Number(project.number) * 0.15
                }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className={`project-art ${project.color}`}>
                  <span className="project-number">{project.number}</span>
                  <ProjectIcon size={65} strokeWidth={1.2} />
                  <span className="project-art-text">DEVELOPMENT PROJECT</span>
                </div>

                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="tech-list">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View on GitHub <ExternalLink size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">04 / EDUCATION</span>
          <h2>My learning <span className="gradient-text">journey.</span></h2>
        </div>

        <div className="education-card">
          <div className="education-icon">
            <GraduationCap size={30} />
          </div>
          <div className="education-details">
            <span className="education-year">2026</span>
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <p>Undergraduate Degree</p>
            <p className="education-description">
              Studied computer applications, programming,
              databases and software development fundamentals.
            </p>
          </div>
          <span className="education-badge">Graduate</span>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const name = form.elements.name.value;
    const email = form.elements.email.value;
    const message = form.elements.message.value;

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:babhulkarabhishek2@gamil.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">05 / CONTACT ME</span>
          <h2>Let's build something <span className="gradient-text">together.</span></h2>
          <p>Have an opportunity or project in mind? I'd love to hear from you.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's connect!</h3>
            <p>
              I'm interested in entry-level software development
              opportunities, internships and collaborations.
            </p>

            <a href="mailto:babhulkarabhishek2@gamil.com" className="contact-detail">
              <span><Mail /></span>
              <div>
                <small>Email me at</small>
                <strong>babhulkarabhishek2@gamil.com</strong>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/abhishek-babhulkar-a9a552389"
              target="_blank"
              rel="noreferrer"
              className="contact-detail"
            >
              <span aria-hidden="true">in</span>
              <div>
                <small>Connect on</small>
                <strong>LinkedIn</strong>
              </div>
            </a>

            <a
              href="https://github.com/abhishek-babhulkar-1"
              target="_blank"
              rel="noreferrer"
              className="contact-detail"
            >
              <span aria-hidden="true">GH</span>
              <div>
                <small>Explore my code</small>
                <strong>GitHub</strong>
              </div>
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="email">Your Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message..."
              required
            />

            <button type="submit" className="btn btn-primary submit-btn">
              Send Message <Send size={17} />
            </button>
            <small className="form-note">
              This form opens your default email application.
            </small>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <a href="#home" className="logo">AB<span>.</span></a>
        <p>Designed & built by Abhishek Babhulkar © 2026</p>
        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Reveal><Skills /></Reveal>
        <Reveal><Projects /></Reveal>
        <Reveal><Education /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <Footer />
    </>
  );
}
