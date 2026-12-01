import { Armchair, BedDouble, CookingPot, Lamp, Microwave, Package, Sofa, Speaker, Tv, WashingMachine, Armchair as Chair, LampDesk, UtensilsCrossed } from 'lucide-react'

// Picks an icon for an item's image placeholder (used while photos load or if they fail).
const rules = [
  [/sofa|couch/i, Sofa],
  [/bed|mattress/i, BedDouble],
  [/armchair/i, Armchair],
  [/chair/i, Chair],
  [/table/i, UtensilsCrossed],
  [/desk/i, LampDesk],
  [/tv|television/i, Tv],
  [/microwave/i, Microwave],
  [/washer|dryer/i, WashingMachine],
  [/lamp/i, Lamp],
  [/speaker/i, Speaker],
  [/kitchen|pot|pan/i, CookingPot],
]

export default function itemIcon(title = '') {
  return rules.find(([re]) => re.test(title))?.[1] ?? Package
}
