import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="border-y border-line bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:px-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-accent-deep">About MOTORA</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <p className="font-display text-[clamp(1.6rem,3.4vw,3rem)] font-semibold leading-[1.15] tracking-tight">
            MOTORA is a modern pre-owned dealership built around one idea: buying a used car should feel clear,
            unhurried and personal.
          </p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-body">
            We help customers discover suitable used cars through transparent vehicle information and a convenient
            enquiry experience — so you know what you are looking at before you ever pick up the phone.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
