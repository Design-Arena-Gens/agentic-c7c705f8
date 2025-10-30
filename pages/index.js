import Head from "next/head";
import styles from "../styles/Home.module.css";

const services = [
  {
    icon: "💡",
    title: "Product Strategy",
    description: "Map measurable business goals into elegant digital products through research-backed strategy workshops.",
    tags: ["Discovery", "Roadmapping", "CX"]
  },
  {
    icon: "🎨",
    title: "UX + UI Design",
    description: "Craft intuitive and inclusive interfaces with motion, accessibility, and brand identity baked in from day one.",
    tags: ["Wireframes", "Design Systems", "Branding"]
  },
  {
    icon: "⚙️",
    title: "Full-Stack Development",
    description: "Ship performant Next.js apps using modern tooling, resilient architecture, and best-in-class devops automation.",
    tags: ["Next.js", "Tailwind", "TypeScript", "API"]
  }
];

const process = [
  {
    title: "Discovery & Research",
    text: "We uncover requirements, align stakeholders, and translate your product vision into actionable milestones."
  },
  {
    title: "Design & Prototype",
    text: "Rapid iteration on user flows, visuals, and prototypes to validate usability and brand cohesion."
  },
  {
    title: "Agile Development",
    text: "Build with modular components, automated testing, and continuous delivery pipelines for reliable releases."
  },
  {
    title: "Launch & Optimize",
    text: "Deploy to scalable infrastructure, monitor key metrics, and partner long-term to iterate and grow."
  }
];

const portfolio = [
  {
    name: "Nova SaaS Dashboard",
    description: "Analytics platform redesign that drove 41% conversion lift with responsive dashboards and custom charting.",
    tags: ["SaaS", "Design System", "Next.js"]
  },
  {
    name: "Atlas Commerce",
    description: "Composable storefront with personalized product discovery, headless CMS, and global Edge deployments.",
    tags: ["eCommerce", "Headless", "Edge"]
  },
  {
    name: "Pulse Health Portal",
    description: "HIPAA-compliant patient portal integrating telehealth, wearable integrations, and realtime care teams.",
    tags: ["Healthcare", "Web App", "Integration"]
  }
];

const testimonials = [
  {
    name: "Madison Grey",
    role: "VP Product, Orbit",
    quote: "They elevated our entire digital experience. From discovery to launch, the team executed flawlessly and shipped ahead of schedule."
  },
  {
    name: "Chase Mitchell",
    role: "CTO, LumenLabs",
    quote: "Scalable architecture, automated testing, and zero-downtime deploys. They feel like an embedded product team, not an agency."
  },
  {
    name: "Isabella Flores",
    role: "Founder, Bloom Studio",
    quote: "The design system and component library transformed the way our designers and engineers collaborate. Incredible craftsmanship."
  }
];

const pricing = [
  {
    title: "Launch",
    price: "$4,500",
    period: "per project",
    description: "Ideal for early-stage startups validating a new product or marketing site.",
    features: [
      "Strategy workshop",
      "Responsive marketing site",
      "CMS integration",
      "2-week delivery"
    ]
  },
  {
    title: "Scale",
    price: "$7,800",
    period: "per month",
    description: "Cross-functional pod to design, build, and iterate on product surfaces with velocity.",
    features: [
      "Dedicated product squad",
      "Design system creation",
      "Feature development",
      "Analytics & A/B testing"
    ],
    highlight: true
  },
  {
    title: "Enterprise",
    price: "Custom",
    period: "engagement",
    description: "High-touch partnerships with security, compliance, and enterprise governance baked in.",
    features: [
      "Architecture leadership",
      "Compliance enablement",
      "Performance optimization",
      "Embedded enablement team"
    ]
  }
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Pixelforge Studio — Web Development Services</title>
        <meta
          name="description"
          content="Pixelforge Studio is a full-service web development partner building conversion-focused experiences with Next.js, React, and modern tooling."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles.layout}>
        <header className={styles.nav}>
          <div className={styles.navInner}>
            <a className={styles.brand} href="#top" aria-label="Pixelforge Studio home">
              <span className={styles.brandMark}>PS</span>
              Pixelforge Studio
            </a>
            <nav className={styles.navLinks}>
              <a className={styles.navLink} href="#services">
                Services
              </a>
              <a className={styles.navLink} href="#process">
                Process
              </a>
              <a className={styles.navLink} href="#work">
                Work
              </a>
              <a className={styles.navLink} href="#pricing">
                Pricing
              </a>
              <a className={styles.navCta} href="#contact">
                Book a Strategy Call
              </a>
            </nav>
          </div>
        </header>

        <main>
          <section id="top" className={styles.hero}>
            <div className={styles.heroContent}>
              <div className={styles.heroBadge}>Full-stack Web Studio</div>
              <h1 className={styles.heroTitle}>
                We design and build <span>high-performing</span> web experiences.
              </h1>
              <p className={styles.heroDescription}>
                Launch marketing sites, complex web apps, and digital platforms that convert. Our team blends product strategy,
                design intuition, and engineering excellence to ship experiences that scale from first visitor to millions.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#contact">
                  Start a Project
                </a>
                <a className={styles.secondaryButton} href="#work">
                  View Our Work
                </a>
              </div>

              <div className={styles.heroStats}>
                <div className={styles.statCard}>
                  <span className={styles.statValue}>140+</span>
                  <span className={styles.statLabel}>successful launches</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statValue}>320%</span>
                  <span className={styles.statLabel}>avg conversion lift</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statValue}>11 yrs</span>
                  <span className={styles.statLabel}>shipping products</span>
                </div>
              </div>
            </div>

            <div className={styles.heroVisual} role="presentation">
              <div className={styles.visualGrid}>
                <div className={styles.visualCard}>
                  <div className={styles.visualTitle}>Experience-first</div>
                  <p className={styles.visualText}>
                    Dual-track sprints align strategy, design, and engineering to move faster without sacrificing craft.
                  </p>
                </div>
                <div className={styles.visualCard}>
                  <div className={styles.visualTitle}>Performance obsessed</div>
                  <p className={styles.visualText}>
                    Optimized Core Web Vitals, edge caching, and automated QA ensure reliable outcomes post-launch.
                  </p>
                </div>
                <div className={styles.visualCard}>
                  <div className={styles.visualTitle}>Your embedded team</div>
                  <p className={styles.visualText}>
                    We work directly with founders, marketing, and product teams—integrated into your stack and culture.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="services" className={`${styles.section} ${styles.sectionAlt}`}>
            <div className={styles.sectionInner}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Services engineered for impact</h2>
                <p className={styles.sectionDescription}>
                  Full-spectrum support from discovery to launch. Pick a service pod or partner long-term for continuous iteration across your
                  product lifecycle.
                </p>
              </div>
              <div className={`${styles.grid} ${styles.gridThree}`}>
                {services.map((service) => (
                  <div key={service.title} className={styles.card}>
                    <div className={styles.cardIcon} aria-hidden>
                      {service.icon}
                    </div>
                    <h3 className={styles.cardTitle}>{service.title}</h3>
                    <p className={styles.cardText}>{service.description}</p>
                    <div className={styles.tagList}>
                      {service.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="process" className={styles.section}>
            <div className={styles.sectionInner}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>A proven playbook</h2>
                <p className={styles.sectionDescription}>
                  Our methodology is honed across hundreds of launches. Expect clarity, transparent communication, and predictable velocity.
                </p>
              </div>
              <div className={styles.process}>
                {process.map((step, index) => (
                  <div key={step.title} className={styles.processItem}>
                    <div className={styles.processStep}>{index + 1}</div>
                    <div className={styles.processContent}>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="work" className={`${styles.section} ${styles.sectionAlt}`}>
            <div className={styles.sectionInner}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Recent partnerships</h2>
                <p className={styles.sectionDescription}>
                  We co-create with ambitious teams across SaaS, eCommerce, healthcare, fintech, and emerging tech.
                </p>
              </div>
              <div className={styles.portfolioGrid}>
                {portfolio.map((project) => (
                  <article key={project.name} className={styles.portfolioCard}>
                    <div className={styles.portfolioImage}>{project.name}</div>
                    <div className={styles.portfolioContent}>
                      <p>{project.description}</p>
                      <div className={styles.portfolioTags}>
                        {project.tags.map((tag) => (
                          <span key={tag} className={styles.tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionInner}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Leaders trust Pixelforge</h2>
                <p className={styles.sectionDescription}>
                  Teams partner with us for speed, reliability, and deep technical expertise across the product development lifecycle.
                </p>
              </div>
              <div className={styles.testimonialGrid}>
                {testimonials.map((testimonial) => (
                  <figure key={testimonial.name} className={styles.testimonial}>
                    <div className={styles.quoteMark} aria-hidden>
                      “
                    </div>
                    <p>{testimonial.quote}</p>
                    <figcaption className={styles.testimonialFooter}>
                      <div className={styles.avatar}>{testimonial.name.slice(0, 2).toUpperCase()}</div>
                      <div>
                        <strong>{testimonial.name}</strong>
                        <div>{testimonial.role}</div>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section id="pricing" className={`${styles.section} ${styles.sectionAlt}`}>
            <div className={styles.sectionInner}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>Engagement models</h2>
                <p className={styles.sectionDescription}>
                  Flexible collaboration built for clarity and outcomes. Choose a project-based launch, retain an agile squad, or craft an
                  enterprise partnership.
                </p>
              </div>
              <div className={styles.priceGrid}>
                {pricing.map((plan) => (
                  <div
                    key={plan.title}
                    className={`${styles.priceCard} ${plan.highlight ? styles.highlight : ""}`}
                  >
                    <div className={styles.priceHeader}>
                      <h3>{plan.title}</h3>
                      <div className={styles.priceValue}>
                        {plan.price} <span>{plan.period}</span>
                      </div>
                    </div>
                    <p className={styles.cardText}>{plan.description}</p>
                    <ul className={styles.featureList}>
                      {plan.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <a className={styles.primaryButton} href="#contact">
                      Book intro call
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className={styles.ctaSection}>
            <div className={styles.ctaInner}>
              <div>
                <h2>Ready to build something remarkable?</h2>
                <p>
                  Share your goals and we&apos;ll align on scope, budget, and the fastest path to launch. Average kickoff within 7 business
                  days.
                </p>
              </div>
              <div className={styles.ctaActions}>
                <a className={styles.primaryButton} href="mailto:hello@pixelforge.studio">
                  hello@pixelforge.studio
                </a>
                <div className={styles.ctaNumber}>+1 (415) 555-0199</div>
              </div>
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerSection}>
              <div className={styles.brand}>
                <span className={styles.brandMark}>PS</span>
                Pixelforge Studio
              </div>
              <p>Crafting resilient digital products for high-growth teams worldwide.</p>
            </div>
            <div className={styles.footerSection}>
              <h4>Services</h4>
              <div className={styles.footerLinks}>
                <span>Product Strategy</span>
                <span>Web App Development</span>
                <span>Design Systems</span>
                <span>Performance Optimization</span>
              </div>
            </div>
            <div className={styles.footerSection}>
              <h4>Company</h4>
              <div className={styles.footerLinks}>
                <span>About</span>
                <span>Careers</span>
                <span>Partner Program</span>
                <span>Privacy Policy</span>
              </div>
            </div>
            <div className={styles.footerSection}>
              <h4>Contact</h4>
              <div className={styles.footerLinks}>
                <span>hello@pixelforge.studio</span>
                <span>+1 (415) 555-0199</span>
                <span>210 Market Street, San Francisco</span>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <div>© {new Date().getFullYear()} Pixelforge Studio. All rights reserved.</div>
            <div className={styles.footerSocial}>
              <span>LinkedIn</span>
              <span>Dribbble</span>
              <span>GitHub</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
