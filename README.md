# DSA visualizer

[Open the live site](https://dsawithstriver.vercel.app/) · [Browse the learning path](https://dsawithstriver.vercel.app/#home)

Open [index.html](index.html) in a browser. You can copy this file alone to another device. Internet access is only needed to visit the original sheet or practice links. The browser stores progress, saved lessons and theme locally when it permits storage. Moving the file or switching browsers may start a new progress record.

The file opens with **Hello Harsh**. Select **Next** to open the learning path with all 20 topics in the order of [Striver’s A2Z sheet](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet?open=2006%2C1995%2C2017). All 495 positions are searchable, grouped by topic and difficulty. The sheet includes 453 practice entries and 42 learning entries. Basic Hashing appears in two modules with independent progress. Choose **Animated** to see the 44 animated lessons, or use a **Notebook** to open a source, write a plan and replay a dry run you enter yourself. Notebook entries do not run Java or generate solutions. Some source pages require a sign-in.

The introductory group includes ten activities. The first five pair the original programming articles with custom Java exercises. Try comparing two baskets, pricing a juice order, planning ferry trips, testing a ride’s height limit and counting staircase lights. Five more activities teach debugging, language choice and language basics through flag arrangements, sock pairs, robot parts, growing plants and sharing cookies. These original activities use Java, including the practice attached to the C++ and Python topics. The Java and Python source explanations require a login. Two original checkerboard and starlight activities cover the login-only pattern guides. Patterns 1–22 follow every Java print and line break. Five basic maths lessons show how to count digits, count odd digits, reverse numbers, test palindromes and pick the largest digit. Their Java and browser traces were compared for all 5,001 allowed inputs per problem. Four Basic Arrays lessons cover a running total, counting odd elements, checking for a drop and reversing in place. Use **Edit input** for a row of up to six values. The Java tests also exercise the full sheet size limits. The binary search lesson covers three approaches to **Search X in a sorted array**. Direct links to `#home`, `#lesson`, `#topic` and `#revision` skip the greeting.

## Using the player

1. Choose any lesson. In binary search, press **Next step** twice to open the middle page. The top labels point to positions. The numbers inside the boxes are values. The small numbers below count positions from zero.
2. Use **Play** for automatic steps or drag the timeline to any step. The speed menu offers a slower pace. With focus on the page, Space toggles playback and the arrow keys move one step.
3. Use **Edit input** to test your own numbers or an edge case. Binary search accepts 1 to 15 sorted numbers. Try **Missing target**. Switch between Linear search, Ordered scan and Binary search in the Java panel. The input stays the same.
4. Press **Why?** in a practice story to pause on the current line. Pattern lessons also let you jump to the next print or the end of the row.
5. **Explanation** includes a guide to each line of the selected solution. **Dry run** lets you return to a particular step. **Topic guide** explains the vocabulary and shows individual operations.
6. Use **Topic guide** to put the practice instructions in order. **Quick quiz** explains each answer, and **Exam prep** helps you practise writing it yourself.
7. **Mark as done** and **Revise later** work independently for each lesson. Previous progress in the binary search lesson carries over.

## Exploring a topic

Open a topic and choose **Explore** to see a step-by-step Java example with a memory sketch. You can select any statement, play automatically, or step forwards and backwards. Each guide explains how to recognise the topic, a common mistake and a practice exam question. A notebook also links back to its topic guide.

The 20 topic guides are separate from the 495 sheet entries. Of the 495 entries, 44 have their own animated lessons. The remaining 451 have independent-study notebooks. Notes and progress are stored in the browser and are not sent to Vercel or GitHub.

## Project files

- Edit the HTML and styles in `src/page.html` and `src/style.css`. The original vector characters and book live in `src/art.js`.
- `src/search.js` contains the Java snippets and the JavaScript execution traces used for offline playback. The website does not require a Java runtime. `src/lesson.js` holds explanations and quiz content. `src/app.js` connects the views and controls.
- `src/labs.js` describes the activities, Java lines, inputs and playback steps. The teaching content, illustrated scenes and interactive study pages are in `src/fundamental-notes.js`, `src/fundamental-art.js`, `src/diagrams.js` and `src/study.js`.
- `src/sheet.js` contains the public topic, title, difficulty and routing data captured from the linked sheet. `src/catalog.js` joins verified lessons to their matching entries. `src/notebook.js` holds the personal study prompts. Pattern printing and teaching materials live in the `src/pattern*.js` files.
- The files named `digit-*` and `array-*` contain the Java exercises, notes, diagrams and animated scenes for beginner maths and arrays. `guides-a.js`, `guides-b.js` and `guides.js` contain the topic examples and controls.
- Rebuild with `node build.js`. Nunito and JetBrains Mono are bundled from Fontsource with the SIL Open Font License. Copies of both licenses are in `fonts/` and the HTML.
- Run `node --test tests/search.test.js tests/labs.test.js tests/patterns.test.js tests/sheet.test.js tests/frames.test.js tests/guides.test.js tests/arrays.test.js` with Node.js and a JDK on the path. These tests compile and run the actual displayed Java, then compare the state of the variables in an instrumented version with the JavaScript trace. Temporary compiler output goes into the ignored `.tools/` folder.
- For development checks only, run `node tests/preview.js` and visit [the browser checks](http://127.0.0.1:8462/tests/browser.html) with a fresh test origin. Stop the preview with Ctrl+C. These checks use a separate localhost storage area from the offline file.
