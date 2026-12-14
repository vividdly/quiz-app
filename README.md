# Tech Quiz

A computer hardware quiz web app built with Next.js for our final project.
Pick a category, answer 10 shuffled questions, and get instant feedback with an explanation for each one.

**Live demo:** https://YOUR-PROJECT.vercel.app

## Group members

## Group members

- Kryz
- Vincent
- Hero

## Features

- 5 categories: Hardware, Input & Output, Ports & Connectors, Software, Networking
- 10 questions per category, with questions and choices shuffled every game
- Answers are checked on the server (`POST /api/check`), so the correct answers are never sent to the browser
- Instant feedback with an explanation, plus a full review at the end
- Best score per category saved in the browser (localStorage)
- Keyboard controls: `1`–`4` or `A`–`D` to answer, `Enter` to continue
- About page and a custom 404 page

## Built with

- [Next.js](https://nextjs.org) (App Router)
- React
- Tailwind CSS
- Vercel (deployment)

## How it works

| Route | What it does |
| --- | --- |
| `/` | The quiz (start screen, questions, results) |
| `/about` | About the project and the team |
| `GET /api/questions` | Returns the categories and questions with shuffled options, **without** the answers |
| `POST /api/check` | Takes `{ categoryId, questionId, answer }` and returns whether it is correct, the correct answer and an explanation |

All questions are stored in `src/data/questions.js`.

## Project structure

```
src/
├── app/
│   ├── page.js              # quiz screens
│   ├── layout.js            # shared layout and page title
│   ├── globals.css          # styles
│   ├── not-found.js         # custom 404 page
│   ├── about/page.js        # about page
│   └── api/
│       ├── questions/route.js   # GET questions
│       └── check/route.js       # POST answer check
└── data/
    └── questions.js         # all quiz questions
```

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Adding questions

Open `src/data/questions.js` and add an object to a category's `questions` list.
Put the **correct answer first** in `options`. The app shuffles them automatically.

```js
{
  question: "What does PSU stand for?",
  options: ["Power Supply Unit", "Processor Speed Unit", "Primary System Utility", "Power Storage Unit"],
  explanation: "The PSU (Power Supply Unit) converts power from the outlet into power the computer can use.",
}
```
