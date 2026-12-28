import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { caseStudies, trackRecord, trackRecordOwner, eyebrowFor } from '@/data/site'
import { fadeUp, fadeUpStagger, viewport } from '@/lib/motion'

export function CaseStudies() {
  return (
    <Section id="cases" tone="subtle">
      <Container size="wide">
        <SectionHeader
          eyebrow={eyebrowFor('cases')}
          title="Designed examples,"
          italic="not client results."
          description="These four examples show the kinds of problems NOVATEK is built to solve, and how we would approach each one. They are designed scenarios, so they carry no client names and no measured results."
        />

        <p className="mt-12 border-t border-slate-200 pt-8 text-sm text-charcoal/75">{trackRecordOwner}</p>
        <motion.dl
          variants={fadeUpStagger(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200"
        >
          {trackRecord.map((p) => (
            <motion.div
              key={p.label}
              variants={fadeUp}
              className="flex flex-col gap-1 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <dt className="sr-only">{p.label}</dt>
              <dd className="flex flex-col gap-1">
                <span className="font-display text-h2 text-navy-500 tabular-numerals leading-none">
                  {p.value}
                </span>
                <span className="text-sm font-medium text-charcoal">{p.label}</span>
                <span className="text-xs text-charcoal/65 leading-relaxed">{p.detail}</span>
              </dd>
            </motion.div>
          ))}
        </motion.dl>

        <motion.div
          variants={fadeUpStagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-16 flex flex-col gap-6"
        >
          {caseStudies.map((cs) => (
            <motion.article
              key={cs.num}
              variants={fadeUp}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-navy-sm hover:shadow-navy-md transition-shadow duration-300"
            >
              <header className="flex flex-col gap-3 p-6 md:p-8 border-b border-slate-200 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-1">
                  <span className="taxonomy-num">EXAMPLE {cs.num}</span>
                  <span className="text-sm font-medium text-charcoal">
                    {cs.client}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cs.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center text-xs font-mono uppercase tracking-[0.12em] text-cobalt-700 bg-cobalt-50 border border-cobalt-100 px-2.5 py-1 rounded-sharp"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </header>

              <div className="grid md:grid-cols-12">
                <div className="md:col-span-12 p-6 md:p-8 flex flex-col gap-6 justify-center">
                  <h3 className="text-h3 text-navy-500 leading-tight">
                    {cs.title}
                  </h3>
                  <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {[
                      ['Challenge', cs.challenge],
                      ['Solution', cs.solution],
                      ['What it is designed to do', cs.outcome],
                    ].map(([label, body]) => (
                      <div key={label} className="flex flex-col gap-2">
                        <h4 className="eyebrow">{label}</h4>
                        <p className="text-sm text-charcoal/85 leading-relaxed">
                          {body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </Section>
  )
}
