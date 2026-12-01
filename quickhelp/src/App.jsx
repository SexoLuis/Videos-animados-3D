import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Toast from './components/ui/Toast'
import Hero from './sections/Hero'
import Categories from './sections/Categories'
import FreeStuff from './sections/FreeStuff'
import Services from './sections/Services'
import HowItWorks from './sections/HowItWorks'
import PostCTA from './sections/PostCTA'
import AuthModal from './components/modals/AuthModal'
import PostModal from './components/modals/PostModal'
import ItemModal from './components/modals/ItemModal'
import ServiceModal from './components/modals/ServiceModal'
import { AppProvider, useApp } from './context/AppContext'
import useReveal from './hooks/useReveal'

const MODALS = { auth: AuthModal, post: PostModal, item: ItemModal, service: ServiceModal }

function Shell() {
  const { modal, closeModal, toast, setToast } = useApp()
  useReveal()
  const ActiveModal = modal && MODALS[modal.name]

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:font-semibold">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Categories />
        <FreeStuff />
        <Services />
        <HowItWorks />
        <PostCTA />
      </main>
      <Footer />
      {ActiveModal && <ActiveModal {...modal.props} onClose={closeModal} />}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
