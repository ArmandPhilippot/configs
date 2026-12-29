import type { RulesOverrides } from "../../types";

/**
 * Retrieve the deviations from `eslint-plugin-jsx-a11y-x`'s `recommended` preset.
 *
 * @returns {RulesOverrides} The customized JSX A11y rules.
 */
export function getJsxA11yRules(): RulesOverrides {
  return {
    "jsx-a11y-x/alt-text": [
      "error",
      {
        elements: ["img", "object", "area", 'input[type="image"]'],
        img: ["Image", "Img"],
        object: ["Object"],
        area: ["Area"],
        'input[type="image"]': ["InputImage"],
      },
    ],
    "jsx-a11y-x/anchor-ambiguous-text": [
      "error",
      {
        words: ["click here", "here", "link", "a link", "learn more"],
      },
    ],
    "jsx-a11y-x/anchor-has-content": [
      "error",
      {
        components: ["Anchor", "Link"],
      },
    ],
    "jsx-a11y-x/anchor-is-valid": [
      "error",
      {
        components: ["Anchor", "Link"],
        specialLink: ["hrefLeft", "hrefRight"],
        aspects: ["noHref", "invalidHref", "preferButton"],
      },
    ],
    "jsx-a11y-x/aria-role": [
      "error",
      {
        allowedInvalidRoles: ["text"],
        ignoreNonDOM: true,
      },
    ],
    "jsx-a11y-x/autocomplete-valid": [
      "error",
      {
        inputComponents: ["Field", "FormField", "Input", "TextField"],
      },
    ],
    // Doesn't seem to work as expected at least with Astro
    "jsx-a11y-x/control-has-associated-label": "off",
    "jsx-a11y-x/heading-has-content": [
      "error",
      {
        components: ["Heading", "H1", "H2", "H3", "H4", "H5", "H6"],
      },
    ],
    "jsx-a11y-x/img-redundant-alt": [
      "error",
      {
        components: ["Image", "Img", "NextImage"],
        words: ["image", "photo", "picture"],
      },
    ],
    // Doesn't seem to work as expected at least with Astro
    "jsx-a11y-x/label-has-associated-control": "off",
    "jsx-a11y-x/lang": "error",
    "jsx-a11y-x/media-has-caption": [
      "error",
      {
        audio: ["Audio"],
        video: ["Video"],
        track: ["Track"],
      },
    ],
    "jsx-a11y-x/mouse-events-have-key-events": [
      "error",
      {
        hoverInHandlers: [
          "onMouseOver",
          "onMouseEnter",
          "onPointerOver",
          "onPointerEnter",
        ],
        hoverOutHandlers: [
          "onMouseOut",
          "onMouseLeave",
          "onPointerOut",
          "onPointerLeave",
        ],
      },
    ],
    "jsx-a11y-x/no-aria-hidden-on-focusable": "error",
    "jsx-a11y-x/no-autofocus": [
      "error",
      {
        ignoreNonDOM: true,
      },
    ],
    "jsx-a11y-x/no-distracting-elements": [
      "error",
      {
        elements: ["marquee", "blink"],
      },
    ],
    "jsx-a11y-x/no-interactive-element-to-noninteractive-role": "error",
    "jsx-a11y-x/no-noninteractive-element-interactions": [
      "error",
      {
        handlers: [
          "onClick",
          "onMouseDown",
          "onMouseUp",
          "onKeyPress",
          "onKeyDown",
          "onKeyUp",
        ],
      },
    ],
    "jsx-a11y-x/no-noninteractive-element-to-interactive-role": [
      "error",
      {
        ul: [
          "listbox",
          "menu",
          "menubar",
          "radiogroup",
          "tablist",
          "tree",
          "treegrid",
        ],
        ol: [
          "listbox",
          "menu",
          "menubar",
          "radiogroup",
          "tablist",
          "tree",
          "treegrid",
        ],
        li: ["menuitem", "option", "row", "tab", "treeitem"],
        table: ["grid"],
        td: ["gridcell"],
      },
    ],
    "jsx-a11y-x/no-redundant-roles": [
      "error",
      {
        nav: ["navigation"],
      },
    ],
    "jsx-a11y-x/prefer-tag-over-role": "warn",
  };
}
