import { Link } from "react-router-dom";
import { ArrowRight, Cpu, Search, Settings } from "lucide-react";
import { InsightRail } from "@/components/ui/InsightRail";

const pillars = [
  {
    number: "01",
    title: "Build",
    subtitle: "AI Product Engineering",
    description:
      "From rapid prototyping to production-grade systems. We build solid, scalable AI applications — intelligent agents, workflow automation, and full AI systems that deliver measurable results.",
    icon: Cpu,
  },
  {
    number: "02",
    title: "Assess",
    subtitle: "Strategic Assessment",
    description:
      "We look at how your business actually runs and find where AI will make the biggest difference. Honest assessments, clear priorities, and realistic projections.",
    icon: Search,
  },
  {
    number: "03",
    title: "Optimize",
    subtitle: "Enterprise Architecture",
    description:
      "AI is only as good as the systems it runs on. We help you get your data, infrastructure, and processes in order so your AI investments keep delivering value.",
    icon: Settings,
  },
];

const testimonials = [
  {
    company: "Gemstone Lab",
    quote:
      "With Cohort's AI Advisory, we discovered how AI can help us scale — and just as importantly, how not to use it.",
  },
  {
    company: "Digital Assets Platform",
    quote:
      "Cohort's team guided our AI adoption from idea to production, unlocking new revenue streams.",
    author: "Fred Cox, Founder",
  },
];

const stats = [
  { value: "15+", label: "Years Enterprise Exp." },
  { value: "SME", label: "& Enterprise Focus" },
  { value: "E2E", label: "Idea to Production" },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-background overflow-hidden">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-strong/5 via-transparent to-secondary/5" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-20 lg:py-0">
          {/* Left: Content (8 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-secondary font-semibold">
              Established Intelligence
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.9] text-foreground">
              Transforming
              <br />
              Enterprises with
              <br />
              <span className="text-primary">Strategic AI</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              Leveraging 15+ years of enterprise experience to deliver
              pragmatic, production-grade AI solutions — from strategy
              through to deployment.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest px-7 py-3.5 bg-gradient-to-r from-secondary to-secondary-strong text-secondary-foreground rounded-sm transition-opacity hover:opacity-90"
              >
                Partner With Us
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest px-7 py-3.5 text-foreground border border-outline-variant/30 rounded-sm transition-colors hover:border-foreground/50"
              >
                View Our Methodology
              </Link>
            </div>
          </div>

          {/* Right: Visual element (4 cols) */}
          <div className="lg:col-span-5 hidden lg:flex flex-col gap-6 items-end">
            <div className="w-full aspect-[3/4] bg-surface rounded-sm overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=800&fit=crop&q=80&auto=format"
                alt="Technology infrastructure"
                className="w-full h-full object-cover grayscale opacity-70"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-background/90 to-transparent">
                <p className="font-serif text-lg italic text-foreground/80">
                  "Moving beyond the hype of generative prototypes to the rigor
                  of large-scale delivery."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16 max-w-2xl">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-secondary font-semibold mb-4">
              Core Pillars
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Enterprise AI with
              <br />
              technical rigor.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pillars.map((pillar) => (
              <InsightRail
                key={pillar.number}
                className="group hover:bg-surface-elevated/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-serif text-xl text-secondary">
                    {pillar.number}
                  </span>
                  <pillar.icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-1">
                  {pillar.title}
                </h3>
                <p className="font-sans text-xs uppercase tracking-widest text-secondary mb-4">
                  {pillar.subtitle}
                </p>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {pillar.description}
                </p>
              </InsightRail>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Pedigree / Stats */}
      <section className="bg-background py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <p className="font-sans text-xs uppercase tracking-[0.25em] text-secondary font-semibold">
                Strategic Pedigree
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                Built on decades of
                <br />
                enterprise delivery.
              </h2>
              <p className="font-sans text-lg text-muted-foreground leading-relaxed max-w-lg">
                Our partners bring combined decades of experience across
                large-scale enterprise architecture, product strategy, and
                AI systems design. We don't just advise — we build, ship,
                and iterate alongside you.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-sans text-sm text-secondary hover:text-foreground transition-colors group"
              >
                Meet the team
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-serif text-5xl md:text-6xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="font-sans text-xs uppercase tracking-widest text-muted-foreground mt-2">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-secondary font-semibold mb-4">
            Industry Endorsements
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-16">
            Trusted by innovators.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t) => (
              <InsightRail key={t.company} className="space-y-4">
                <p className="font-serif text-xl md:text-2xl italic text-foreground leading-relaxed">
                  "{t.quote}"
                </p>
                <div>
                  <p className="font-sans text-sm font-semibold text-foreground">
                    {t.company}
                  </p>
                  {t.author && (
                    <p className="font-sans text-xs text-muted-foreground mt-1">
                      — {t.author}
                    </p>
                  )}
                </div>
              </InsightRail>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative bg-background py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-strong/8 via-transparent to-secondary/8" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Ready to define your
            <br />
            <span className="text-primary">AI strategy?</span>
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Book a strategy session with our partners. No sales pitch — just a
            candid assessment of where AI can create real value for your
            business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 bg-gradient-to-r from-secondary to-secondary-strong text-secondary-foreground rounded-sm transition-opacity hover:opacity-90"
            >
              Book a Strategy Session
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 text-foreground border border-outline-variant/30 rounded-sm transition-colors hover:border-foreground/50"
            >
              Review Our Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
