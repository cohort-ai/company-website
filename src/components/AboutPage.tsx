import { Link } from "react-router-dom";
import { ArrowRight, Linkedin } from "lucide-react";
import { InsightRail } from "@/components/ui/InsightRail";
import rafalPhoto from "@/assets/images/team/rafal.png";
import tonyPhoto from "@/assets/images/team/tony.jpg";

const stats = [
  { value: "15+", label: "Years Industry Exp." },
  { value: "E2E", label: "Idea to Production" },
  { value: "100%", label: "Pragmatic Execution" },
];

const team = [
  {
    name: "Rafal Koziarz",
    role: "Technical Partner",
    photo: rafalPhoto,
    bio: "With over 15 years in IT architecture and large-scale delivery, Rafal specializes in the 'hard problems' of engineering — building systems that scale, integrating AI into legacy environments, and turning prototypes into production-grade platforms.",
    tags: ["IT Architecture", "Scalability", "Engineering Lead"],
    linkedin: "https://www.linkedin.com/in/rafalkoziarz/",
    imagePosition: "right" as const,
  },
  {
    name: "Tony Ng",
    role: "Strategy Partner",
    photo: tonyPhoto,
    bio: "A veteran of the tech ecosystem with deep experience across startups and enterprise. Tony brings 15+ years of strategic engineering and product leadership across London, New York, and Hong Kong to every engagement.",
    tags: ["Product Strategy", "Strategic Growth", "Market Insight"],
    linkedin: "https://www.linkedin.com/in/tonyktng/",
    imagePosition: "left" as const,
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-background pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-secondary font-semibold mb-4">
            About Cohort
          </p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.9] text-foreground max-w-4xl">
            Pragmatic AI for
            <br />
            the Real World.
          </h1>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <InsightRail className="p-8 md:p-12">
              <p className="font-serif text-2xl md:text-3xl text-foreground leading-relaxed mb-6">
                Moving beyond the hype of generative prototypes to the rigor
                of large-scale delivery.
              </p>
              <p className="font-sans text-base text-muted-foreground leading-relaxed">
                We founded Cohort on a simple belief: AI adoption shouldn't
                require a leap of faith. It requires experienced engineers and
                strategists who've built and shipped at scale — who understand
                that the gap between a compelling demo and a production system is
                where most initiatives fail. We exist to bridge that gap.
              </p>
            </InsightRail>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-background py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-secondary font-semibold mb-4">
              The Partners
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Meet the team.
            </h2>
          </div>

          <div className="space-y-24 lg:space-y-32">
            {team.map((member) => (
              <div
                key={member.name}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  member.imagePosition === "left" ? "" : "lg:[direction:rtl]"
                }`}
              >
                {/* Image */}
                <div className="lg:[direction:ltr]">
                  <div className="aspect-[4/5] bg-surface rounded-sm overflow-hidden">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-6 lg:[direction:ltr]">
                  <h3 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                    {member.name}
                  </h3>
                  <p className="font-sans text-xs uppercase tracking-widest text-secondary font-semibold">
                    {member.role}
                  </p>
                  <p className="font-sans text-lg text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {member.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 font-sans text-xs tracking-wider text-muted-foreground bg-surface-elevated border border-outline-variant/20 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-sans text-sm text-muted-foreground hover:text-secondary transition-colors pt-2"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-3 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="font-sans text-xs uppercase tracking-widest text-muted-foreground mt-3">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
            Ready to move beyond
            <br />
            prototypes?
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Let's discuss how pragmatic AI can transform your business
            operations. No hype, no jargon — just a candid conversation about
            what's possible.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest px-8 py-4 bg-gradient-to-r from-secondary to-secondary-strong text-secondary-foreground rounded-sm transition-opacity hover:opacity-90"
          >
            Connect with the Partners
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
