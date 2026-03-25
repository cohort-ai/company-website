import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowRight, Linkedin, MapPin } from "lucide-react";

const SERVICE_ID = "service_l97mruk";
const TEMPLATE_ID = "template_tnp2onj";
const PUBLIC_KEY = "q75gBBMSjQY2tOkhV";

export default function ContactPage() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<null | "success" | "error">(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    if (!form.current) return;
    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(
        () => {
          setStatus("success");
          setLoading(false);
          form.current?.reset();
        },
        () => {
          setStatus("error");
          setLoading(false);
        }
      );
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-background pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-secondary font-semibold mb-4">
            Get In Touch
          </p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.9] text-foreground max-w-3xl">
            Forge the future
            <br />
            of <span className="text-primary">Intelligence.</span>
          </h1>
          <p className="font-sans text-lg text-muted-foreground mt-6 max-w-2xl leading-relaxed">
            We partner with visionary enterprises to solve their most complex AI
            infrastructure and strategy challenges. Begin the conversation below.
          </p>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="bg-surface py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12 lg:gap-16">
            {/* Form */}
            <div className="relative bg-surface-lowest p-8 md:p-12 rounded-sm">
              {/* Left accent line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-secondary" />

              <form
                ref={form}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="font-sans text-xs uppercase tracking-widest font-semibold text-muted-foreground">
                      Name
                    </label>
                    <input
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className="w-full bg-transparent border-0 border-b border-outline-variant px-0 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-b-2 focus:border-primary outline-none transition-colors font-sans text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-sans text-xs uppercase tracking-widest font-semibold text-muted-foreground">
                      Company
                    </label>
                    <input
                      name="company"
                      required
                      autoComplete="organization"
                      placeholder="Your company"
                      className="w-full bg-transparent border-0 border-b border-outline-variant px-0 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-b-2 focus:border-primary outline-none transition-colors font-sans text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="font-sans text-xs uppercase tracking-widest font-semibold text-muted-foreground">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className="w-full bg-transparent border-0 border-b border-outline-variant px-0 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-b-2 focus:border-primary outline-none transition-colors font-sans text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-sans text-xs uppercase tracking-widest font-semibold text-muted-foreground">
                      Phone
                    </label>
                    <input
                      name="number"
                      autoComplete="tel"
                      placeholder="+852 ..."
                      className="w-full bg-transparent border-0 border-b border-outline-variant px-0 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-b-2 focus:border-primary outline-none transition-colors font-sans text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-sans text-xs uppercase tracking-widest font-semibold text-muted-foreground">
                    Tell us about your AI challenge
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Describe the scale and scope of the strategic problem you are facing..."
                    className="w-full bg-transparent border-0 border-b border-outline-variant px-0 py-3 text-foreground placeholder:text-muted-foreground/50 focus:border-b-2 focus:border-primary outline-none transition-colors font-sans text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-widest px-8 py-4 bg-gradient-to-r from-secondary to-secondary-strong text-secondary-foreground rounded-sm transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Initiate Consultation"}
                  {!loading && <ArrowRight className="h-4 w-4" />}
                </button>

                {status === "success" && (
                  <div className="font-sans text-sm text-secondary">
                    Message sent successfully. We'll be in touch within 24 hours.
                  </div>
                )}
                {status === "error" && (
                  <div className="font-sans text-sm text-destructive">
                    Something went wrong. Please try again or reach out via
                    LinkedIn.
                  </div>
                )}
              </form>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <div className="bg-surface-lowest p-8 rounded-sm space-y-8">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Direct Inquiries
                  </h3>
                  <a
                    href="https://www.linkedin.com/company/107527298"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 group"
                  >
                    <Linkedin className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-sans text-sm font-semibold text-foreground group-hover:text-secondary transition-colors">
                        LinkedIn
                      </p>
                      <p className="font-sans text-xs text-muted-foreground mt-1 leading-relaxed">
                        Join our network for strategic insights and industry
                        updates.
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-surface-lowest p-8 rounded-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-serif text-lg font-bold text-foreground">
                      Global Presence
                    </h4>
                    <p className="font-sans text-xs text-muted-foreground mt-2 leading-relaxed">
                      Headquartered in Hong Kong.
                      <br />
                      Operating worldwide.
                    </p>
                  </div>
                </div>
              </div>

              {/* Visual accent */}
              <div className="aspect-square bg-surface-elevated rounded-sm overflow-hidden hidden lg:block">
                <img
                  src="https://images.unsplash.com/photo-1478860409698-8707f313ee8b?w=400&h=400&fit=crop&q=80&auto=format"
                  alt="Architectural detail"
                  className="w-full h-full object-cover grayscale opacity-50"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
