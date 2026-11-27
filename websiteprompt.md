Build a premium, elegant, highly professional personal portfolio website for **Kishore**, an M.Sc. Data Science student interested in **Artificial Intelligence, Data Science, and software development**.

The portfolio should feel like a **high-end professional personal brand website**, not a generic student portfolio or template.

## 1. TECH STACK

Use ONLY the following primary technologies:

* React.js
* JavaScript
* HTML
* Tailwind CSS

You may use lightweight supporting libraries when genuinely useful, especially:

* React Icons for icons
* Framer Motion for subtle animations

Do NOT use unnecessary frameworks or UI libraries.

The website must be:

* Fully responsive
* Component-based
* Cleanly structured
* Accessible
* Fast-loading
* Production-quality
* Easy to maintain
* SEO-friendly

---

# 2. DESIGN DIRECTION

The visual identity should be:

**Elegant + Minimal + Premium + Professional + Modern Technology**

The website should look suitable for:

* Software developer applications
* AI/Data Science roles
* Internship applications
* Recruiters
* Professional networking

Avoid making it look like a gaming website, crypto website, or overly flashy AI landing page.

### Avoid

* Excessive neon colors
* Excessive glassmorphism
* Huge glowing effects
* Excessive gradients
* Too many floating elements
* Excessive 3D objects
* Excessive animations
* Skill percentage bars
* Generic template-like cards
* Crowded layouts

Use **whitespace, typography, alignment, hierarchy, and subtle motion** to create visual quality.

---

# 3. COLOR SYSTEM

Use a sophisticated dark theme.

Suggested palette:

* Background: #0B0B0B
* Primary text: #F5F5F5
* Secondary text: #A1A1A1
* Borders: #262626
* Accent: #C9A96E

The accent color should be used sparingly for:

* Active navigation
* Small labels
* Important highlights
* Buttons
* Hover states
* Small decorative lines
* Icons

Do not make the entire website gold.

Maintain strong contrast and readability.

---

# 4. TYPOGRAPHY

Use a modern professional typography system.

Suggested fonts:

* Headings: Space Grotesk or Manrope
* Body: Inter

Use typography as a major visual element.

Large headings should feel confident and editorial.

Example:

ABOUT ME

I'm Kishore.

The typography should create visual hierarchy without requiring excessive graphics.

---

# 5. NAVIGATION

Create a clean sticky navigation bar.

Left:

**KISHORE**

Right:

* Home
* About
* Skills
* Experience
* Education
* Certifications
* Achievements
* Contact

Add a:

**Resume**

button.

The navbar should:

* Become slightly more compact after scrolling
* Have a subtle background/border when scrolling
* Work perfectly on mobile
* Use a clean mobile hamburger menu

Do not make the navbar oversized.

---

# 6. HERO SECTION

The Hero section is the most important visual section.

Create a premium split layout.

Left side:

Small label:

**AI & DATA SCIENCE**

Large heading:

**Hi, I'm Kishore.**

Supporting headline:

**AI & Data Science Enthusiast**

Short description:

**I build practical solutions using AI, data science, and modern web technologies.**

Buttons:

**View Resume**

**Let's Connect**

Right side:

Display a professional profile image area.

Use a sophisticated image container rather than a generic circular avatar.

The profile image should have:

* Clean framing
* Subtle border
* Minimal accent detail
* Soft reveal animation

Below or around the Hero, subtly display technologies such as:

**Python · Java · React · AI · Data Science**

Do not overcrowd the Hero.

### Hero animation

On initial page load:

1. Navigation fades in
2. Small label appears
3. Main heading appears
4. Description appears
5. Buttons appear
6. Profile image appears

Use subtle fade + upward motion.

Do NOT use dramatic animations.

---

# 7. ABOUT ME SECTION

Create an editorial-style About section.

Heading:

**ABOUT ME**

Large statement:

**I'm Kishore.**

Content:

"I am an M.Sc. Data Science student at Periyar Maniammai University. I am interested in building a career in Artificial Intelligence and Data Science, with a strong interest in applying my technical knowledge to real-world problems. I am looking forward to gaining industrial experience, developing my skills, and contributing to practical AI and data-driven solutions."

Create a visually interesting layout using:

* Large typography
* Small supporting text
* Subtle divider lines
* Whitespace

Do NOT put the entire paragraph inside a boring centered card.

Optionally include a small visual statistics area such as:

**M.Sc. Data Science**

**B.Sc. Data Science**

**AI Developer Experience**

Keep these informational and factual.

---

# 8. SKILLS SECTION

Heading:

**SKILLS**

Do NOT use percentage/progress bars.

Instead, organize skills into elegant categories.

### Programming & Development

* Python
* Java
* JavaScript

### Frontend

* HTML
* React.js
* Tailwind CSS

### Backend

* Express.js

### Databases

* MySQL
* MongoDB

Use clean skill cards or pill/card combinations.

Each skill can have:

* Icon
* Name
* Category

Add subtle hover effects:

* Slight upward movement
* Border highlight
* Small accent transition

Do not exaggerate the animations.

---

# 9. EXPERIENCE SECTION

Heading:

**EXPERIENCE**

Use a premium vertical timeline.

Experience:

### AI Developer

**ESOL Technologies**

**May 2026 — June 2026**

Description:

"Worked as an AI Developer Intern and gained practical exposure to AI and data-related development in an industry environment."

Use only factual information provided above.

Do not invent:

* Projects
* Client names
* Technologies
* Achievements
* Responsibilities

If additional details are not available, keep the description concise.

Make the timeline visually elegant with:

* Thin vertical line
* Small accent timeline marker
* Large year/date
* Company and role
* Supporting description

---

# 10. EDUCATION SECTION

Heading:

**EDUCATION**

Create a clean timeline.

### M.Sc. Data Science

**Periyar Maniammai University**

### B.Sc. Data Science

**Periyar Maniammai University**

Do not invent years if they are not provided.

Use the same visual language as the Experience timeline.

---

# 11. CERTIFICATIONS SECTION

Heading:

**CERTIFICATIONS**

Create a responsive card grid.

Each certification card should support:

* Certification name
* Issuing organization
* Date/year
* Certificate ID if available
* View Certificate button

Do not invent certification information.

If no certification data is currently provided, create a reusable empty/data-driven component structure that can easily accept certifications later.

Example data structure:

```js
const certifications = [
  {
    title: "",
    organization: "",
    year: "",
    link: ""
  }
];
```

Do not display empty fake certifications.

---

# 12. ACHIEVEMENTS SECTION

Heading:

**ACHIEVEMENTS**

Create an editorial-style achievement section rather than a basic bullet list.

Known achievement:

### 1st Prize — Python Debugging Contest

Use a large numbered visual:

**01**

Then:

**1st Prize**

**Python Debugging Contest**

Use a premium layout.

Create the component so more achievements can easily be added later.

Do not invent additional achievements.

---

# 13. CONTACT SECTION

Heading:

**LET'S CONNECT**

Main statement:

**Let's build something meaningful.**

Supporting text:

"Have an opportunity, project, or idea? Feel free to get in touch."

Create a premium contact layout.

Include:

* Email
* LinkedIn
* GitHub
* Contact form

Contact form fields:

* Name
* Email
* Subject
* Message

Button:

**Send Message →**

Do not hardcode fake email addresses or social URLs.

Create clearly marked placeholders where actual links need to be added.

The form should have:

* Validation
* Accessible labels
* Focus states
* Error states
* Success state

If there is no backend/email service configured, do not pretend that the form actually sends email. Structure it so a service can be integrated later.

---

# 14. FOOTER

Create a minimal professional footer.

Include:

**KISHORE**

Short tagline:

**AI & Data Science Enthusiast**

Social links:

* GitHub
* LinkedIn
* Email

Add:

© 2026 Kishore. All rights reserved.

Keep it minimal.

---

# 15. RESPONSIVE DESIGN

The website must work beautifully on:

* Desktop
* Laptop
* Tablet
* Mobile

Do not simply shrink the desktop design.

Create intentional responsive layouts.

### Desktop

Use:

* Large typography
* Two-column Hero
* Generous whitespace
* Timeline layouts
* Multi-column skill/certification grids

### Tablet

Adjust:

* Typography
* Grid columns
* Section spacing

### Mobile

Use:

* Single-column layout
* Hamburger navigation
* Properly scaled typography
* Full-width buttons where appropriate
* Comfortable padding
* No horizontal scrolling

Test at approximately:

* 1440px
* 1280px
* 1024px
* 768px
* 430px
* 390px
* 375px

---

# 16. ANIMATION SYSTEM

Use Framer Motion only where it improves the experience.

Recommended animations:

### Page load

* Fade in
* Slight upward movement

### Section reveal

* Fade + translateY

### Cards

* Slight hover lift
* Border transition

### Buttons

* Subtle arrow movement
* Background/border transition

### Navigation

* Smooth scroll

Avoid:

* Constant floating animations
* Spinning objects
* Excessive parallax
* Long animation durations
* Animations that interfere with reading

Respect `prefers-reduced-motion`.

---

# 17. INTERACTION DETAILS

Make the website feel polished.

Implement:

* Smooth scrolling
* Active navigation section
* Hover states
* Focus states
* Button transitions
* Image hover treatment
* Mobile navigation animation
* Scroll reveal
* Back-to-top behavior if appropriate

Every interactive element must clearly communicate that it is interactive.

---

# 18. ACCESSIBILITY

Follow accessibility best practices.

Use:

* Semantic HTML
* Proper heading hierarchy
* Accessible navigation
* Labels for form inputs
* Keyboard navigation
* Visible focus states
* Appropriate contrast
* Alt text for images
* Reduced motion support

Do not sacrifice accessibility for visual effects.

---

# 19. SEO

Add appropriate:

* `<title>`
* Meta description
* Open Graph metadata
* Semantic headings
* Image alt text
* Favicon support

Suggested title:

**Kishore | AI & Data Science Enthusiast**

Suggested description:

**Portfolio of Kishore, an M.Sc. Data Science student interested in Artificial Intelligence, Data Science, and modern software development.**

---

# 20. CODE ARCHITECTURE

Use reusable React components.

Suggested structure:

```text
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Experience.jsx
│   ├── Education.jsx
│   ├── Certifications.jsx
│   ├── Achievements.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
│
├── data/
│   ├── skills.js
│   ├── experience.js
│   ├── education.js
│   ├── certifications.js
│   └── achievements.js
│
├── assets/
│   └── profile.jpg
│
├── App.jsx
├── main.jsx
└── index.css
```

Keep content data-driven wherever practical.

Do not duplicate markup unnecessarily.

---

# 21. VISUAL QUALITY REQUIREMENT

The final result should feel like a portfolio designed by a professional UI/UX designer.

Prioritize:

1. Typography
2. Spacing
3. Alignment
4. Visual hierarchy
5. Consistency
6. Responsiveness
7. Subtle animation
8. Accessibility

The design should look impressive even if all animations are disabled.

---

# 22. IMPORTANT CONTENT ACCURACY

Use the following personal information exactly as the source of truth:

**Name:** Kishore

**Current education:**
M.Sc. Data Science — Periyar Maniammai University

**Previous education:**
B.Sc. Data Science — Periyar Maniammai University

**Career interest:**
Artificial Intelligence and Data Science

**Experience:**
AI Developer — ESOL Technologies
May 2026 — June 2026

**Skills:**

* Python
* Java
* JavaScript
* HTML
* React.js
* Tailwind CSS
* Express.js
* MySQL
* MongoDB

**Achievement:**

* 1st Prize — Python Debugging Contest

Do not fabricate additional experience, certifications, projects, job titles, awards, statistics, or professional claims.

---

# 23. FINAL DESIGN GOAL

The finished website should communicate:

**"This is a serious, technically oriented young professional who is building a career in AI and Data Science."**

It should be:

**Elegant. Minimal. Confident. Technical. Professional.**

The website should immediately attract attention through **visual hierarchy and refined design**, not excessive effects.

Build the complete working React + Tailwind portfolio, ensure all sections are connected through navigation, ensure the layout is responsive, and ensure the application runs without errors.
