/**
 * Single source of truth for primary sidebar and mobile drawer navigation.
 */
export const NAV_SECTIONS = [
  {
    label: 'Core Workspace',
    items: [
      { to: '/', label: 'Dashboard', icon: 'LayoutDashboard', end: true },
      { to: '/roadmap', label: 'DSA Roadmap', icon: 'Map' },
      { to: '/questions', label: 'All Questions', icon: 'ListChecks' },
      { to: '/practice', label: 'Practice', icon: 'Code2' },
    ],
  },
  {
    label: 'Mastery & Insights',
    items: [
      { to: '/revision', label: 'Revision Center', icon: 'RotateCcw' },
      { to: '/mcq', label: 'MCQ Tests', icon: 'ClipboardCheck' },
      { to: '/analytics', label: 'Analytics', icon: 'BarChart3' },
    ],
  },
  {
    label: 'System',
    items: [{ to: '/settings', label: 'Settings', icon: 'Settings' }],
  },
]

export const FLAT_NAV_ITEMS = NAV_SECTIONS.flatMap((section) => section.items)
