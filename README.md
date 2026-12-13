# DSA visualizer

[Open the live site](https://dsawithstriver.vercel.app/) · [Browse the learning path](https://dsawithstriver.vercel.app/#home)

Open [index.html](index.html) in a browser. You can copy this file alone to another device. Internet access is only needed to visit the original sheet or practice links. The browser stores progress, saved lessons and theme locally when it permits storage. Moving the file or switching browsers may start a new progress record.

The file opens with **Hello Harsh**. Select **Next** to open the learning path with all 20 topics in the order of [Striver’s A2Z sheet](https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet?open=2006%2C1995%2C2017). All 495 positions are searchable, grouped by topic and difficulty. The sheet includes 453 practice entries and 42 learning entries. Basic Hashing appears in two modules with independent progress. Every entry opens an interactive lesson. Choose **Expand all** to see the whole list or **To do** to find unfinished items. **My notebook** remains available inside each lesson. Your previous notes use the same storage keys.

The introductory group includes ten activities. The first five pair the original programming articles with custom Java exercises. Try comparing two baskets, pricing a juice order, planning ferry trips, testing a ride’s height limit and counting staircase lights. Five more activities teach debugging, language choice and language basics through flag arrangements, sock pairs, robot parts, growing plants and sharing cookies. These original activities use Java, including the practice attached to the C++ and Python topics. The Java and Python source explanations require a login. Two original checkerboard and starlight activities cover the login-only pattern guides. Patterns 1–22 follow every Java print and line break. Five basic maths lessons show how to count digits, count odd digits, reverse numbers, test palindromes and pick the largest digit. Their Java and browser traces were compared for all 5,001 allowed inputs per problem. Four Basic Arrays lessons cover a running total, counting odd elements, checking for a drop and reversing in place. Use **Edit input** for a row of up to six values. The Java tests also exercise the full sheet size limits. The binary search lesson covers three approaches to **Search X in a sorted array**. Direct links to `#home`, `#lesson`, `#topic` and `#revision` skip the greeting.

## Choosing Java or Python

Choose **Python** beside Striver’s A2Z on the learning path or above the code in a lesson. **Java** is the default. The same two buttons appear in the reading views and in every topic guide. The choice follows you to the next lesson and is saved on this device when the browser permits storage. Switching keeps your input, approach, step and progress. The copy button uses the language you see.

All 495 lessons, including all 499 solution variants, and all 20 topic guides have Python 3 examples. For example, open [Two Sum](https://dsawithstriver.vercel.app/#learn/lab-2-20), select Python, then step through the loop. The variable `seen` is a dictionary. When it contains `{4: 0}`, it means the price 4 was seen at position 0. Switch to Java to see the same lookup with `HashMap`.

The Python snippets are ordinary functions. Call `solve`, `pattern` or `search` with the inputs from the example. Problems that take a node or tree include the class in the listing. The player builds these objects from the entered values. For an absent child in the input, use `None` or `null`. Some lessons teach a specific programming language as a topic. Switching the exercise keeps those facts intact.

## Using the player

1. Choose any lesson. In binary search, press **Next step** twice to open the middle page. The top labels point to positions. The numbers inside the boxes are values. The small numbers below count positions from zero.
2. Use **Play** for automatic steps or drag the timeline to any step. The speed menu offers a slower pace. With focus on the page, Space toggles playback and the arrow keys move one step.
3. Use **Edit input** to test your own numbers or an edge case. Binary search accepts 1 to 15 sorted numbers. Try **Missing target**. Switch between Linear search, Ordered scan and Binary search in the code panel. The input stays the same.
4. Press **Why?** in a practice story to pause on the current line. Pattern lessons also let you jump to the next print or the end of the row.
5. **Explanation** includes a guide to each line of the selected solution. **Dry run** lets you return to a particular step. **Topic guide** explains the vocabulary and shows individual operations in the selected language.
6. Use **Topic guide** to put the practice instructions in order. **Quick quiz** explains each answer, and **Exam prep** helps you practise writing it yourself.
7. **Mark as done** and **Revise later** work independently for each lesson. Previous progress in the binary search lesson carries over.

## Exploring a topic

Open a topic and choose **Explore** to see a step-by-step example with a memory sketch. You can select any statement, play automatically, or step forwards and backwards. Each guide explains how to recognise the topic, a common mistake and a practice exam question. A notebook also links back to its topic guide.

The 20 topic guides are separate from the 495 sheet entries. All 453 practice entries and 42 concept entries have players. A concept lesson uses an original Java exercise to illustrate the topic, including where the source explanation needs a login. The source link opens the corresponding page on takeUforward. Lesson names follow the sheet. Where a short title is ambiguous, read the task above the player for the exact input and output used here.

## Try a lesson

- [Two Sum](https://dsawithstriver.vercel.app/#learn/lab-2-20) shows how a shopper matches two prices. Watch which position is saved before a match is found.
- [Reverse a linked list](https://dsawithstriver.vercel.app/#learn/lab-7-31) lets you inspect each live link. Node numbers identify objects even when their values match.
- [Graph traversal](https://dsawithstriver.vercel.app/#learn/lab-15-1) explores depth first and breadth first. Visit the same graph with a different set of edges.
- [N queens](https://dsawithstriver.vercel.app/#learn/lab-6-17) shows how an unsuccessful choice is undone. Use **Next call** or **Next write** to explore a long trace. You can still return to any single step.

## Reading the code

In Java, the examples use a standalone class with a solve method. Some tasks normally take a node, an initialized object or a sequence of method calls. For these, a small driver may construct an example, call the algorithm and turn its answer into a printable value. Copy the relevant method into the practice site’s required signature when submitting. A list is entered as values in order. A tree uses level order with `null` for a missing child.

The 451 added lessons run a fixed set of precompiled Java instructions inside the offline page. Java source, compiler line mappings and local variable scopes travel together. The interpreter supports the instructions and standard-library methods used by these exercises. It accepts data for the lesson, not arbitrary source code. Library calls such as sorting are shown as one Java operation. Some views show a moving window over large structures. Classroom input limits keep animations manageable. A run over 5,500 steps or the memory budget prompts you to reduce the input. The explanation compares other approaches where relevant. The visualizer runs the same algorithm in either view. The offline player maps the shared execution steps onto Python statements. An update and a check can share a frame, in which case both lines are highlighted. The app does not need a Python installation and does not run an embedded Python interpreter. The Python listings are tested separately with CPython.

Notes and progress stay in the browser. Nothing you type in a lesson is uploaded to GitHub or Vercel.

## Project files

- Edit the HTML and styles in `src/page.html` and `src/style.css`. The original vector characters and book live in `src/art.js`.
- `src/search.js` contains the Java snippets and the JavaScript execution traces used for offline playback. The website does not require a Java runtime. `src/lesson.js` holds explanations and quiz content. `src/app.js` connects the views and controls.
- `src/labs.js` describes the activities, Java lines, inputs and playback steps. The teaching content, illustrated scenes and interactive study pages are in `src/fundamental-notes.js`, `src/fundamental-art.js`, `src/diagrams.js` and `src/study.js`.
- `src/sheet.js` contains the public topic, title, difficulty and routing data captured from the linked sheet. `src/catalog.js` joins verified lessons to their matching entries. `src/notebook.js` holds the personal study prompts. Pattern printing and teaching materials live in the `src/pattern*.js` files.
- The files named `digit-*` and `array-*` contain the Java exercises, notes, diagrams and animated scenes for beginner maths and arrays. `guides-a.js`, `guides-b.js` and `guides.js` contain the topic examples and controls.
- `src/chapters/` holds short groups of exercises. `compiler/chapters.js` builds Java source and compiles it with debug information. `compiler/classfile.js` reads the resulting program. `src/java-steps.js` runs it in the page. `src/workshop.js` connects input, code and teaching notes. `src/story-world.js`, the stage files and the memory diagrams turn snapshots into animated scenes.

- `src/language.js` and `src/language.css` provide the switch, Python highlighting and frame mapping. `src/early-python.js` and `src/guide-python.js` contain the introductory exercises and topic examples. `src/python-study.js` adapts the teaching material. `compiler/PythonTrees.java` uses the JDK syntax tree and types to describe each workshop method for `compiler/python.js`. This small generator handles the constructs used in this sheet.

## Publish an update

Vercel watches the `main` branch of this private GitHub repository. After changing a lesson or the interface, run the build and tests below. Commit the updated `index.html` alongside your source changes and push to `main`.

The Vercel project `algogrove-dsa` copies the committed `index.html` into the public output directory. A successful production deployment updates [dsawithstriver.vercel.app](https://dsawithstriver.vercel.app/). Visitors can read the code embedded in that page. Keep secrets out of the bundle.

## Build and verify

The distributed HTML needs only a browser. For development use Node.js, a recent JDK (21 or later) with `javac`, and Python 3 called `python` for tests. The verified build used Node 24, JDK 25 and Python 3.12. Temporary Java files stay under the ignored `.tools/` directory.

1. Run `node build.js` to rebuild `index.html`. The bundled Nunito and JetBrains Mono fonts include the SIL Open Font License.
2. Run `node --test tests/*.test.js` to check source matching, all lesson examples and edge cases, Java output, animation state and topic guides. The coverage test requires 495 distinct playable routes and compares each new Java method with the browser interpreter. The Python tests run all solution examples and guide statements, check normal and edge cases, and check the line highlighted by each lesson step.
3. For development checks only, run `node tests/preview.js`. On a fresh localhost origin open [original browser checks](http://127.0.0.1:8462/tests/browser.html) and [new lesson checks](http://127.0.0.1:8462/tests/browser.html#chapters) in separate tabs. The latter visits all 451 new lessons at a 360-pixel width and exercises both themes. Run [language switching checks](http://127.0.0.1:8462/tests/browser.html#python) separately on the same origin to check all 495 lessons and 20 guides in both languages. Stop the preview with Ctrl+C.
