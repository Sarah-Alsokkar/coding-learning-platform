# HTML — Content Map (350 Questions)

**Status:** Draft for content approval  
**Approved total:** 350 questions  
**Language:** Arabic explanations and questions; English HTML terminology and code  
**Scope:** Modern HTML, including HTML Living Standard concepts commonly used in current browsers.

> This document defines coverage and allocation. It is not the question bank.
> Questions must not be written until the topic map and allocations are approved.

## 1. Difficulty distribution

| Level | Questions | Intended cognitive demand |
|---|---:|---|
| Easy | 140 | Identify, define, recognize syntax, and understand basic use |
| Medium | 123 | Apply concepts, choose appropriate elements, interpret markup, and solve common scenarios |
| Hard | 87 | Analyze interactions, accessibility implications, parsing behavior, edge cases, and robust implementation |
| **Total** | **350** | |

Difficulty is assigned to a learning objective and its question, not used to repeat an objective at three levels. If an objective needs more than one question, each question must assess a genuinely different skill or sub-objective.

## 2. Topic allocation

| # | Main topic | Questions |
|---:|---|---:|
| 1 | Document structure and HTML syntax | 18 |
| 2 | Elements, tags, and nesting rules | 28 |
| 3 | Text content and inline semantics | 20 |
| 4 | Links and navigation | 14 |
| 5 | Images and embedded media | 18 |
| 6 | Lists | 12 |
| 7 | Tables | 14 |
| 8 | Forms and form structure | 34 |
| 9 | Input types and controls | 18 |
| 10 | Form validation and submission behavior | 16 |
| 11 | Semantic HTML and page landmarks | 18 |
| 12 | Document head, metadata, and SEO foundations | 18 |
| 13 | Linking scripts, stylesheets, and external resources | 16 |
| 14 | Global attributes and element-specific attributes | 18 |
| 15 | Custom data attributes | 8 |
| 16 | Accessibility in HTML | 22 |
| 17 | Responsive images and resource selection | 12 |
| 18 | SVG and Canvas embedding/use in HTML | 12 |
| 19 | Interactive and reusable HTML features | 18 |
| 20 | Parsing, obsolete markup, security, performance, and validation | 16 |
| | **Total** | **350** |

## 3. Detailed learning-objective map

### 1. Document structure and HTML syntax — 18

- Purpose of HTML and the role of markup.
- `<!DOCTYPE html>` and standards mode.
- Root `html` element and the `lang` attribute.
- `head` versus `body`.
- Character encoding with `meta charset`.
- Viewport metadata and its purpose.
- Start tags, end tags, and void elements.
- Attribute syntax, quoted values, and boolean attributes.
- Comments and valid placement.
- HTML is not XML: practical syntax differences.
- Basic document skeleton and correct ordering.
- Whitespace and source formatting versus rendered output.

### 2. Elements, tags, and nesting rules — 28

- Difference between a tag and an element.
- Parent, child, and descendant relationships.
- Valid nesting and prohibited nesting patterns.
- Block-level and inline phrasing concepts as practical layout terminology, with the caveat that CSS determines display.
- Void elements such as `img`, `br`, `hr`, `input`, and `meta`.
- Optional tags and when omission is permitted.
- Nested elements and DOM tree structure.
- Element categories: metadata, flow, sectioning, heading, phrasing, embedded, and interactive content.
- Unknown elements and custom elements at a conceptual level.
- Common invalid-markup mistakes and their consequences.

### 3. Text content and inline semantics — 20

- Heading hierarchy: `h1`–`h6`.
- Paragraphs with `p`.
- Line breaks with `br` versus paragraph separation.
- Thematic breaks with `hr`.
- Importance and emphasis: `strong` and `em`.
- Presentational versus semantic text: `b` and `i`.
- `mark`, `small`, `del`, `ins`, `sub`, and `sup`.
- Code-related elements: `code`, `pre`, `kbd`, `samp`, and `var`.
- Quotations: `q`, `blockquote`, and `cite`.
- Abbreviations with `abbr`.
- Bidirectional text: `bdi` and `bdo`.
- Contact information with `address`.
- Time and machine-readable dates with `time`.

### 4. Links and navigation — 14

- Anchor element `a` and the `href` attribute.
- Absolute and relative URLs.
- Fragment identifiers and in-page navigation.
- Email and telephone links using `mailto:` and `tel:`.
- Link text and descriptive accessible names.
- `target` behavior and safe use of new browsing contexts.
- `rel` values, including `noopener`, `noreferrer`, and `nofollow`.
- Download links and the `download` attribute.
- Difference between a link and a button.
- Linking to resources versus navigation.

### 5. Images and embedded media — 18

- `img`, `src`, and `alt`.
- Meaningful, decorative, and functional image alternatives.
- `width` and `height` attributes and layout stability.
- `figure` and `figcaption`.
- Image formats as they relate to HTML usage.
- `picture` and `source`.
- `srcset` and `sizes` concepts.
- Audio with `audio` and `source`.
- Video with `video`, `source`, and `track`.
- Captions and subtitles using WebVTT tracks.
- Media controls, autoplay restrictions, muted playback, and loop.
- Embedded external content with `iframe`.
- `title`, sandboxing, and permissions considerations for iframes.
- Fallback content and unsupported media sources.

### 6. Lists — 12

- Ordered lists: `ol` and `li`.
- Unordered lists: `ul` and `li`.
- Description lists: `dl`, `dt`, and `dd`.
- Nested lists and valid structure.
- `start`, `reversed`, and `type` on ordered lists.
- Appropriate list choice for the information being represented.
- Common list nesting errors.

### 7. Tables — 14

- Appropriate use of tables for tabular data, not page layout.
- `table`, `tr`, `td`, and `th`.
- `caption`.
- `thead`, `tbody`, and `tfoot`.
- Header associations using `scope`.
- `colspan` and `rowspan`.
- Simple versus complex table headers.
- Accessible table structure.
- Common malformed table structures.

### 8. Forms and form structure — 34

- Purpose of the `form` element.
- `action` and `method`.
- GET versus POST at the HTML form level.
- `label` and its association with controls.
- `for` and matching control `id`.
- `fieldset` and `legend`.
- `name` versus `id`.
- Successful controls and form-data submission basics.
- Submit, reset, and ordinary buttons.
- `button` types and default behavior.
- `form` attribute for controls outside a form.
- `autocomplete`.
- `novalidate` and `formnovalidate`.
- `enctype`, including multipart form data.
- `accept-charset`.
- Hidden controls and their limitations.
- Disabled versus read-only controls.
- Required controls.
- Placeholder text versus labels.
- Grouping related controls.
- Multiple forms and control ownership.
- Common form markup errors.

### 9. Input types and controls — 18

- Text, password, email, URL, and search inputs.
- Number and range inputs.
- Date, time, datetime-local, month, and week inputs.
- Checkbox and radio behavior.
- File inputs and `multiple`.
- Hidden inputs.
- Color input.
- Submit, reset, and button input types.
- `textarea`.
- `select`, `option`, and `optgroup`.
- `datalist`.
- `output`.
- `meter` versus `progress`.
- Appropriate control selection for a data-entry task.

### 10. Form validation and submission behavior — 16

- Native constraint validation.
- `required`.
- `min`, `max`, and `step`.
- `minlength` and `maxlength`.
- `pattern` and regular-expression constraints.
- `type`-based validation.
- `checkValidity()` and `reportValidity()` concepts.
- `:valid` and `:invalid` as CSS states.
- Validation messages and user experience.
- Client-side validation is not a substitute for server-side validation.
- Submission behavior when constraints fail.
- Avoiding misleading validation and inaccessible error handling.

### 11. Semantic HTML and page landmarks — 18

- Why semantic markup matters.
- `header` and `footer`.
- `main`.
- `nav`.
- `section`.
- `article`.
- `aside`.
- `address` in its intended semantic context.
- Sectioning content and heading structure.
- Multiple header/footer elements in different scopes.
- Landmark purpose and assistive-technology navigation.
- Choosing semantic elements instead of generic `div` and `span`.
- Avoiding semantic elements used only for visual appearance.

### 12. Document head, metadata, and SEO foundations — 18

- `title`.
- `meta charset`.
- `meta name="description"`.
- Viewport metadata.
- `link` and relationship values such as `icon`, `canonical`, and stylesheet.
- Favicon declarations.
- Language declaration on the document root.
- Open Graph metadata as a widely used convention.
- Robots metadata as a publishing hint.
- Canonical URL purpose.
- `base` and its effect on relative URLs.
- Metadata versus visible page content.
- Correct placement of metadata.
- Avoiding duplicate or misleading titles and descriptions.

### 13. Linking scripts, stylesheets, and external resources — 16

- `link rel="stylesheet"`.
- External, internal, and inline CSS as HTML integration choices.
- `script` element.
- Classic scripts versus modules.
- `defer` and `async`.
- Script placement and parsing implications.
- `type="module"`.
- `noscript`.
- `preload`, `prefetch`, and `preconnect` at a conceptual level.
- `integrity` and Subresource Integrity.
- `crossorigin`.
- Safe handling of third-party resources.
- Avoiding unnecessary blocking resources.

### 14. Global attributes and element-specific attributes — 18

- `id` uniqueness and use.
- `class`.
- `title`.
- `lang`.
- `dir`.
- `hidden`.
- `tabindex` and focus-order cautions.
- `contenteditable`.
- `draggable`.
- `spellcheck`.
- `translate`.
- `accesskey` and usability cautions.
- Boolean attributes and their presence-based behavior.
- `disabled`, `readonly`, `required`, and `multiple`.
- `role` and when native semantics should be preferred.
- `aria-*` attributes at a foundational level.
- Attribute value rules and common mistakes.

### 15. Custom data attributes — 8

- `data-*` naming.
- Reading data attributes through the DOM `dataset` API.
- String values and conversion needs.
- Appropriate uses for application-specific metadata.
- Why data attributes are not a secure storage mechanism.
- Avoiding duplication of native HTML attributes.
- Naming and maintenance conventions.

### 16. Accessibility in HTML — 22

- Semantic HTML as the accessibility foundation.
- Meaningful document language.
- Logical heading hierarchy.
- Accessible names for controls.
- Explicit and implicit labels.
- Alternative text decision-making.
- Keyboard access and focus order.
- Native interactive elements.
- Link versus button semantics.
- Landmark navigation.
- Table header relationships.
- Captions and transcripts for media.
- Form instructions and error associations.
- `aria-label`, `aria-labelledby`, and `aria-describedby`.
- `alt=""` for decorative images.
- Avoiding redundant or conflicting ARIA.
- Accessible names for icon-only controls.
- Focusability and `tabindex` cautions.
- Accessibility tree at a conceptual level.
- Testing markup with keyboard and assistive technologies.

### 17. Responsive images and resource selection — 12

- Purpose of responsive image markup.
- `srcset` with width descriptors.
- `sizes`.
- Density descriptors.
- Art direction with `picture`.
- `source` media conditions.
- Image fallback through `img`.
- `loading="lazy"`.
- `decoding`.
- `fetchpriority` and careful prioritization.
- Intrinsic dimensions and layout shifts.
- Selecting suitable resources without downloading unnecessarily large images.

### 18. SVG and Canvas embedding/use in HTML — 12

- Inline SVG versus external SVG image.
- `svg`, `viewBox`, and scalable graphics concepts.
- SVG accessibility basics and accessible naming.
- `img` referencing an SVG file.
- `canvas` element and fallback content.
- Canvas drawing requires scripting.
- Canvas bitmap dimensions versus CSS dimensions.
- When SVG is suitable versus Canvas.
- Security and trust considerations for embedded external SVG.
- Limitations of canvas content for assistive technologies.

### 19. Interactive and reusable HTML features — 18

- `details` and `summary`.
- `dialog` and its basic semantics.
- `open` attribute.
- `template` and inert template content.
- `slot` as a Web Components concept.
- Custom elements at a conceptual level.
- `popover` and its declarative HTML features.
- `inert`.
- `autofocus` and usability cautions.
- `hidden` versus visually hiding content.
- Native browser behavior versus JavaScript-driven behavior.
- Progressive enhancement.
- Feature support and graceful fallback.
- Avoiding custom controls when native elements meet the need.

### 20. Parsing, obsolete markup, security, performance, and validation — 16

- Browser parsing and DOM construction basics.
- Error recovery and why invalid markup may render unexpectedly.
- HTML validation and conformance checking.
- Deprecated/obsolete elements and attributes.
- Replacing presentational obsolete markup with semantic HTML and CSS.
- Safe output handling: HTML text versus untrusted HTML insertion.
- Risks of unsafe HTML injection.
- `iframe` sandboxing and least privilege.
- Third-party embeds and privacy considerations.
- External resource integrity and trust.
- Avoiding unnecessary scripts and resources.
- Lazy loading and performance trade-offs.
- Avoiding layout shifts with media dimensions.
- Progressive enhancement and graceful degradation.
- Valid, maintainable, readable markup.
- Security reminder: HTML validation does not replace application security controls.

## 4. Rules for converting objectives into questions

1. Give every question a stable unique ID, for example `HTML-FORM-001`.
2. Record exactly one primary learning objective per question.
3. Add secondary tags only when they genuinely help classify the question.
4. Do not create another question merely by changing names, values, option order, or wording.
5. Do not repeat one objective at Easy, Medium, and Hard unless the questions assess distinct sub-skills.
6. Each MCQ must have one defensible correct answer unless it is explicitly marked as multi-select.
7. Distractors must be plausible, but must not teach incorrect facts as if they were correct.
8. Explanations must explain why the correct answer is correct; where useful, briefly explain why the tempting alternatives are wrong.
9. Code snippets must be syntactically valid unless the question explicitly asks the learner to identify an error.
10. Every question must be reviewed for correctness, ambiguity, duplication, and accessibility of wording.

## 5. Proposed question record

The following is a planning schema, not an instruction to change the current application's data model:

```ts
type Difficulty = "easy" | "medium" | "hard";

type QuestionDraft = {
  id: string;
  language: "html";
  topicId: string;
  objectiveId: string;
  difficulty: Difficulty;
  type: "single-choice";
  question: string;       // Arabic
  code?: string;          // HTML code, when needed
  options: string[];      // Arabic explanation with English code terms
  correctAnswer: number;  // zero-based option index
  explanation: string;    // Arabic
  reviewStatus: "draft" | "reviewed" | "approved";
};
```

Do not wire this proposed shape into Prisma or the existing application until the current data model and quiz implementation have been inspected and an integration plan is approved.

## 6. Approval checklist

- [ ] Approve the 20 main topics.
- [ ] Approve the topic question counts (350 total).
- [ ] Approve the 140 / 123 / 87 difficulty distribution.
- [ ] Review the scope for obsolete or rarely used HTML features.
- [ ] Only after approval, split topics into unique learning objectives.
- [ ] Only after objective review, begin writing question batches.
