# Design System: TCA Website
**Project ID:** projects/4480064262466724249

## 1. Visual Theme & Atmosphere
An elegant, calming, and professional atmosphere that balances medical authority with human warmth. The interface feels airy, spacious, and serene, characterized by extensive whitespace, soft pastel tones, and smooth, continuous micro-animations (like floating elements) that create a gentle sense of motion and lightness. The design merges a clinical, trustworthy baseline with premium, editorial touches.

## 2. Color Palette & Roles
* **Vibrant Royal Blue** (#2563EB): Primary brand color. Used for primary actions, buttons, pill badges, and key text highlights.
* **Deep Primary Blue** (#1e40af): Used for hover states on primary actions and buttons.
* **Golden Yellow Accent** (#fbbf24): Extracted from the hero reference. Used for decorative, hand-drawn SVG underlines and subtle radial glow effects.
* **Charcoal Dark** (#111827): Primary text color for headings and body in light mode, and main background color for dark mode environments.
* **Soft Gray Text** (#4B5563): Secondary text color used extensively for body copy and supporting text to reduce contrast harshness.
* **Pure Background Light** (#fafafa): The primary canvas background color for light mode, providing a warm, stark-free base.
* **Soft Pastel Blue** (#e0f2fe): Used for large service card backgrounds and subtle background blur orbs.
* **Warm Pastel Cream** (#fffbeb): Used for secondary card backgrounds to add warmth.
* **Mint Pastel Green** (#dcfce7): Used for card backgrounds to denote specific service categories.
* **Gentle Pastel Purple** (#f3e8ff): Used for card backgrounds and decorative elements.

## 3. Typography Rules
* **Primary Display Font (Playfair Display)**: A sophisticated serif font used for all headings, large typographic elements, and numbered indicators. It brings an elegant, editorial, and human feel to the medical context. Weights used are regular (400) and semibold (600). The design frequently mixes regular and italic weights within the same heading for emphasis and rhythm.
* **Secondary Body Font (DM Sans)**: A clean, modern sans-serif font used for all body text, buttons, form labels, and UI elements. It provides high legibility and a contemporary contrast to the serif display font. Weights range from light (300) to bold (700).

## 4. Component Stylings
* **Hero Section**: Features a subtle radial glow background (`glow-bg`). Large, dominant serif typography anchors the section, with key phrases highlighted in the Vibrant Royal Blue and underlined with a hand-drawn Golden Yellow SVG stroke. Small, orbiting glassmorphic cards (`shadow-xl`, `border-gray-100`) float slowly around the main text. Pre-headers use small, pill-shaped badges (`rounded-full`, uppercase, wide tracking).
* **Buttons**: Pill-shaped (`rounded-full`). Primary buttons use the Vibrant Royal Blue background with white text and a soft, colored drop shadow that matches the button color (`shadow-blue-500/30`). Hover states are smooth, featuring slight background darkening and shadow intensification. Secondary actions use dark charcoal or simple text links with an arrow icon.
* **Cards/Containers**: Characterized by extremely generous, sweeping corner roundness (`rounded-[2.5rem]` to `rounded-[3rem]`). Backgrounds typically rely on the soft pastel palette. Interactions feature slight vertical elevation (`hover:-translate-y-1`) and a soft, diffused drop shadow (`shadow-soft`: `0 10px 40px -10px rgba(0,0,0,0.08)`).
* **Inputs/Forms**: Minimalist and refined. In dark container contexts, inputs use transparent backgrounds with simple bottom borders (`border-b border-gray-600`) that turn solid white on focus. In light contexts, they use subtle semi-transparent backgrounds (`bg-white/10`) with fully rounded corners (`rounded-xl`).

## 5. Layout Principles
* **Whitespace Strategy**: Very generous and unhurried. Sections are separated by massive vertical padding (`py-24`), creating a breathing room that reinforces the calming atmosphere.
* **Grid and Alignment**: Content is predictably center-aligned in heroes and headers, but transitions into balanced, multi-column CSS Grid layouts (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) for services and features. The grid uses substantial gaps (`gap-8` to `gap-16`).
* **Background Depth**: The layout employs subtle background patterns (like widely spaced dots) and large, heavily blurred colored orbs (`mix-blend-multiply blur-[100px]`) placed asymmetrically to create a sense of depth and spatial richness without adding visual noise.
