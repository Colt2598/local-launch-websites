import React, { useState } from "react";
import { motion } from "framer-motion";


function Button({ children, className = "", variant = "default", type = "button", disabled = false, onClick }) {
  const variantClasses =
    variant === "outline"
      ? "border border-white/20 bg-white/5 text-white hover:bg-white/10"
      : "";

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center font-medium transition-colors ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

function Icon({ name, size = 20, className = "" }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": "true",
  };

  const icons = {
    phone: (
      <svg {...commonProps}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.48-1.2a2 2 0 0 1 2.11-.45c.83.3 1.7.51 2.6.63A2 2 0 0 1 22 16.92Z" />
      </svg>
    ),
    star: (
      <svg {...commonProps}>
        <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" />
      </svg>
    ),
    pin: (
      <svg {...commonProps}>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    check: (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    ),
    arrow: (
      <svg {...commonProps}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    ),
    clock: (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    shield: (
      <svg {...commonProps}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    ),
  };

  return icons[name] || null;
}

const benefits = ["Simple pricing", "Fast turnaround", "Built for local businesses"];

const services = [
  {
    icon: "clock",
    title: "Clean, modern design",
    text: "A polished layout that makes your business look trustworthy on any device.",
    features: [
      "Mobile-first design",
      "Fast loading speeds",
      "Professional layout",
    ],
  },
  {
    icon: "shield",
    title: "Built to get customers",
    text: "Every section is designed to guide visitors toward contacting you.",
    features: [
      "Clear call-to-action buttons",
      "Lead capture form",
      "Trust-building sections",
    ],
  },
  {
    icon: "phone",
    title: "Everything you need",
    text: "All the essential pieces a small business website should have.",
    features: [
      "Services section",
      "Reviews/testimonials",
      "Contact + location info",
    ],
  },
];

const businessTypes = [
  "Restaurants",
  "Contractors",
  "Cleaning Services",
  "Barbers & Salons",
  "Gyms & Trainers",
  "Landscapers",
  "Auto Detailers",
  "Local Shops",
];

const processSteps = [
  {
    step: "01",
    title: "Tell me about the business",
    text: "We collect the basics: services, location, photos, contact info, and the main goal of the website.",
  },
  {
    step: "02",
    title: "I build the first version",
    text: "You get a clean homepage with clear sections, strong copy, and a layout designed to make the business look professional.",
  },
  {
    step: "03",
    title: "We revise and launch",
    text: "We make simple changes, connect the domain, and get the site ready for customers to visit.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    eyebrow: "Basic Presence",
    price: "$499",
    subprice: "+ $25/month hosting & maintenance",
    description: "A simple one-page website for businesses that just need to look professional online.",
    features: [
      "1-page scroll layout",
      "Mobile-friendly design",
      "Call, text, and email buttons",
      "Basic SEO setup",
    ],
    note: "Best for basic needs only",
    cta: "Get Started",
  },
  {
    name: "Monthly",
    eyebrow: "Most Chosen",
    price: "$175/month",
    subprice: "12-month minimum — everything included",
    description: "Start with $0 today and get the full website, hosting, updates, and support included in one monthly plan.",
    features: [
      "$0 upfront to start",
      "Full website build included",
      "Hosting & maintenance included",
      "Unlimited small edits",
      "Priority support",
    ],
    note: "Best for businesses that want a simple monthly option",
    featured: true,
    cta: "Start for $0",
  },
  {
    name: "Business",
    eyebrow: "Pay Upfront",
    price: "$1,799",
    subprice: "+ $25/month hosting & maintenance",
    description: "A complete website for businesses that want a stronger online presence and lead-focused layout.",
    features: [
      "Full multi-section website",
      "Services + reviews sections",
      "Lead/contact forms",
      "Conversion-focused design",
      "Launch support",
    ],
    note: "Best for businesses ready to invest upfront",
    cta: "Get My Website",
  },
];

const faqs = [
  {
    question: "How long does it take to get a website?",
    answer: "Most websites are ready within a few days to about a week, depending on how quickly we get your business info and any revisions needed.",
  },
  {
    question: "Do I need to already have a domain?",
    answer: "No. If the business does not have a domain yet, we can help choose one and connect it during launch.",
  },
  {
    question: "Can this work for any type of small business?",
    answer: "Yes. The layout can be customized for service businesses, restaurants, local shops, personal brands, and more.",
  },
  {
    question: "Can I request changes after the website is done?",
    answer: "Yes. Small revisions are part of the launch process, and ongoing updates can be handled through a monthly care plan.",
  },
];

function runSanityChecks() {
  if (typeof console === "undefined") return;

  console.assert(benefits.length === 3, "Expected exactly three hero benefits.");
  console.assert(services.length === 3, "Expected exactly three service cards.");
  console.assert(businessTypes.length >= 6, "Expected at least six business types.");
  console.assert(processSteps.length === 3, "Expected exactly three process steps.");
  console.assert(pricingPlans.length === 3, "Expected exactly three pricing plans.");
  console.assert(faqs.length >= 3, "Expected at least three FAQs.");
  console.assert(
    services.every((service) => service.icon && service.title && service.text),
    "Every service must include an icon, title, and text."
  );
  console.assert(
    pricingPlans.every((plan) => plan.name && plan.price && plan.features.length > 0),
    "Every pricing plan must include a name, price, and at least one feature."
  );
  console.assert(
    faqs.every((faq) => faq.question && faq.answer),
    "Every FAQ must include a question and answer."
  );
}

runSanityChecks();

export default function LocalBusinessHomepage() {
  const [formStatus, setFormStatus] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    type: "",
    message: "",
  });

  function scrollToContact() {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.name.trim() || !formData.contact.trim() || !formData.type || !formData.message.trim()) {
      setFormError("Please fill out all fields before submitting.");
      return;
    }

    setFormError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xdabdkyb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "New website quote request from LocalLaunch",
          business_name: formData.name.trim(),
          contact_info: formData.contact.trim(),
          business_type: formData.type,
          website_goal: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setFormStatus("Thanks! Your website request has been received.");
      setFormData({
        name: "",
        contact: "",
        type: "",
        message: "",
      });
    } catch (error) {
      setFormError("Something went wrong. Please try again or contact me directly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (formError) setFormError("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="text-xl font-bold tracking-tight">
            Local<span className="text-blue-400">Launch</span>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-neutral-300 md:flex">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#process" className="hover:text-white">Process</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>

          <Button onClick={scrollToContact} className="rounded-2xl bg-sky-500 px-4 py-2 text-sm text-neutral-950 shadow-lg shadow-sky-500/20 hover:bg-sky-400 sm:px-5 sm:text-base">
            <span className="sm:hidden">Get Plan</span>
            <span className="hidden sm:inline">Get Your Website Plan</span>
          </Button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-6 py-24 md:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.16),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(30,64,175,0.18),transparent_35%)]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-200">
                <Icon name="star" size={16} /> Websites for small businesses
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-7xl">
                A clean website that makes people trust your business and actually reach out.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-300">
                Affordable, clean, mobile-friendly websites for local businesses that need to look professional, explain what they offer, and turn visitors into real leads.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button onClick={scrollToContact} className="h-12 w-full rounded-2xl bg-sky-500 px-7 text-base text-neutral-950 shadow-lg shadow-sky-500/20 hover:bg-sky-400 sm:w-auto">
                  See What Your Website Could Look Like <Icon name="arrow" size={18} className="ml-2" />
                </Button>
                <a href="#services">
                  <Button variant="outline" className="h-12 w-full rounded-2xl border-white/20 bg-white/5 px-7 text-base text-white hover:bg-white/10 sm:w-auto">
                    See What’s Included
                  </Button>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-5 text-sm text-neutral-300">
                {benefits.map((benefit) => (
                  <span key={benefit} className="flex items-center gap-2">
                    <Icon name="check" size={18} className="text-sky-400" /> {benefit}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl"
            >
              <div className="rounded-[1.5rem] bg-neutral-900 p-6">
                <div className="mb-6 overflow-hidden rounded-[1.25rem] border border-white/10 bg-neutral-900">
                  <img
                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop"
                    alt="Small business owners smiling and working"
                    className="h-64 w-full object-cover object-center"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop";
                    }}
                  />
                  <div className="bg-neutral-900 p-4">
                    <h3 className="text-lg font-semibold text-white">Real websites for real businesses</h3>
                    <p className="mt-1 text-sm text-neutral-400">
                      Clean design, clear messaging, and built to turn visitors into paying customers.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-md font-semibold text-white">Designed to convert visitors</h4>
                  <p className="text-sm text-neutral-400">
                    Every section is built with one goal: make it easy for customers to understand your business and take action.
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-white/10 p-4 text-center">
                    <div className="text-2xl font-bold">24h</div>
                    <div className="text-xs text-neutral-400">Response</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4 text-center">
                    <div className="text-2xl font-bold">5★</div>
                    <div className="text-xs text-neutral-400">Rated</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4 text-center">
                    <div className="text-2xl font-bold">100%</div>
                    <div className="text-xs text-neutral-400">Simple</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 bg-white px-6 py-20 text-neutral-950">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Everything a small business website needs.
              </h2>
              <p className="mt-4 text-neutral-600">
                A strong website should quickly show who you are, what you do, why people should trust you, and how to contact you.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {services.map((item) => (
                <Card key={item.title} className="rounded-3xl border-neutral-200 bg-white text-neutral-950 shadow-xl">
                  <CardContent className="p-7">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                      <Icon name={item.icon} size={24} />
                    </div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-7 text-neutral-600">{item.text}</p>

                    <div className="mt-5 space-y-2">
                      {item.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-neutral-700">
                          <Icon name="check" size={16} className="text-sky-500" /> {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 md:p-10">
            <div className="mb-8 max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Built for almost any local business.
              </h2>
              <p className="mt-3 text-neutral-300">
                This template can be adjusted quickly depending on who the client is and what they sell.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
              {businessTypes.map((type) => (
                <div key={type} className="rounded-2xl border border-white/10 bg-neutral-900 px-4 py-4 text-sm font-medium text-neutral-200">
                  {type}
                </div>
              ))}
            </div>
          </div>
        </section>

        

        <section id="process" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                A simple process from idea to launch.
              </h2>
              <p className="mt-4 text-neutral-300">
                The goal is to keep it easy for the business owner and avoid making the project feel overwhelming.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {processSteps.map((item) => (
                <Card key={item.step} className="rounded-3xl border-white/10 bg-white/[0.04] text-white shadow-xl">
                  <CardContent className="p-7">
                    <div className="mb-6 text-5xl font-bold text-blue-500/40">{item.step}</div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-7 text-neutral-300">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-20 bg-neutral-900 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <div className="mb-4 inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-200">
                Simple website packages
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Start simple. Upgrade when you are ready.
              </h2>
              <p className="mt-4 text-neutral-300">
                Most businesses choose the $0 upfront option because it includes everything without a large initial payment.
              </p>
            </div>

            <div className="grid items-stretch gap-6 md:grid-cols-3">
              {pricingPlans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`relative flex h-full rounded-3xl text-white shadow-xl ${
                    plan.featured ? "border-sky-400 bg-sky-500/10 backdrop-blur-sm text-white shadow-2xl shadow-sky-500/10 md:-mt-4 md:mb-4"
                      : "border-white/10 bg-white/[0.04]"
                  }`}
                >
                  {plan.featured ? (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-sky-500 px-4 py-2 text-xs font-bold uppercase tracking-wide text-neutral-950 shadow-lg">
                      Best Value
                    </div>
                  ) : null}

                  <CardContent className="flex h-full w-full flex-col p-7">
                    <div className={`mb-3 text-sm font-semibold ${plan.featured ? "text-sky-300" : "text-sky-300"}`}>
                      {plan.eyebrow}
                    </div>

                    <h3 className="text-2xl font-bold">{plan.name}</h3>
                    <div className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{plan.price}</div>
                    <div className={`mt-2 min-h-10 text-sm ${plan.featured ? "text-sky-100" : "text-neutral-300"}`}>
                      {plan.subprice}
                    </div>
                    <p className={`mt-4 min-h-20 leading-7 ${plan.featured ? "text-sky-50" : "text-neutral-300"}`}>
                      {plan.description}
                    </p>

                    <div className="mt-6 space-y-3">
                      {plan.features.map((feature) => (
                        <div key={feature} className={`flex items-start gap-2 text-sm ${plan.featured ? "text-white" : "text-neutral-200"}`}>
                          <Icon name="check" size={17} className="mt-0.5 shrink-0 text-sky-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className={`mt-6 rounded-2xl p-4 text-sm ${plan.featured ? "bg-white/10 text-sky-100 border border-white/10" : "bg-white/5 text-neutral-300"}`}>
                      {plan.note}
                    </div>

                    <div className="mt-auto pt-7">
                      <Button
                        onClick={scrollToContact}
                        className={`h-12 w-full rounded-2xl shadow-lg ${
                          plan.featured
                            ? "bg-white text-sky-700 shadow-white/10 hover:bg-sky-50"
                            : "bg-white text-neutral-950 hover:bg-neutral-200"
                        }`}
                      >
                        {plan.cta}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-neutral-400">
              Not sure which option fits? Start with the quote form and I’ll recommend the best path based on your business.
            </p>
          </div>
        </section>

        <section id="reviews" className="bg-white px-6 py-20 text-neutral-950">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                  Help customers trust you faster.
                </h2>
                <p className="mt-4 text-lg leading-8 text-neutral-600">
                  Most people check your business online before they call. A clean website helps you look real, trustworthy, and easy to work with.
                </p>
              </div>

              <Card className="rounded-3xl border-neutral-200 shadow-xl">
                <CardContent className="p-8">
                  <div className="mb-4 flex gap-1 text-sky-500" aria-label="Five star review">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Icon key={star} name="star" size={20} />
                    ))}
                  </div>
                  <p className="text-xl leading-8 text-neutral-800">
                    “The site looked clean, loaded fast, and made our business look way more professional. Customers can finally find our services and contact us easily.”
                  </p>
                  <div className="mt-6 font-semibold">Local Landscaping Business</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Questions business owners usually ask.
              </h2>
              <p className="mt-4 text-neutral-300">
                Answering objections upfront makes the website feel easier to buy.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <p className="mt-3 leading-7 text-neutral-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8 text-neutral-950 shadow-2xl shadow-neutral-950/10 md:p-12">
            <div className="grid items-start gap-10 md:grid-cols-2">
              <div>
                <div className="mb-5 inline-flex flex-wrap rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700">
                  Free quote • No pressure • Clear next steps • Usually respond within 24h
                </div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                  Launch a clean website your customers can trust.
                </h2>
                <p className="mt-4 max-w-xl text-lg leading-8 text-neutral-600">
                  Send over the basics and get a simple plan for a website that looks professional, explains your services clearly, and helps customers contact you faster.
                </p>

                <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-4">
                  <div className="text-sm font-semibold text-neutral-800">What happens after you submit</div>
                  <ul className="mt-2 space-y-1 text-sm text-neutral-600">
                    <li>• I respond within 24 hours</li>
                    <li>• You get a simple plan for your website</li>
                    <li>• No pressure to commit</li>
                  </ul>
                </div>

                <div className="mt-8 grid gap-3">
                  {[
                    "Clear homepage built around your business",
                    "Mobile-friendly layout for customers on their phones",
                    "Contact buttons and quote form to capture leads",
                    "Simple launch help so you are not figuring it out alone",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-700">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-neutral-950">
                        <Icon name="check" size={15} />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4">
                    <div className="text-2xl font-bold">1</div>
                    <div className="mt-1 text-sm font-semibold">Request</div>
                    <div className="mt-1 text-xs text-neutral-500">Tell me what you need.</div>
                  </div>
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4">
                    <div className="text-2xl font-bold">2</div>
                    <div className="mt-1 text-sm font-semibold">Build</div>
                    <div className="mt-1 text-xs text-neutral-500">Get the first version.</div>
                  </div>
                  <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4">
                    <div className="text-2xl font-bold">3</div>
                    <div className="mt-1 text-sm font-semibold">Launch</div>
                    <div className="mt-1 text-xs text-neutral-500">Go live with confidence.</div>
                  </div>
                </div>
              </div>

              <Card className="rounded-3xl border-black/10 bg-white text-neutral-950 shadow-2xl">
                <CardContent className="p-7">
                  <h3 className="text-2xl font-bold">Get a free website quote</h3>
                  <p className="mt-2 text-sm text-neutral-600">
                    Tell me a little about your business and I’ll map out your website.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <input
                      disabled={isSubmitting || Boolean(formStatus)}
                      name="name"
                      autoComplete="organization"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500 ${formError && !formData.name ? 'border-red-500' : 'border-neutral-200'}`}
                      placeholder="Business name"
                    />
                    <input
                      disabled={isSubmitting || Boolean(formStatus)}
                      name="contact"
                      autoComplete="email"
                      value={formData.contact}
                      onChange={handleChange}
                      className={`w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500 ${formError && !formData.contact ? 'border-red-500' : 'border-neutral-200'}`}
                      placeholder="Email or phone"
                    />
                    <select
                      disabled={isSubmitting || Boolean(formStatus)}
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                      className={`w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500 ${formError && !formData.type ? 'border-red-500' : 'border-neutral-200'}`}
                    >
                      <option value="" disabled>What type of business?</option>
                      <option>Restaurant</option>
                      <option>Contractor</option>
                      <option>Cleaning service</option>
                      <option>Salon or barber</option>
                      <option>Other small business</option>
                    </select>
                    <textarea
                      disabled={isSubmitting || Boolean(formStatus)}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className={`min-h-28 w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500 ${formError && !formData.message ? 'border-red-500' : 'border-neutral-200'}`}
                      placeholder="What do you want the website to do?"
                    />
                    {formError && (
                      <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                        {formError}
                      </div>
                    )}
                    {!formStatus && (
                      <>
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="h-12 w-full rounded-2xl bg-sky-500 text-neutral-950 shadow-lg shadow-sky-500/20 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                          {isSubmitting ? "Sending..." : "Send Request"}
                          {!isSubmitting ? <Icon name="arrow" size={18} className="ml-2" /> : null}
                        </Button>
                        <div className="mt-2 text-center text-xs text-neutral-500">
                          No pressure. Just a quick plan for your website.
                        </div>
                      </>
                    )}
                    {formStatus ? (
                      <div className="rounded-2xl bg-sky-50 px-4 py-3 text-sm font-medium text-sky-700">
                        {formStatus}
                      </div>
                    ) : null}
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
