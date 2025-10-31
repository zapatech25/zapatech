# Zapa Technologies - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern agency websites (Stripe, Vercel, Linear) and software development firms, emphasizing bold typography, generous whitespace, and confident presentation of work.

## Typography System
**Font Families** (Google Fonts via CDN):
- Primary: 'Inter' (400, 500, 600, 700) - for body text, UI elements
- Display: 'Space Grotesk' (500, 600, 700) - for headlines, hero text

**Hierarchy**:
- Hero Headlines: 4xl-6xl, font-weight 700, Space Grotesk
- Page Headlines: 3xl-4xl, font-weight 600-700, Space Grotesk  
- Section Titles: 2xl-3xl, font-weight 600, Space Grotesk
- Subsection Headers: xl-2xl, font-weight 600, Inter
- Body Text: base-lg, font-weight 400-500, Inter, line-height relaxed
- Small Text/Captions: sm-base, font-weight 400, Inter

## Layout System
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent vertical rhythm
- Section padding: py-16 (mobile), py-24 (desktop)
- Component spacing: gap-8 to gap-12
- Content max-width: max-w-7xl for full sections, max-w-4xl for text-heavy content

## Homepage Structure

**Hero Section** (Full viewport ~90vh):
- Large background image showing modern software development (coding environment, team collaboration, or abstract tech visualization)
- Centered content with headline, subheadline, dual CTA buttons (primary + secondary)
- Buttons with backdrop blur effect over image
- Subtle overlay gradient for text legibility

**Services Overview** (Multi-column grid):
- 2x2 grid (desktop), stacked (mobile)
- Each service card: Icon, title, 2-3 sentence description, "Learn More" link
- Hover state: subtle elevation change

**Why Zapa Section**:
- 3-column layout showcasing key differentiators
- Stats/metrics display (clients served, years experience, projects completed)

**Featured Portfolio Preview**:
- 3-column grid showing top client projects
- Each card: Screenshot thumbnail, client name, brief description
- "View All Work" CTA button leading to portfolio page

**Final CTA Section**:
- Bold headline, supporting text, contact button
- Background treatment with subtle pattern or gradient

## Services Page Structure

**Page Hero** (Reduced height ~40vh):
- Background image or pattern
- Centered headline: "Our Services"
- Breadcrumb navigation

**Service Detail Sections**:
Four distinct sections, one per service (alternating layouts):
- Left-aligned: Image left, content right
- Right-aligned: Content left, image right
- Each section includes: Service name, detailed description, key benefits list, case study snippet
- Section dividers with spacing

**Service Comparison Table** (optional enhancement):
- Side-by-side feature comparison
- What's included in each service package

## Portfolio Page Structure

**Portfolio Hero**:
- Bold typographic treatment
- "Our Work" headline with descriptive subtext
- Filter/category tags for industries (if applicable)

**Portfolio Grid**:
- 3-column grid (desktop), 2-column (tablet), 1-column (mobile)
- Each portfolio card:
  - Screenshot/preview image (16:9 aspect ratio)
  - Client name overlay
  - Industry tag
  - Clickable link to live website
  - Hover effect: slight zoom on image, elevated shadow

**Grid Layout Implementation**:
- Cards with equal height
- Consistent spacing (gap-6 to gap-8)
- Responsive breakpoints maintaining visual balance

**10 Client Websites Featured**:
Present hubstix.com, korapod.com, beeztic.com, petzapa.com, beeztic.pro, zen.co.uk, lancashiretextiles.com, wilko.com, spencergas.com, tksupportltd.com as individual portfolio items

## About Us Page Structure

**About Hero**:
- Team photo or office environment image
- Mission statement headline

**Company Story Section**:
- 2-column layout: narrative text + supporting imagery
- Timeline visualization of company milestones

**Team Section**:
- 3-4 column grid of team member cards
- Each card: Photo, name, role, brief bio
- Consistent card sizing

**Values/Approach Section**:
- Icon-based presentation of core values
- 3-column grid layout

## Contact Page Structure

**Contact Hero**:
- "Get In Touch" headline
- Supporting text about response time/process

**Two-Column Layout**:
- Left column (60%): Contact form
  - Fields: Name, Email, Company, Service Interest (dropdown), Message
  - Submit button
- Right column (40%): 
  - Contact information (email, phone)
  - Office location/hours
  - Social media links

**Form Design**:
- Clean input fields with labels
- Proper spacing between fields (gap-4 to gap-6)
- Large, accessible touch targets

## Navigation System

**Desktop Navigation**:
- Horizontal navbar: Logo left, links center/right, CTA button
- Sticky positioning on scroll
- Links: Home, Services, Portfolio, About, Contact

**Mobile Navigation**:
- Hamburger menu icon
- Full-screen overlay menu when opened
- Large, touch-friendly navigation links
- Close icon in top corner

## Component Library

**Buttons**:
- Primary: Large, rounded, backdrop-blur when on images
- Secondary: Outlined variant
- Sizes: Small (form submissions), Medium (standard CTAs), Large (hero CTAs)
- Padding: px-6 py-3 (medium), px-8 py-4 (large)

**Cards**:
- Rounded corners (rounded-lg to rounded-xl)
- Subtle shadow or border
- Padding: p-6 to p-8
- Hover states with elevation change

**Forms**:
- Input fields: Full width, clear labels, rounded borders
- Focus states: border highlight
- Error states: border color change + error message
- Spacing: mb-4 between fields

**Icons**:
Use Heroicons via CDN for:
- Service icons (code, chart, cog, sparkles)
- Social media icons
- Navigation icons (menu, close, arrow-right)
- Form icons (envelope, phone, location)

## Footer Design

**Multi-Column Footer**:
- 4-column layout (desktop), stacked (mobile)
- Column 1: Logo + company tagline
- Column 2: Quick Links (all pages)
- Column 3: Services list
- Column 4: Contact info + social links
- Bottom bar: Copyright, privacy links

## Images Required

**Homepage**:
- Hero: Large, high-quality image of software development team or modern tech workspace (1920x1080 minimum)
- Service cards: 4 complementary images representing each service area
- Portfolio previews: 3 client website screenshots

**Services Page**:
- 4 full-width images illustrating each service (development, marketing, automation, solutions)

**Portfolio Page**:
- 10 screenshot images of client websites (consistent 16:9 aspect ratio)

**About Page**:
- Team/office hero image
- Individual team member photos (square format)
- Company milestone/office photos

**Contact Page**:
- Optional: Office location image or map integration

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked layouts)
- Tablet: 768px - 1024px (2-column grids, adjusted spacing)
- Desktop: > 1024px (full multi-column layouts, maximum content width)

## Accessibility Standards
- Semantic HTML throughout (header, nav, main, section, footer)
- Proper heading hierarchy (h1 → h6)
- Alt text for all images
- ARIA labels for navigation and forms
- Keyboard navigation support
- Focus indicators on interactive elements
- Sufficient color contrast ratios (ensure text legibility)