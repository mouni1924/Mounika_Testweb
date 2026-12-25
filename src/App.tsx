import { useState } from 'react';
import {
  Coffee,
  Menu,
  X,
  Code2,
  Database,
  Cloud,
  Wrench,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  ExternalLink,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const skillGroups = [
  {
    icon: Coffee,
    title: 'Core Java',
    skills: ['Java 8+', 'OOP & Collections', 'Streams & Lambdas', 'Multithreading'],
  },
  {
    icon: Code2,
    title: 'Frameworks',
    skills: ['Spring Boot', 'Spring Security', 'Hibernate / JPA', 'REST APIs'],
  },
  {
    icon: Database,
    title: 'Data & Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    icon: Cloud,
    title: 'DevOps & Tools',
    skills: ['Docker', 'Kubernetes', 'Git & CI/CD', 'Maven / Gradle'],
  },
];

const projects = [
  {
    title: 'E-Commerce Order Service',
    tagline: 'Microservices backend for an online storefront',
    description:
      'A Spring Boot microservices platform handling product catalog, cart, and checkout. Orders are processed asynchronously through Kafka, with Redis caching for fast product lookups and JWT-based authentication for customers.',
    highlights: [
      'REST APIs with Spring Boot 3 and JPA',
      'Async order pipeline with Kafka',
      'Dockerized and deployed on Kubernetes',
    ],
    tech: ['Java 17', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Task & Attendance Tracker',
    tagline: 'Web app for team task management',
    description:
      'A full-stack application for small teams to assign tasks, track daily attendance, and generate monthly reports. Built with a Spring Boot backend and a responsive React frontend, with role-based access for admins and members.',
    highlights: [
      'Role-based access with Spring Security',
      'Interactive dashboard with monthly reports',
      'Clean layered architecture with JPA',
    ],
    tech: ['Java 11', 'Spring Security', 'MySQL', 'React'],
  },
];

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      <div className="mt-4 h-1 w-12 rounded-full bg-emerald-500" />
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2 font-bold text-slate-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <Coffee className="h-5 w-5" />
            </span>
            <span className="text-lg">Mounika</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
            >
              Hire me
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-600"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-slate-50 to-slate-50">
          <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-28">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Available for new opportunities
              </p>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Hi, I&apos;m Mounika.
                <span className="block text-emerald-600">Java Developer.</span>
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">
                I build reliable, well-tested backend systems with Java and Spring Boot — from
                clean REST APIs to production deployments on the cloud.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  View my projects
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-600"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHeading eyebrow="About" title="A little about me" />
            <div className="grid gap-8 md:grid-cols-3">
              <div className="md:col-span-2 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  I&apos;m a Java developer with a passion for turning complex problems into
                  simple, dependable software. Most of my work lives on the backend: designing
                  REST APIs, modelling data, and making sure services stay fast and stable under
                  real-world load.
                </p>
                <p>
                  I care deeply about clean code, good tests, and readable architecture. Outside
                  of work, I enjoy contributing to open-source projects and keeping up with the
                  newer features of the Java platform.
                </p>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <GraduationCap className="h-5 w-5 text-emerald-600" />
                    <p className="font-semibold text-slate-900">Education</p>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    B.Tech in Computer Science, with a focus on software engineering and data
                    structures.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-emerald-600" />
                    <p className="font-semibold text-slate-900">Based in</p>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    Hyderabad, India — open to remote roles worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-20 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHeading eyebrow="Skills" title="Technologies I work with" />
            <div className="grid gap-6 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-emerald-300 hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                      <group.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-semibold text-slate-900">{group.title}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHeading eyebrow="Projects" title="Selected work" />
            <div className="space-y-6">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md sm:p-8"
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-2xl">
                      <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>
                      <p className="mt-1 text-sm font-medium text-emerald-600">
                        {project.tagline}
                      </p>
                      <p className="mt-3 leading-relaxed text-slate-600">{project.description}</p>
                      <ul className="mt-4 space-y-2">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2 text-sm text-slate-600">
                            <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex-none space-y-4 md:w-56">
                      <div className="flex flex-wrap gap-2 md:justify-end">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition group-hover:text-emerald-600 md:float-right"
                      >
                        View details
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 pb-24 pt-4 sm:pb-28">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 sm:px-12 sm:py-16">
              <div className="mx-auto max-w-xl text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Let&apos;s work together
                </h2>
                <p className="mt-4 leading-relaxed text-slate-300">
                  Have a project in mind or a role that needs a Java developer? I&apos;d love to
                  hear about it. Drop me a message and I&apos;ll get back to you soon.
                </p>
                <ContactForm />
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <a
                    href="mailto:mounika.dev@example.com"
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                    mounika.dev@example.com
                  </a>
                  <span className="hidden h-4 w-px bg-slate-700 sm:block" />
                  <div className="flex items-center gap-4">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="text-slate-300 transition hover:text-white"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="text-slate-300 transition hover:text-white"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8">
        <p className="text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Mounika. Built with Java in mind, shipped with React.
        </p>
      </footer>
    </div>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  const inputClass =
    'w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30';

  if (sent) {
    return (
      <div className="mt-8 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-8">
        <Send className="mx-auto h-6 w-6 text-emerald-400" />
        <p className="mt-3 font-semibold text-white">Thanks, {form.name || 'there'}!</p>
        <p className="mt-1 text-sm text-slate-300">
          Your message has been noted. I&apos;ll reply to you at {form.email || 'your email'} soon.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setForm({ name: '', email: '', message: '' });
          }}
          className="mt-4 text-sm font-medium text-emerald-400 underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="text"
          required
          placeholder="Your name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          className={inputClass}
        />
        <input
          type="email"
          required
          placeholder="Your email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          className={inputClass}
        />
      </div>
      <textarea
        required
        rows={4}
        placeholder="Tell me about your project or role..."
        value={form.message}
        onChange={(event) => setForm({ ...form, message: event.target.value })}
        className={`${inputClass} resize-none`}
      />
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 sm:w-auto"
      >
        Send message
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
