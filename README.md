# Tharun Kumar — AI/ML Engineer Portfolio

Live App - https://ai-portfolio-chatbot-five.vercel.app

A responsive React + Vite portfolio built from the supplied resume.

## Run locally

1. Install Node.js (LTS).
2. Extract this project folder.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production-ready site is generated in `dist/`.

## Customize

- Main content and project details: `src/App.jsx`
- Colors, layout and responsive styling: `src/styles.css`
- Resume PDF: `public/resume.pdf`

## Resume chatbot

1. Create a Groq API key.
2. Copy `.env.example` to `.env` and set `GROQ_API_KEY`.
3. For Vercel, add `GROQ_API_KEY` in Project Settings > Environment Variables.
4. Restart `npm run dev` after changing `.env`.

The chatbot sends questions to `/api/chat`. The API key is read only by the local Vite middleware or serverless handler and is never included in the browser bundle. Answers are restricted to the structured resume data in `src/resumeData.js`.

## Deploy

The project can be deployed to Vercel:
1. Push the extracted folder to a GitHub repository.
2. Import that repository into Vercel.
3. Use `npm run build` as the build command.
4. Use `dist` as the output directory.

## Notes

Project descriptions and metrics are based on the supplied resume. Only the Breast Cancer Prediction project had GitHub and live URLs listed in the resume; other project links are intentionally omitted rather than invented.
