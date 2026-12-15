// @ts-check

/**
 * // Note: `inheritNone` is from `typedoc-plugin-no-inherit`
 * @type { import('typedoc').TypeDocOptions & 
 *         import('typedoc-plugin-markdown').PluginOptions &
 *         { inheritNone?: boolean } }
 */
export default {
  "name": "KeyframeKit",
  
	"plugin": [
    "typedoc-plugin-markdown",
    "typedoc-plugin-mdn-links",
    "typedoc-plugin-no-inherit",
    "./typedoc/plugin-param-names.js",
    "./typedoc/plugin-markdown-mdn-links-fix.js",
    "./typedoc/plugin-markdown-see-also.js"
  ],

  "tsconfig": "../tsconfig.json",
  "entryPoints": ["../src/index.ts"],
  "out": "docs/reference",

  "groupOrder": [
    "Sourcing Stylesheets",
    "Converting Stylesheet Keyframes",
    "Defining Animations",
    "Data Types",
    "Errors",
    "Deprecated"
  ],

  "validation": {
    "notExported": false
  },

  "disableSources": true,
  
  "router": "structure",

  "readme": "none",

  "entryFileName": "index",

  "expandParameters": true,
  "expandObjects": true,

  "useCodeBlocks": true,

  "hidePageHeader": true,

  // "namedParamName": "obj"

  "navigationJson": "docs/reference/navigation.json",
  "navigation": {
    "includeGroups": true,
    "includeCategories": true,
    "includeFolders": true,
  },

  "pageTitleTemplates": {
    "member": `<div class="subheader">{keyword} {kind}</div> {name}`
  },
  
  "inheritNone": true
};
