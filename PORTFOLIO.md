# Ganesh Portfolio

## Who
Ganesh, backend developer building practical solutions to real-world problems. Pune, India.

## Stack
React + Vite + Tailwind CSS. Font: a clean sans (Figtree) for text, a monospace for small labels and tags. No other packages without asking. Deploy on Vercel. Domain: ganeshkallure.xyz

## Layout (single scrolling page, light theme)
- Fixed full-screen looping background video behind everything: muted, autoplay, loop, playsInline, object-cover, file at public/bg.mp4. Until I provide the real video, use a soft sky-blue gradient as a placeholder. Swapping the video later must only mean replacing that one file.
- Floating pill navbar at the top: name on the left, links (Projects, Experience, About) and a dark "Say hi" button on the right. Smooth scroll to section ids.
- Hero: huge bold name, small uppercase mono role label, one-line tagline, rounded white pill buttons for GitHub, LinkedIn, X, LeetCode, Medium. Below it, a slowly scrolling strip of skills.
- Projects: heading with count, filter pills by tag, grid of frosted glass cards (year, title, one-line description, tag chips, GitHub and Visit buttons, optional LIVE badge, optional screenshot).
- Experience: simple vertical list of glass cards.
- GitHub contributions: one glass card with my contribution graph.
- About: one glass card with a short intro, one "Toolbox" glass card with tag groups, one "Elsewhere" card with link rows.
- Blog: glass card linking to my Medium.
- Contact: small label, then my email as a huge heading, resume download button, footer line.

## Style rules
- Glass cards: semi-transparent white, backdrop blur, big rounded corners, soft border, light shadow.
- Dark navy text, pill-shaped buttons and tags, generous spacing.
- Subtle reveal on scroll only. Respect prefers-reduced-motion.
- Mobile first: must look right at 375px and 1440px. No horizontal scroll. Tap targets at least 44px. On mobile the navbar collapses to name plus Say hi button.

## Rules for the AI
- One section per prompt. Don't touch finished sections. No new packages without asking.
- All content lives in src/data/content.js, never hardcoded in components.
- After building, actually open the page and check it at 375px and 1440px, then tell me what you saw.

## Content
- Name: Ganesh
- Tagline: Backend dev building practical solutions to real-world problems.
- Email: kallureganesh096@gmail.com
- Links: GitHub github.com/ganeshbk11, X x.com/GaneshKallure1, LinkedIn linkedin.com/in/ganeshkallure, LeetCode ganeshleetcode, Medium (TODO username)
- Resume: public/resume.pdf
- Projects v1: GitHub activity tracker, Vault, Todo list (descriptions and tags TODO, I will fill in)
