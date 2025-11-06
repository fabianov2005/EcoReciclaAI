# EducaRecicla Design Guidelines

## Design Approach

**Reference-Based Approach** drawing inspiration from:
- **Instagram**: Photo capture and gallery experience
- **Duolingo**: Gamification and progress tracking
- **Headspace**: Calming, educational interface with clear visual hierarchy
- **Pinterest**: Visual tutorial presentation with step-by-step cards

The design emphasizes trust, education, and positive environmental action through clean, approachable visuals.

## Core Design Principles

1. **Trust Through Clarity**: AI results must feel authoritative and educational
2. **Action-Oriented**: Every screen guides users toward sustainable choices
3. **Visual Learning**: Heavy use of icons, illustrations, and photos over text
4. **Positive Reinforcement**: Celebrate user actions with visual feedback

## Typography System

**Font Families** (via Google Fonts):
- Primary: Inter (400, 500, 600, 700) - UI, body text
- Accent: Poppins (600, 700) - Headlines, CTAs

**Hierarchy**:
- Hero Headlines: Poppins 700, text-4xl/text-5xl
- Section Titles: Poppins 600, text-2xl/text-3xl
- Card Titles: Inter 600, text-lg/text-xl
- Body Text: Inter 400, text-base
- Captions/Metadata: Inter 500, text-sm
- Buttons: Inter 600, text-base

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16**
- Component padding: p-4, p-6, p-8
- Section spacing: space-y-6, space-y-8
- Card margins: m-4, gap-4
- Page padding: px-4 md:px-8

**Container Strategy**:
- Mobile: Full width with px-4
- Desktop: max-w-6xl centered
- Camera/Scan: Full viewport experiences

## Component Library

### Navigation
- **Bottom Tab Bar** (mobile primary): 4 main sections - Scan, Explore, Impact, Profile
- **Top App Bar**: Logo left, notifications right, clean minimal design
- Tab icons from Heroicons (outline default, solid when active)

### Camera/Scan Interface
- **Full-screen camera viewfinder** with centered circular scan button
- Guide overlay showing ideal product framing
- Recent scans thumbnail strip at bottom
- Processing state: Pulsing scan animation with progress indicator

### Product Identification Results
- **Hero Card**: Large product photo at top
- Material type badge (Plastic/Glass/Paper/Metal/Organic) with corresponding icon
- Quick stats: Recyclability score, decomposition time
- Prominent "See Recycling Options" CTA

### Recycling Options Display
- **Card Grid Layout**: 2-column on mobile, 3-column on desktop
- Each option card includes:
  - Illustrative icon (top)
  - Option title
  - Difficulty badge (Easy/Medium/Advanced)
  - Time estimate
  - "Learn More" action

### Tutorial Steps
- **Vertical step cards** with numbered badges
- Each step: Number badge, title, description, supporting image
- Progress indicator showing current step
- "Complete Step" interactive checkbox
- Bottom navigation: Back/Next step buttons

### Impact Report
- **Regional map visualization** at top
- Key metrics in 2x2 grid: CO2 saved, Items recycled, Community rank, Impact score
- Timeline graph showing personal progress
- Community challenges section with participation stats

### Gamification Elements
- **Achievement Badges**: Circular icons with unlock states
- **Progress Bars**: Rounded, filled with gradient
- **Leaderboard**: Ranked list with position, avatar, name, score
- **Challenge Cards**: Image background with overlay text, participation CTA

## Images

### Hero Section (Home/Landing)
Large inspiring image showing recycling in action - hands sorting materials, community cleanup, or thriving nature. Full-width, height h-64 md:h-96, with gradient overlay for text readability.

### Tutorial Images
Step-by-step photography showing hands performing each recycling action. Square format, consistent lighting, white/neutral backgrounds. Placed above each step description.

### Impact Report
Regional map showing user location and nearby recycling facilities. Data visualization charts for statistics.

### Community Section
User avatars, challenge completion photos, before/after comparisons of recycled projects.

## Iconography
**Heroicons Solid & Outline** via CDN
- Material types: Cube (plastic), Square3Stack (paper), BeakerIcon (glass), WrenchScrewdriver (metal), Leaf (organic)
- Actions: Camera, MapPin, ChartBar, Trophy, Heart, Share
- Navigation: Home, MagnifyingGlass, ChartBar, UserCircle

## Animations
Use sparingly for feedback:
- Camera scan: Pulse animation on capture button
- AI processing: Rotating loading spinner
- Success states: Gentle scale + fade-in for results
- Achievement unlock: Bounce + confetti effect
- Progress updates: Smooth bar fill transitions

## Special Considerations

**Mobile-First Priority**: 90% of interactions happen on mobile via camera
**Accessibility**: High contrast for outdoor camera use, large touch targets (min 44x44px)
**Offline Capability**: Cache recent scans and tutorials for offline access
**Performance**: Optimize image loading, lazy load tutorial steps

## Screen-Specific Layouts

**Home Screen**: Hero with quick scan CTA, recent scans horizontal scroll, featured tips grid, community highlights
**Scan Results**: Full-screen product image, floating info card, sticky action bar
**Tutorial View**: Sticky header with material type, scrollable step cards, bottom completion progress
**Impact Dashboard**: Stats grid (2x2), timeline chart, regional map, challenge carousel
**Profile**: Avatar header, stats summary, badges grid, history timeline

This design creates an engaging, educational experience that makes recycling feel rewarding and accessible while maintaining professional credibility through clean, purposeful design choices.