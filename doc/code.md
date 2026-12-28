# Code

Code can be inline, like `npm start`, or in a block.

```js
function greet(name) {
  return `Hello ${name}`
}
```

Use the `code` tag for inline code. Wrap it in a `pre` tag to get a block, which preserves spaces and new lines. Markdown does it for you.

## Font

Use a _monospaced font_, so that characters are aligned in columns.

<!-- START snippet {"file":"../css/typography.css","surround":"```css"} -->
```css
code {
  font-family: var(--font-mono);
}
```
<!-- END snippet {"surround":"```"} -->

## Padding

Leave some space between the code and the edge of its background. The `code` inside a `pre` needs no padding, otherwise it would be added to the one of the block.

<!-- START snippet {"file":"../css/layout.css","surround":"```css"} -->
```css
code {
  padding: var(--size-1) var(--size-2);
}

pre {
  padding: var(--size-4);

  code {
    padding: 0;
  }
}
```
<!-- END snippet {"surround":"```"} -->

## Colors

A subtle background is enough to tell code from text. Selected code has its own color too, see [colors](../page/colors.html).

<!-- START snippet {"file":"../css/colors.css","surround":"```css"} -->
```css
code,
pre {
  background: var(--paper-code);
}

::selection {
  background: var(--paper-3);
}

code::selection,
pre::selection {
  background: var(--ink-2);
  color: var(--paper-1);
}
```
<!-- END snippet {"surround":"```"} -->

## Snippets

The CSS snippets in this page are not copied by hand: [codinj](https://github.com/fibo/codinj) injects them from the stylesheets used by this page. So the documentation always shows the code that is really used.