import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { NumberedRow } from '@/components/ui/NumberedRow'
import { services, eyebrowFor } from '@/data/site'

export function Services() {
  return (
    <Section id="services" tone="canvas" className="pt-[clamp(2rem,1rem+3vw,4rem)]">
      <Container size="wide">
        <SectionHeader
          eyebrow={eyebrowFor('services')}
          title="How we deliver the product."
          italic="Six disciplines."
          description="NOVACORE and the AI Contract Analyst are delivered through these six disciplines. Every engagement starts with the same question: what result could we prove for this client, in this industry, under these constraints? Then we measure the process, fix the step that wastes the most time, and measure the result."
        />

        <div className="mt-12">
          {services.map((service) => (
            <NumberedRow
              key={service.num}
              num={service.num}
              title={service.title}
              description={service.description}
              icon={service.icon}
              bullets={service.bullets}
            />
          ))}
          <div className="border-t border-slate-200" />
        </div>
      </Container>
    </Section>
  )
}
