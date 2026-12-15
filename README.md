# LearnWithMirah

Teacher portfolio website for **LearnWithMirah** — personalised home tuition for kids in Selangor, Malaysia.

## Stack

- React.js + Vite
- JavaScript (JSX)
- CSS3
- Lucide React

## Getting started

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Editing content

All teacher details, subjects, testimonials, and contact info live in:

`src/data/content.js`

Update `whatsappNumber` there to your real WhatsApp number (country code, no `+`).

## Replacing images

Drop new files into `src/assets/images/` and update the imports in `content.js`:

- `hero-teacher.jpg` — hero portrait
- `about-teaching.jpg` — about section photo
- `parent-1.jpg` / `parent-2.jpg` / `parent-3.jpg` — testimonial avatars
