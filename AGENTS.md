# Project: Vishwanath Photography

## 1. Project Overview

Build a premium, modern, high-performance photography website for Vishwanath Photography.

Vishwanath Photography provides professional photography, videography and cinematography services for weddings, destination weddings, pre-wedding shoots, engagements, drone shoots and various other events.

The primary purpose of the website is to showcase the photography portfolio, establish brand credibility and generate customer enquiries.

The website should initially be static, with photographs, videos and content managed through the codebase. However, the architecture should support future dynamic features without requiring a complete rewrite.

## 2. Technology Stack

- Astro
- TypeScript
- Tailwind CSS
- Astro Assets for image optimization
- PhotoSwipe for fullscreen image galleries
- pnpm as the package manager
- Git for version control
- Cloudflare-compatible deployment

Use Astro's native components wherever possible. Introduce React only when complex client-side interactivity requires it.

Do not introduce a database, CMS, Redux, Zustand or dedicated backend unless explicitly required.

Use current stable and compatible versions of dependencies.

## 3. Design Requirements

The website must have a premium, sophisticated and cinematic visual identity.

Design principles:

- Luxury editorial photography aesthetic
- Minimalistic and elegant layout
- Large, immersive photography
- Generous whitespace
- Warm ivory or off-white backgrounds
- Charcoal typography
- Elegant serif headings
- Clean sans-serif body typography
- Subtle transitions and animations
- Consistent spacing and visual hierarchy

Avoid:

- Generic website template designs
- Excessive gradient backgrounds
- Unnecessary cards and borders
- Excessive animations
- Bright, distracting colours
- Large amounts of unnecessary text
- Unnecessary JavaScript dependencies

Photography should be the primary visual focus of the website.

## 4. Services

The business provides:

- Wedding Photography
- Destination Wedding Photography
- Triyuginarayan Temple Wedding Photography
- Pre-Wedding Shoots
- Engagement Photography
- Drone Photography and Videography
- Cinematography
- Event Photography

The brand should not be positioned exclusively as a wedding photography company.

## 5. Website Pages

Create the following pages:

- Home
- About Us
- Services
- Individual Service Pages
- Portfolio
- Individual Photography Albums
- Films
- Triyuginarayan Wedding Photography
- Contact Us
- Custom 404 Page

Use Astro's file-based routing.

## 6. Homepage Requirements

### Header

- Vishwanath Photography logo or temporary text-based brand identity
- Home
- About
- Services
- Portfolio
- Films
- Contact
- Book Your Shoot CTA
- Responsive mobile navigation

### Hero Section

Create an immersive, full-width hero section using a high-quality photograph.

Suggested heading:

"Every Moment Has a Story."

Suggested supporting text:

"Capturing timeless memories through photography and cinematic storytelling."

Primary CTA: Explore Portfolio

Secondary CTA: Book Your Shoot

### Services Section

Show photography services using visually appealing image-led layouts.

Each service should link to its dedicated service page.

### Featured Portfolio

Showcase selected photographs using an editorial or masonry-style layout.

Clicking a photograph should open an accessible fullscreen lightbox.

### Destination Wedding Section

Create a dedicated section highlighting destination wedding photography at Triyuginarayan Temple, Uttarakhand.

Include a CTA directing users to the dedicated Triyuginarayan wedding photography page.

### Films Section

Showcase wedding films, drone footage and cinematic videos.

Avoid automatically loading heavy video files on initial page load. Use thumbnails with playback on demand.

### Testimonials

Create a reusable testimonials section. Do not invent customer reviews. Only display real testimonials when provided.

### Enquiry and Booking Section

All bookings and customer enquiries are handled directly through WhatsApp and phone calls.

- Do not implement website enquiry forms or a booking backend.
- Display service-specific prefilled WhatsApp messages on relevant CTAs.
- Use `tel:` links for click-to-call actions when a verified phone number is configured.
- Include a subtle, accessible floating WhatsApp button across the website.
- Centralize phone, WhatsApp, email and social media details in `src/config/site.ts`.
- Generate WhatsApp URLs through `src/utils/contact.ts`.
- Use `/contact` as the fallback until verified WhatsApp and phone details are configured.
- Do not fabricate phone numbers, email addresses or social media URLs.
- Do not simulate successful enquiry submissions.

### Footer

Include brand identity, navigation, photography services, contact information and social media links.

Keep unknown contact information in a centralized configuration file rather than inventing it.

## 7. Suggested Project Structure

```text
vishwanath-photography/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── fonts/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── gallery/
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── films.astro
│   │   ├── portfolio/
│   │   ├── services/
│   │   └── 404.astro
│   ├── data/
│   ├── config/
│   ├── types/
│   ├── utils/
│   └── styles/
├── astro.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

Keep business information, services, portfolio metadata, social media links and contact information separate from presentation components.

Avoid unnecessary abstraction and overengineering.

## 8. Performance Requirements

Performance is a high priority because this is an image-heavy website.

- Use Astro's built-in image optimization.
- Generate WebP or AVIF images where appropriate.
- Use responsive image sizes and srcset.
- Lazy-load below-the-fold images.
- Load the primary hero image eagerly.
- Prevent cumulative layout shifts.
- Minimize client-side JavaScript.
- Use static site generation by default.
- Optimize font loading.
- Avoid unnecessary third-party scripts.
- Load high-resolution gallery images only when required.
- Avoid loading all portfolio photographs simultaneously.
- Use appropriate caching policies.

Performance targets:

- Lighthouse Performance: 95+
- Lighthouse SEO: 95+
- Lighthouse Accessibility: 95+
- LCP: 2.5 seconds or less
- CLS: 0.1 or less
- INP: 200 milliseconds or less

These are optimization targets, not guaranteed scores. Test the final website against them.

## 9. SEO Requirements

Implement:

- Unique page titles and meta descriptions
- Semantic HTML
- Proper heading hierarchy
- Open Graph metadata
- Canonical URLs
- XML sitemap
- Robots.txt
- Descriptive image alt text
- Relevant structured data based on verified business information
- SEO-friendly URLs

Create a dedicated landing page targeting Triyuginarayan wedding photography.

Avoid keyword stuffing and fabricated business locations.

## 10. Responsiveness and Accessibility

The website must be mobile-first and responsive across desktop, tablet and mobile devices.

Ensure:

- Accessible mobile navigation
- Keyboard navigation
- Visible focus indicators
- Appropriate colour contrast
- Accessible image gallery and lightbox
- Accessible labels and clear link names for WhatsApp and phone actions
- Reduced-motion support
- No horizontal overflow
- Appropriate touch target sizes

## 11. Assets and Content

Actual photographs, videos and logo will be provided separately.

Until then, use licensed temporary photographs or clearly identified placeholder assets.

Do not represent placeholder images as the actual work of Vishwanath Photography.

Keep assets organized so they can be replaced easily without changing component logic.

Do not fabricate awards, testimonials, years of experience, customer numbers or contact details.

## 12. Future Scalability

The initial website will be static, but it should support future additions such as:

- Admin dashboard
- Customer authentication
- Private client galleries
- Online bookings
- Online payments
- Image uploads
- Customer photo selection
- CMS integration
- API integrations

Do not implement these features now.

Keep the codebase modular so individual routes can transition to server-side rendering when needed.

## 13. Development Workflow

Work as an experienced frontend engineer and UI/UX designer.

Before implementation:

- Inspect the existing workspace.
- Understand the project configuration.
- Avoid overwriting existing code unnecessarily.

Implement the project incrementally:

1. Initialize Astro with TypeScript and Tailwind CSS.
2. Establish global styles, typography and design tokens.
3. Create the shared layout and navigation.
4. Build a polished homepage.
5. Build portfolio and gallery components.
6. Implement remaining pages.
7. Implement SEO and accessibility improvements.
8. Test responsiveness and functionality.
9. Run type checking and production build.
10. Document setup, content updates and deployment.

Use reusable components, meaningful names and strict TypeScript wherever practical.

Do not leave non-functional buttons, broken navigation or incomplete interactions.

## 14. Initial Implementation Task

Start by inspecting the workspace and setting up the Astro project if it does not already exist.

Then implement the foundational architecture, global design system, shared layout, responsive navigation, footer and premium homepage.

Do not build everything at once.

Run the development server, inspect the implemented design and fix any visual or functional issues before proceeding to the remaining pages.
