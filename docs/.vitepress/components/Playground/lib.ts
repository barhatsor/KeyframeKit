
/**
 * Loads the KeyframeKit library build artifacts needed by the playground: the
 * type declarations for the editor, and the library source as an
 * import map for the preview iframe.
 *
 * Note: the absolute URLs here are important, because if they were relative,
 * they would return an invalid response when navigating from another page due to a Vue bug.
 */
export async function fetchPlaygroundLib() {
  const fetchAsText = (url: string) => fetch(url).then(resp => resp.text())

  const [dtsSource, jsSource] = await Promise.all([
    fetchAsText('/playground/KeyframeKit/dist/index.d.ts'),
    fetchAsText('/playground/KeyframeKit/dist/index.js')
  ])

  const importMap = `
    <script type="importmap">
    {
      "imports": {
        "keyframekit": "data:text/javascript;base64,${btoa(jsSource)}"
      }
    }
    </script>
  `

  return { dtsSource, importMap }
}
