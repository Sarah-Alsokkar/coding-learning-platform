# Madar — Quiz Content Planning

This folder contains the approved content-planning documents for the quiz banks.
It is documentation-only: it does not modify the application, database, Prisma schema,
or existing quiz implementation.

## Approved question-bank totals

| Language | Questions |
|---|---:|
| HTML | 350 |
| CSS | 450 |
| JavaScript | 1,000 |
| Java | 700 |
| C# | 700 |
| PHP | 600 |
| Python | 900 |
| SQL | 500 |
| **Total** | **5,200** |

## Content rules

- Arabic is used for question statements, answer choices, correct-answer explanations,
  and learning guidance.
- Standard programming terminology, element names, attributes, APIs, syntax, and code
  identifiers remain in English.
- Every question must map to one distinct learning objective.
- Rephrasing the same fact, changing variable names, shuffling choices, or changing
  superficial examples does not create a new question.
- Difficulty describes the cognitive demand, not a different wording of the same fact.
- Questions must be technically correct, unambiguous, and reviewed before publication.
- Code examples must be safe, minimal, and relevant to the objective.

## Workflow

1. Approve each language content map.
2. Approve topic-level question allocation.
3. Define and record unique learning objectives.
4. Draft questions in reviewed batches.
5. Run duplicate, correctness, accessibility, and security reviews.
6. Integrate the approved bank into the existing application without disturbing
   unrelated project files.

## HTML map

See [HTML content map](./HTML.md).
