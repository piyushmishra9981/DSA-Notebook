import { createElement } from 'react'
import {
  BarChart3,
  ClipboardCheck,
  Code2,
  GitBranch,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  Link2,
  ListChecks,
  Map,
  Network,
  RotateCcw,
  SearchCode,
  Settings,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Triangle,
  Type,
} from 'lucide-react'

const ICON_REGISTRY = {
  LayoutDashboard,
  Map,
  ListChecks,
  Code2,
  RotateCcw,
  ClipboardCheck,
  BarChart3,
  Settings,
  LayoutGrid,
  SlidersHorizontal,
  SearchCode,
  Type,
  Link2,
  Layers,
  GitBranch,
  Network,
  Triangle,
  Share2,
  Sparkles,
}

export function getIconComponent(name) {
  return ICON_REGISTRY[name] || LayoutGrid
}

export function AppIcon({ name, className = 'size-5', ...props }) {
  return createElement(ICON_REGISTRY[name] || LayoutGrid, {
    className,
    'aria-hidden': true,
    ...props,
  })
}
