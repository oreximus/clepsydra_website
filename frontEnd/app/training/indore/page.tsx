import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, MapPin, PhoneCall } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SITE_URL } from "@/lib/site";

const registrationUrl = "https://forms.gle/2BptJb437jr4ukQn9";
const pageUrl = `${SITE_URL}/training/indore`;
const title = "Free Technical Training in Indore for Students";
const description =
  "Join Clepsydra Technologies’ free, beginner-friendly technical training programme in Indore. Learn web development, app development, AI and automation through practical experience.";
const poster = "/images/training/free-technical-training-indore.jpg";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: "Clepsydra Technologies",
    type: "website",
    locale: "en_IN",
    images: [{ url: poster, width: 1080, height: 1350, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [poster],
  },
};

const topics = [
  { name: "Web development", description: "Learn the foundations of building websites." },
  { name: "App development", description: "Explore how mobile applications are developed." },
  { name: "Artificial intelligence (AI)", description: "Get familiar with AI and its practical applications." },
  { name: "Automation", description: "Explore how technology can simplify repetitive work." },
];

export default function IndoreTrainingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 md:pt-36 pb-20">
        <section aria-labelledby="training-title" className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="mb-5 flex items-center gap-2 font-body text-sm font-semibold text-brand-navy">
                <MapPin className="size-4" aria-hidden="true" />
                Indore, Madhya Pradesh
              </p>
              <p className="mb-4 inline-block rounded-full bg-surface-muted px-4 py-1.5 font-body text-sm font-semibold text-brand-navy">
                Free · Beginner-friendly
              </p>
              <h1 id="training-title" className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-brand-navy-deep leading-tight">
                Free Technical Training Programme for Students in Indore
              </h1>
              <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-muted-foreground">
                Start learning from scratch with Clepsydra Technologies. Develop practical technical skills
                in web and app development, artificial intelligence and automation as you prepare for
                future internship and job opportunities. No prior coding experience is required.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={registrationUrl} className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-navy px-6 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:bg-brand-navy-deep">
                  Register for free <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a href="tel:+919479946909" className="inline-flex items-center gap-2 rounded-lg border border-brand-navy/20 px-5 py-3.5 font-body text-sm font-semibold text-brand-navy transition-colors hover:bg-surface-muted">
                  <PhoneCall className="size-4" aria-hidden="true" /> +91 9479946909
                </a>
              </div>
              <p className="mt-4 font-body text-sm text-muted-foreground">
                Complete the registration form to receive further programme details.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl border border-brand-navy/10 shadow-xl">
              <Image
                src={poster}
                alt="Official Clepsydra Technologies free technical training programme poster: New year, new skills. Learn web and app development, AI and automation in Indore."
                width={1080}
                height={1350}
                sizes="(min-width: 1024px) 440px, (min-width: 640px) 440px, 90vw"
                className="h-auto w-full"
                preload
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="training-topics" className="mt-20 bg-surface-off py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 id="training-topics" className="font-heading text-3xl font-bold text-brand-navy-deep">
              What you will learn
            </h2>
            <p className="mt-3 font-body text-muted-foreground max-w-2xl">
              This free coding and technical skills training is designed for students in Indore who want to learn by doing.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {topics.map((topic) => (
                <li key={topic.name} className="rounded-xl border border-brand-navy/10 bg-white p-6">
                  <h3 className="font-heading text-lg font-semibold text-brand-navy-deep">{topic.name}</h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">{topic.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="training-faq" className="max-w-4xl mx-auto px-6 lg:px-8 pt-16">
          <h2 id="training-faq" className="font-heading text-3xl font-bold text-brand-navy-deep">
            Frequently asked questions
          </h2>
          <dl className="mt-6 divide-y divide-brand-navy/10">
            {[
              ["Is the technical training free?", "Yes. The programme is free to register for and attend."],
              ["Do I need coding experience?", "No. Students can start from scratch. The programme focuses on practical learning."],
              ["Where is the training based?", "Indore, Madhya Pradesh. Further programme details will be shared after registration."],
              ["How do I register?", "Complete the online registration form. For questions, contact Clepsydra Technologies at +91 9479946909."],
            ].map(([question, answer]) => (
              <div key={question} className="py-5">
                <dt className="font-heading font-semibold text-brand-navy-deep">{question}</dt>
                <dd className="mt-2 font-body leading-relaxed text-muted-foreground">{answer}</dd>
              </div>
            ))}
          </dl>
          <a href={registrationUrl} className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-navy px-6 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:bg-brand-navy-deep">
            Register for free <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </section>
      </main>
    </div>
  );
}
