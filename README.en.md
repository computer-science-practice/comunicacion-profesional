# Professional Communication

The Professional Communication course of **Computer Science Practice**, a project with study
material for the Computer Engineering degree. It teaches writing in Spanish at work: planning,
writing clearly, correcting, and preparing emails, minutes, proposals, reports and documentation.
The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/comunicacion-profesional/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with sample texts before and after correcting them. |
| Concepts | One card per rule, piece of advice or idea. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 30 per topic (20 in the last five), at three levels: some are marked instantly, with hints, and others are for writing, with the task and the criteria ready for the AI you use. |
| Quick practice | Random self-marking exercises, one at a time. |
| Templates | Email, meeting notice, minutes, proposal, report, README and bug report, in Spanish, for Word, Google Docs or plain text. |
| Resources | Dictionaries, services that answer language questions and free guides. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty-one topics in four blocks:

**Thinking the text through**

1. [Who you write for and why](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-1/)
2. [What makes a text good](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-2/)
3. [Narrating, describing, explaining and arguing](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-3/)
4. [Planning a text](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-4/)

**Writing it**

5. [The paragraph](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-5/)
6. [Introductions, conclusions and definitions](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-6/)
7. [Summarising](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-7/)
8. [A formal, objective tone](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-8/)
9. [Clear sentences](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-9/)
10. [Connectors](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-10/)
11. [Precise words, terms and foreign words](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-11/)

**Correcting it**

12. [The comma](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-12/)
13. [The other punctuation marks](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-13/)
14. [Spelling and grammar doubts](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-14/)
15. [Capitals, italics, numbers and lists](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-15/)
16. [Revising a text](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-16/)

**Texts at work**

17. [The professional email](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-17/)
18. [The meeting notice and the minutes](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-18/)
19. [The project proposal](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-19/)
20. [The final report](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-20/)
21. [Technical documentation](https://computer-science-practice.github.io/comunicacion-profesional/en/temario/tema-21/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
public/plantillas/       ← the Word templates
astro.config.mjs         ← course configuration
```

There are no exams: writing cannot be examined with multiple-choice questions. In the English
version, the explanations are in English and the texts to work on are in Spanish. The Word templates
are written by a program in the generators repository. The shared configuration, header, footer and
deployment come from the shared [toolkit](https://github.com/computer-science-practice/toolkit)
repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries and
  exercises): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
