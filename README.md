# Hellenic Solutions

The official corporate website for Hellenic Solutions presents the company's technology services, capabilities, selected work, company information, and contact options.

## Overview

This single-page website introduces Hellenic Solutions and provides a clear path for prospective clients to explore its services and get in touch. Its content focuses on modern technology solutions, digital products, software development, AI, Cloud & DevOps, and IT consulting, presented through a professional, enterprise-oriented interface.

## Features

- Responsive layout with desktop and mobile navigation.
- Smooth navigation between page sections.
- Dark enterprise-style visual design with cyan accents.
- Framer Motion animations for the hero, section content, and interactive cards.
- Services showcase and portfolio-style presentation of solution areas.
- Technology capabilities and company information sections.
- Testimonials section.
- Contact form that opens WhatsApp with the submitted name, email, selected service, and project details.
- Direct email, phone, and office contact information.
- Floating WhatsApp contact button available throughout the site.

## Pages & Sections

The website is a single-page experience assembled at `/`:

1. **Home** — Hero introduction and calls to action.
2. **About Hellenic Solutions** — Company mission, vision, values, and capabilities.
3. **Services** — Overview of the technology services offered.
4. **Portfolio** — Selected solution themes, including digital transformation, intelligent systems, product engineering, and cloud modernization.
5. **Why Hellenic Solutions** — Engineering strengths and technology capabilities.
6. **Client Trust** — Testimonial cards and trust points.
7. **Contact** — Contact details and a project inquiry form with WhatsApp handoff.
8. **Footer** — Company navigation, services, and contact information.

## Services

- **App Development** — Responsive applications shaped around business requirements and user needs.
- **Product Development** — Digital products developed from ideas with attention to user experience, engineering, and scalability.
- **Artificial Intelligence** — AI and automation solutions for intelligent experiences and operational efficiency.
- **Software Development** — Maintainable software tailored to technical and operational needs.
- **Cloud & DevOps** — Cloud infrastructure and deployment workflows for reliable, scalable delivery.
- **IT Consulting** — Technology guidance for system modernization, architecture, and digital transformation.

## Technology Stack

| Technology | Purpose |
|------------|---------|
| Next.js | Application framework and App Router |
| React | UI development |
| JavaScript | Application logic |
| Tailwind CSS v4 | Styling and responsive UI |
| Framer Motion | Animations and interactions |
| Lucide React | UI icons |
| React Icons | Iconography |

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── icon.png
│   ├── layout.js
│   └── page.js
├── components/
│   ├── common/
│   │   ├── DevelopedByStaffArc.jsx
│   │   └── FloatingWhatsApp.jsx
│   ├── home/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Hero.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Services.jsx
│   │   ├── Testimonials.jsx
│   │   └── WhyChooseUs.jsx
│   └── layout/
│       ├── Footer.jsx
│       └── Navbar.jsx
└── utils/
    ├── scrollToSection.js
    └── whatsapp.js

public/
└── images/
    └── hellenic-logo.png
```

## Getting Started

Install the project dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open `http://localhost:3000` in a browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint |
