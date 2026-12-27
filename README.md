# Ready!

Interview practice, out loud, on a small stage. Mike the microphone asks a real question, you answer by speaking or typing, and he shows which points of a good answer you covered and which one you forgot.

- Twelve questions in three groups: screens, systems, and you.
- Each question has five points, the reason each one matters, and one good answer you can listen to.
- Every question is a ticket worth up to three stars. One star opens the next question, and each star lights a bulb in the sign over the stage.
- Pace, length and filler words, when you speak.
- No account, no server, no paid AI. Answers and stars stay on the device.

## Run it

```
npm install
npm run web        # in the browser
npm run android    # on a phone or emulator (first: npx expo prebuild --clean)
npm run build      # the finished website, in dist/
npm test           # after a build; needs Edge (Windows) or Chrome
```

## How it is made

Expo and React Native, so one code runs on Android, iOS and the web.

| File | Job |
| --- | --- |
| `src/questions.ts` | the questions, their points and the good answers |
| `src/score.ts` | which points were said, stars, pace, days in a row |
| `src/ear.ts` | turns speech into text where the browser can |
| `src/path.tsx`, `practice.tsx`, `result.tsx` | the three screens |
| `src/look.tsx` | colours, buttons, stars and Mike |
| `src/stage.tsx` | the theatre: curtains, the sign with its bulbs, confetti |

**Speaking.** In the browser it uses the browser's own speech service (in Chrome that is Google's). In the phone app you use the microphone on the keyboard.

**Scoring.** It looks for the words of each point, not the meaning. That is quick, private and free, but it can miss a point said in other words, so you can tick it yourself.

**A new question** is one entry in `src/questions.ts`. The tests check that its good answer earns full marks and does not pass for another question.

`npm install` turns on a check before every push: build, types and all tests.
