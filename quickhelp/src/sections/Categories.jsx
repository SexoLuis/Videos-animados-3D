import { ArrowRight, Gift, Wrench } from 'lucide-react'
import SectionHeading from '../components/ui/SectionHeading'
import SmartImage from '../components/ui/SmartImage'
import { unsplash } from '../lib/format'

const cards = [
  {
    id: 'free',
    href: '#free-stuff',
    title: 'Free Stuff',
    text: 'Find things your neighbors are giving away for free.',
    cta: 'Browse free items',
    Icon: Gift,
    image: unsplash('1586023492125-27b2c045efd7', 1000),
    stat: '1,240+ items shared this month',
    dark: false,
  },
  {
    id: 'services',
    href: '#services',
    title: 'Services',
    text: 'Find someone nearby to help with everyday tasks.',
    cta: 'Find local help',
    Icon: Wrench,
    image: unsplash('1504148455328-c376907d081c', 1000),
    stat: '280+ helpers ready near you',
    dark: true,
  },
]

export default function Categories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeading eyebrow="Start here" title="What do you need today?" align="center" />
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {cards.map(({ id, href, title, text, cta, Icon, image, stat, dark }, i) => (
          <a
            key={id}
            href={href}
            style={{ transitionDelay: `${i * 80}ms` }}
            className={`reveal group relative flex flex-col overflow-hidden rounded-[28px] p-2 shadow-soft ring-1 transition-shadow duration-300 hover:shadow-lift ${
              dark ? 'bg-navy text-white ring-navy' : 'bg-mist text-navy ring-navy/5'
            }`}
          >
            <div className="relative overflow-hidden rounded-[22px]">
              <SmartImage
                src={image}
                alt=""
                Icon={Icon}
                tone={dark ? 'dark' : 'light'}
                className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy shadow-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-lime ring-2 ring-lime/30" /> {stat}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
              <div>
                <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${dark ? 'bg-lime text-navy' : 'bg-navy text-lime'}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-2xl font-bold tracking-tight sm:text-[28px]">{title}</h3>
                <p className={`mt-2 max-w-sm ${dark ? 'text-white/70' : 'text-navy/65'}`}>{text}</p>
              </div>
              <span
                className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition ${
                  dark ? 'bg-lime text-navy group-hover:bg-[#a9e85a]' : 'bg-navy text-white group-hover:bg-[#13305f]'
                }`}
              >
                {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
