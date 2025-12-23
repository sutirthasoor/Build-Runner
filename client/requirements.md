## Packages
framer-motion | Essential for luxury smooth reveal animations and transitions
lucide-react | Already in stack, but noting for icons (used for UI elements)
clsx | Utility for conditional classes (usually in utils, good to ensure)
tailwind-merge | Utility for merging tailwind classes (usually in utils, good to ensure)

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  serif: ["'Playfair Display'", "serif"],
  sans: ["'Lato'", "sans-serif"],
}
Colors:
primary: Gold/Bronze (HSL 36 29% 48%)
background: White/Off-white
foreground: Black/Charcoal

Implementation relies on mock data in `client/src/lib/data.ts` as requested.
API hooks will wrap this mock data to simulate async behavior.
