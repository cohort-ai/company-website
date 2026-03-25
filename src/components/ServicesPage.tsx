import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { InsightRail } from "@/components/ui/InsightRail";

const engineeringFeatures = [
  "Rapid Prototyping & MVP Development",
  "AI-Powered Workflow Automation",
  "Production-Ready API & System Integration",
  "Custom AI Agent Design & Deployment",
  "Ongoing Performance Monitoring & Iteration",
];

const assessmentCards = [
  {
    title: "Readiness Audit",
    description:
      "We evaluate your current systems, data, and team capabilities to give you an honest picture of where AI will actually help — and where it won't.",
    accent: "bg-surface-elevated",
  },
  {
    title: "Workflow Mapping",
    description:
      "We map out how your business and development teams actually work day-to-day, then pinpoint exactly where AI can save the most time and money.",
    accent: "bg-surface",
  },
  {
    title: "ROI Projection",
    description:
      "Before you spend a dollar, we build a realistic business case — what it costs, what it returns, and how long it takes. No hand-waving, just numbers.",
    accent: "bg-surface-elevated",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-background pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <p className="font-sans text-xs uppercase tracking-[0.25em] text-secondary font-semibold mb-4">
                Our Services
              </p>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.9] text-foreground">
                Pragmatic AI
                <br />
                for the real
                <br />
                world.
              </h1>
            </div>
            <div>
              <p className="font-sans text-lg text-muted-foreground leading-relaxed max-w-lg">
                From process evaluation to production deployment. We partner with
                SMEs and enterprises to build AI systems that deliver measurable
                value — not just impressive demos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service 01: AI Product Engineering */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <span className="font-serif text-xl text-secondary">01</span>
                <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                  Service
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                AI Product
                <br />
                Engineering
              </h2>
              <p className="font-sans text-lg text-muted-foreground leading-relaxed">
                Moving from concept to production requires more than a prompt. We
                build solid, scalable AI applications — from intelligent agents
                to full automation systems — designed to work reliably in
                real business environments.
              </p>
              <div className="space-y-3 pt-4">
                {engineeringFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="flex-shrink-0 h-5 w-5 rounded-full bg-secondary/15 flex items-center justify-center">
                      <Check className="h-3 w-3 text-secondary" />
                    </div>
                    <span className="font-sans text-sm text-foreground">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="aspect-[4/3] bg-surface-elevated rounded-sm overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop&q=80&auto=format"
                alt="Server infrastructure"
                className="w-full h-full object-cover grayscale opacity-60"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service 02: Strategic Assessment */}
      <section className="bg-background py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-16">
            <div className="flex items-center gap-3 mb-6">
              <span className="font-serif text-xl text-secondary">02</span>
              <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                Service
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
              Strategic Assessment
            </h2>
            <p className="font-sans text-lg text-muted-foreground leading-relaxed">
              Identifying the highest-leverage opportunities for AI conversion
              within your existing workflows. We evaluate both business processes
              and development pipelines to find where intelligence creates the
              most value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {assessmentCards.map((card) => (
              <InsightRail key={card.title} className={card.accent}>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                  {card.title}
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </InsightRail>
            ))}
          </div>
        </div>
      </section>

      {/* Service 03: Enterprise Architecture */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-surface-elevated rounded-sm overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=400&fit=crop&q=80&auto=format"
                  alt="Data visualization"
                  className="w-full h-full object-cover grayscale opacity-60"
                />
              </div>
              <div className="aspect-square bg-surface-elevated rounded-sm flex items-center justify-center">
                <div className="text-center px-4">
                  <div className="font-serif text-4xl font-bold text-foreground">
                    Built to
                  </div>
                  <div className="font-serif text-4xl font-bold text-secondary">
                    Last
                  </div>
                  <div className="font-sans text-xs uppercase tracking-widest text-muted-foreground mt-3">
                    Production-Grade
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-surface-elevated rounded-sm overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=400&fit=crop&q=80&auto=format"
                  alt="Enterprise architecture"
                  className="w-full h-full object-cover grayscale opacity-60"
                />
              </div>
              <div className="aspect-square bg-surface-elevated rounded-sm overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=400&fit=crop&q=80&auto=format"
                  alt="Modern office"
                  className="w-full h-full object-cover grayscale opacity-60"
                />
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <span className="font-serif text-xl text-secondary">03</span>
                <span className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
                  Service
                </span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                Enterprise
                <br />
                Architecture
              </h2>
              <p className="font-sans text-lg text-muted-foreground leading-relaxed">
                AI is only as powerful as the systems it sits on. We help you
                get your data, infrastructure, and processes in order — so that
                every AI investment builds on a solid foundation and keeps
                delivering value long after launch.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                  <span className="font-sans text-sm text-foreground">
                    Cloud & Infrastructure Design
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                  <span className="font-sans text-sm text-foreground">
                    Data Organization & Integration
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-secondary flex-shrink-0" />
                  <span className="font-sans text-sm text-foreground">
                    Security & Compliance Setup
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-background py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-strong/8 via-transparent to-secondary/8" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Ready to define
            <br />
            your <span className="text-primary">Cohort?</span>
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Whether you need a full AI system built from scratch or a strategic
            assessment of your current workflows, we're ready to partner with
            you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 bg-gradient-to-r from-secondary to-secondary-strong text-secondary-foreground rounded-sm transition-opacity hover:opacity-90"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
