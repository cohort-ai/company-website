import { Link } from "react-router-dom";
import { Mail, CheckCircle, AlertCircle, ArrowLeft, Heart, Brain, Handshake } from "lucide-react";
import { InsightRail } from "@/components/ui/InsightRail";
import { useState } from "react";
import { mailerlite } from "@/services/mailerlite";

const MAILERLITE_GROUP = "recruitment-ai";

const features = [
  {
    title: "Personalized Career Coaching",
    description:
      "Our AI helps candidates explore their career goals, providing tailored guidance and building profiles that go beyond resumes to include aspirations and potential.",
    icon: Heart,
  },
  {
    title: "Intelligent Job & Team Profiling",
    description:
      "We analyze job roles and hiring teams deeply to identify critical success factors, ensuring candidates are matched not just by skills but by fit and potential.",
    icon: Brain,
  },
  {
    title: "Human-AI Collaboration",
    description:
      "Workforce augments recruiters by automating routine tasks while preserving human judgment for nuanced decisions, creating a balanced hiring process.",
    icon: Handshake,
  },
];

export default function AIRecruitmentPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const result = await mailerlite.addSubscriber(email, MAILERLITE_GROUP);

    if (result.success) {
      setStatus("success");
      setEmail("");
    } else {
      setStatus("error");
      console.error("MailerLite error:", result.error);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-background pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="h-3 w-3" />
            Back to Services
          </Link>
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-secondary font-semibold mb-4">
            Product
          </p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.9] text-foreground max-w-4xl">
            Human-Centric AI
            <br />
            for Smarter
            <br />
            <span className="text-primary">Recruitment.</span>
          </h1>
          <p className="font-sans text-lg text-muted-foreground mt-6 max-w-2xl leading-relaxed">
            Workforce is an AI-powered virtual recruitment agent designed to
            transform hiring by combining intelligent technology with
            personalized career coaching.
          </p>
        </div>
      </section>

      {/* Waitlist */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-center mb-4">
              Get Early Access
            </h2>
            <p className="font-sans text-base text-muted-foreground text-center mb-8">
              Be among the first to experience the future of recruitment.
            </p>

            {status === "success" ? (
              <div className="bg-secondary/10 p-8 rounded-sm text-center">
                <CheckCircle className="h-10 w-10 text-secondary mx-auto mb-4" />
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  You're on the list!
                </h3>
                <p className="font-sans text-sm text-muted-foreground">
                  We'll notify you when Workforce launches.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    disabled={status === "loading"}
                    className="flex-1 bg-transparent border-0 border-b border-outline-variant px-0 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-b-2 focus:border-primary outline-none transition-colors font-sans text-sm"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center justify-center gap-2 font-sans text-xs font-bold uppercase tracking-widest px-6 py-3 bg-gradient-to-r from-secondary to-secondary-strong text-secondary-foreground rounded-sm transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {status === "loading" ? (
                      "Joining..."
                    ) : (
                      <>
                        <Mail className="h-4 w-4" />
                        Join Waitlist
                      </>
                    )}
                  </button>
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 text-destructive font-sans text-sm">
                    <AlertCircle className="h-4 w-4" />
                    Something went wrong. Please try again.
                  </div>
                )}

                <p className="font-sans text-xs text-muted-foreground text-center">
                  No spam, unsubscribe at any time.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-background py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature) => (
              <InsightRail key={feature.title}>
                <feature.icon className="h-6 w-6 text-secondary mb-4" />
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </InsightRail>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
