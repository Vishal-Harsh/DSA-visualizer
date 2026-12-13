# DSA visualizer

[Open the live site](https://dsawithstriver.vercel.app/) · [Browse the learning path](https://dsawithstriver.vercel.app/#home)

Open [index.html](index.html) in a browser. You can copy this file alone to another device. Internet access is only needed to visit the original sheet or practice links. The browser stores progress, saved lessons and theme locally when it permits storage. Moving the file or switching browsers may start a new progress record.

The file opens with **Hello Harsh**. Select **Next** to open the learning path with all 20 topics in the order of [Striver’s A2Z sheet](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet?open=2006%2C1995%2C2017). Only the Java sample **Search X in a sorted array** is available in this release. Direct links to `#home`, `#lesson`, `#topic` and `#revision` skip the greeting.

## Using the player

1. Press **Next step** twice to open the middle page. The top labels point to positions. The numbers inside the boxes are values. The small numbers below count positions from zero.
2. Use **Play** for automatic steps or drag the timeline to any step. The speed menu offers a slower pace. With focus on the page, Space toggles playback and the arrow keys move one step.
3. Use **Edit input** for 1 to 15 sorted numbers. Try **Missing target**. Switch between Linear search, Ordered scan and Binary search in the Java panel. The input stays the same.
4. **Explanation** includes a guide to each line of the selected solution. **Dry run** lets you return to a particular step. **Topic guide** explains the vocabulary and shows individual operations.

## Project files

- Edit the HTML and styles in `src/page.html` and `src/style.css`. The original vector characters and book live in `src/art.js`.
- `src/search.js` contains the Java snippets and the JavaScript execution traces used for offline playback. The website does not require a Java runtime. `src/lesson.js` holds explanations and quiz content. `src/app.js` connects the views and controls.
- Rebuild with `node build.js`. Nunito and JetBrains Mono are bundled from Fontsource with the SIL Open Font License. Copies of both licenses are in `fonts/` and the HTML.
- Run `node --test tests/search.test.js` with Node.js and a JDK on the path. These tests compile and run the actual displayed Java, then compare the state of the variables in an instrumented version with the JavaScript trace. Temporary compiler output goes into the ignored `.tools/` folder.
- For development checks only, run `node tests/preview.js` and visit [the browser checks](http://127.0.0.1:8462/tests/browser.html) with a fresh test origin. Stop the preview with Ctrl+C. These checks use a separate localhost storage area from the offline file.
