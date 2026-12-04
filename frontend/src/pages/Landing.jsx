import { Link } from 'react-router-dom'
import {
  AlertTriangle, ArrowRight, BadgeCheck, FileSearch, FileText, Fingerprint,
  Layers, Mail, ScanSearch, ShieldCheck, Upload,
} from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import HeroIllustration from '../components/illustrations/HeroIllustration.jsx'
import { GENERATORS } from '../data/generators.js'
import { SITE } from '../data/siteInfo.js'

const STEPS = [
  { icon: Upload, title: 'Upload', text: 'Choose a PNG, JPG or WebP image up to 10 MB.' },
  { icon: FileSearch, title: 'Collect evidence', text: 'Metadata, content credentials, watermarks and pixel forensics are checked.' },
  { icon: Layers, title: 'Weigh evidence', text: 'Signals are compared. Weak or missing signals are treated with caution.' },
  { icon: FileText, title: 'Read the report', text: 'See the result, the reasons for it and what remains unknown.' },
]

const FEATURES = [
  { icon: FileSearch, title: 'Metadata analysis', text: 'Reads EXIF and other embedded fields such as camera model and software.' },
  { icon: BadgeCheck, title: 'C2PA verification', text: 'Checks signed Content Credentials that record how a file was made or edited.' },
  { icon: Fingerprint, title: 'Watermark checks', text: 'Looks for digital watermarks where a verification method is available.' },
  { icon: ScanSearch, title: 'Image forensics', text: 'Examines compression, noise and other pixel-level inconsistencies.' },
  { icon: ShieldCheck, title: 'Generator identification', text: 'Names a generator only when the evidence supports it.' },
  { icon: FileText, title: 'Explainable reports', text: 'Printable reports that show each finding and its strength.' },
]

const LIMITATIONS = [
  'No method can detect every AI-generated image.',
  'Metadata can be removed or forged.',
  'A missing watermark or credential does not mean a person made the image.',
  'Screenshots, resizing and compression can destroy evidence.',
  'Some providers offer no public way to verify their images.',
  'Results support human judgement and are not legal proof.',
]

function SectionHeading({ title, text }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-bold">{title}</h2>
      {text && <p className="mt-3 text-muted">{text}</p>}
    </div>
  )
}

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-4 inline-block rounded-full bg-mint px-3 py-1 text-sm font-semibold text-forest">
              Digital image forensics
            </p>
            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">Is It Real or AI?</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              True or AI examines an image for evidence about where it came from, and explains
              what it found in plain language, including when the answer is uncertain.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/analyze" className="btn-primary px-7 py-3 text-base">
                Analyse an Image <ArrowRight className="size-5" />
              </Link>
              <Link to="/#how-it-works" className="btn-secondary px-7 py-3 text-base">How it works</Link>
            </div>
          </div>
          <HeroIllustration className="mx-auto w-full max-w-lg" />
        </section>

        <section id="how-it-works" className="scroll-mt-16 border-y border-line bg-white py-20">
          <div className="container-page">
            <SectionHeading title="How It Works" text="Four steps from upload to explanation." />
            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="rounded-2xl border border-line bg-page p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-mint p-3 text-forest"><Icon className="size-6" /></span>
                    <span className="text-2xl font-bold text-sage">{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="container-page py-20">
          <SectionHeading title="Features" text="Several independent sources of evidence, not a single score." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <article key={title} className="card p-6">
                <Icon className="size-7 text-leaf" />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-mint/50 py-20">
          <div className="container-page">
            <SectionHeading
              title="AI Generator Coverage"
              text="The generators this project studies. How much can be verified differs greatly between them."
            />
            <ul className="flex flex-wrap justify-center gap-3">
              {GENERATORS.map((g) => (
                <li key={g.name} className="card px-5 py-3 font-semibold text-forest">{g.name}</li>
              ))}
            </ul>
            <p className="mt-8 text-center">
              <Link to="/generators" className="inline-flex items-center gap-1 font-semibold text-forest hover:underline">
                See verification methods and limits <ArrowRight className="size-4" />
              </Link>
            </p>
          </div>
        </section>

        <section className="container-page py-20">
          <SectionHeading title="Project Limitations" text="Knowing what a tool cannot do is part of using it well." />
          <ul className="grid gap-4 md:grid-cols-2">
            {LIMITATIONS.map((item) => (
              <li key={item} className="card flex gap-3 p-4 text-sm">
                <AlertTriangle className="size-5 shrink-0 text-leaf" /> {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="container-page scroll-mt-20 pb-20">
          <div className="card flex flex-wrap items-center justify-between gap-6 bg-white p-8">
            <div>
              <h2 className="text-2xl font-bold">Contact</h2>
              <p className="mt-2 text-muted">{SITE.team} · {SITE.department}, {SITE.institution}</p>
            </div>
            <a href={`mailto:${SITE.contactEmail}`} className="btn-primary">
              <Mail className="size-4" /> {SITE.contactEmail}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
