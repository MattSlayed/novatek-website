import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Seo } from '@/components/Seo'
import { manifesto } from '@/data/site'
import { HybridHelix } from '@/sections/visuals/HybridHelix'

// The founder's manifesto. Copy lives in site.ts (`manifesto`); this file only
// lays it out as one readable column.
function Block({ heading, paragraphs }: { heading: string; paragraphs: readonly string[] }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-h3 text-navy-500 tracking-tight">{heading}</h2>
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)} className="text-body-lg text-charcoal/85 leading-relaxed">
          {p}
        </p>
      ))}
    </section>
  )
}

export function ManifestoPage() {
  return (
    <>
      <Seo
        title="Hybrid Intelligence: our manifesto | NOVATEK"
        description="Why the next industrial era should be defined by people and machines thinking together, and what NOVATEK believes about industrial AI."
        path="/manifesto"
      />

      <Section tone="canvas" className="pt-28 md:pt-36">
        <Container size="narrow">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-10"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-charcoal/70 hover:text-cobalt-600 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to NOVATEK
            </Link>
          </motion.div>

          <article className="flex flex-col gap-12">
            <header className="flex flex-col gap-6">
              <span className="eyebrow">Manifesto</span>
              <h1 className="text-display font-semibold text-navy-500 tracking-tight">
                {manifesto.title}
              </h1>
              <p className="text-body-lg text-charcoal/85 leading-relaxed">{manifesto.opening}</p>
            </header>

            <HybridHelix />

            {manifesto.sections.map((s) => (
              <Block key={s.heading} heading={s.heading} paragraphs={s.paragraphs} />
            ))}

            <section className="flex flex-col gap-4">
              <h2 className="text-h3 text-navy-500 tracking-tight">{manifesto.beliefsHeading}</h2>
              <ul className="flex flex-col gap-3 list-disc pl-5 text-body-lg text-charcoal/85 leading-relaxed">
                {manifesto.beliefs.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </section>

            {manifesto.closing.map((s) => (
              <Block key={s.heading} heading={s.heading} paragraphs={s.paragraphs} />
            ))}

            <p className="text-charcoal/85">
              <strong className="font-semibold text-navy-500">{manifesto.signature.name}</strong>,{' '}
              {manifesto.signature.role}
            </p>
          </article>
        </Container>
      </Section>
    </>
  )
}
