import { Hammer, HandHelping, Package, Sparkles, Sprout, Truck, Wrench, HelpCircle } from 'lucide-react'

// Map of icon names used in data files -> components (keeps data serializable)
const map = { Hammer, HandHelping, Package, Sparkles, Sprout, Truck, Wrench }

export default function Icon({ name, ...props }) {
  const C = map[name] ?? HelpCircle
  return <C {...props} />
}
