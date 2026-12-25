
import { defineConfig, postcssIsolateStyles } from 'vitepress'
import { referenceNavigationItems } from './referenceNavigation.ts'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: 'docs',

  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', href: '/icon.png' }],
    ['meta', { property: 'og:image', content: '/og-image.png' }],
    ['meta', { name: 'keywords', content: 'css,js,javascript,animation,keyframe,stylesheet,framework,tools,performance,typescript' }],

    [
      'script',
      { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-NY6W3XTT8W' }
    ],
    [
      'script',
      {},
      `window.dataLayer = window.dataLayer || [];
       function gtag(){dataLayer.push(arguments);}
       gtag('js', new Date());

       gtag('config', 'G-NY6W3XTT8W');`
    ]
  ],
    
  title: 'KeyframeKit',
  description: 'Unlock full playback control over your CSS animations with JavaScript.',

  titleTemplate: false,

  themeConfig: {
    outline: [2, 3],

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Get Started', link: '/get-started' },
      { text: 'Reference', link: '/reference/' }
    ],

    sidebar: {
      // '/reference/': referenceNavigationItems,
      '/reference/': [
        {
          text: 'KeyframeKit',
          link: '/reference/',
          items: referenceNavigationItems
        }
      ]
    },

    search: {
      provider: 'algolia',
      options: {
        appId: 'Y6JDLDXBTW',
        apiKey: 'e4f068056351821fc5a1613faec5fac9',
        indexName: 'KeyframeKit'
      }
    },

    /*
    search: {
      provider: 'local',
      options: {
        detailedView: false,
        async _render(src, env, md) {
          if (
            // !env.relativePath.startsWith('reference') ||
            env.relativePath === 'reference/index.md'
          ) {
            return ''
          }

          src = src.split('## See Also')[0]

          const html = await md.renderAsync(src, env)
          // if (env.frontmatter?.search === false) { return '' }
          
          return html
        }
      }
    },
    */

    socialLinks: [
      { icon: 'github', link: 'https://github.com/barhatsor/KeyframeKit' }
    ],

    footer: {
      message: 'Created by <a href="https://berryscript.com" target="_blank">Bar Hatsor</a>. MIT License.'
    },

    docFooter: {
      prev: false,
      next: false
    },

    sidebarMenuLabel: 'Reference'
  },

  // https://vitepress.dev/reference/site-config#transformpagedata
  // https://vitepress.dev/reference/frontmatter-config
  transformPageData(pageData, ctx) {
    const siteTitle = ctx.siteConfig.site.title

    let title
    if (pageData.frontmatter['layout'] === 'home') {
      title = `${pageData.frontmatter['hero'].name} | ${pageData.frontmatter['hero'].tagline}`
    } else if (pageData.relativePath.startsWith('reference')) {
      title = `${pageData.title} - Reference | ${siteTitle}`
    } else {
      title = `${pageData.title} | ${siteTitle}`
    }

    pageData.title = title

    const ogTitleMetaTag = ['meta', { name: 'og:title', content: pageData.title }]
    
    pageData.frontmatter['head'] ??= []
    pageData.frontmatter['head'].push(ogTitleMetaTag)
  },

  vite: {
    css: {
      postcss: {
        // scope the default theme's doc styles to exclude
        // `.vp-raw` subtrees, such as the playground's editor
        // https://vitepress.dev/guide/markdown#raw
        plugins: [postcssIsolateStyles()]
      }
    }
  },

  // fix vue parsing errors in code blocks
  // https://github.com/vuejs/vitepress/discussions/3724#discussioncomment-8963669
  markdown: {
    config(md) {
      const defaultCodeInline = md.renderer.rules.code_inline!
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) => {
        tokens[idx]!.attrSet('v-pre', '')
        return defaultCodeInline(tokens, idx, options, env, self)
      }
    }
  }
})
