import { Gift, Wrench } from 'lucide-react'
import Button from '../components/ui/Button'
import { LogoMark } from '../components/ui/Logo'
import { useApp } from '../context/AppContext'

export default function PostCTA() {
  const { openModal, requireAuth } = useApp()
  const post = (type) => requireAuth(() => openModal('post', { type }), 'Create a free account to share with your neighbors.')
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="reveal relative overflow-hidden rounded-[32px] bg-lime px-6 py-12 sm:px-12 sm:py-16">
        <LogoMark className="pointer-events-none absolute -right-16 -top-10 h-72 w-72 opacity-[0.08] sm:h-96 sm:w-96" title="" />
        <div className="relative max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Have something to offer?</h2>
          <p className="mt-3 text-base text-navy/75 sm:text-lg">Share a service or give away something you no longer need.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="navy" size="lg" onClick={() => post('item')}>
              <Gift className="h-5 w-5" /> Post a free item
            </Button>
            <Button variant="outline" size="lg" className="border-navy/20 bg-white/70" onClick={() => post('service')}>
              <Wrench className="h-5 w-5" /> Offer a service
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
