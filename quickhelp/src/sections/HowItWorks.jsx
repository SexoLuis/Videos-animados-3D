import { useState } from 'react'
import { Camera, Handshake, Home, ListChecks, MessageCircle, Search } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'

const flows = {
  help: {
    label: 'Find help',
    steps: [
      { Icon: Search, title: 'Search nearby', text: 'Tell us what you need and where. We show neighbors close to you.' },
      { Icon: ListChecks, title: 'Choose a service', text: 'Compare helpers by reviews, distance and how fast they reply.' },
      { Icon: Handshake, title: 'Connect and get it done', text: 'Message, agree on the details and get it done.' },
    ],
  },
  give: {
    label: 'Give items away',
    steps: [
      { Icon: Camera, title: 'Post an item', text: 'Snap a photo, add a short description. It takes a minute.' },
      { Icon: MessageCircle, title: 'Connect with someone nearby', text: 'Neighbors request it. You choose who picks it up.' },
      { Icon: Home, title: 'Give it a new home', text: 'Hand it off and keep good things out of the landfill.' },
    ],
  },
}

export default function HowItWorks() {
  const [tab, setTab] = useState('help')
  return (
    <section id="how-it-works" className="px-3 sm:px-4 lg:px-6">
      <div className="mx-auto max-w-[1400px] rounded-[28px] bg-navy py-20 sm:rounded-[36px] lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading dark eyebrow="How it works" title="Simple, local, human." subtitle="Three steps, whether you need a hand or have something to give." align="center" />

          <div className="mb-10 flex justify-center">
            <div className="inline-flex rounded-full bg-white/10 p-1" role="tablist">
              {Object.entries(flows).map(([key, f]) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                  className={`h-11 rounded-full px-5 text-sm font-semibold transition sm:px-6 ${tab === key ? 'bg-lime text-navy' : 'text-white/70 hover:text-white'}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <ol key={tab} className="grid gap-4 md:grid-cols-3 md:gap-5">
            {flows[tab].steps.map(({ Icon, title, text }, i) => (
              <li key={title} className="relative rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime text-navy">
                    <Icon className="h-6 w-6" strokeWidth={1.9} />
                  </span>
                  <span className="text-5xl font-bold text-white/10">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
