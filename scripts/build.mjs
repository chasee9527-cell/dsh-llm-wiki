/**
 * 把 src/entry.tsx 打成宿主可直接加载的 client.js。
 *
 * 产物格式是 Client 模块装载器的约定：一个 `window.__ModuleLoader__.load({ id, factory })`，
 * `factory(require)` 返回 `{ inject, apply }`。React 由宿主的模块表提供，不进包体积。
 *
 * CSS 流水线：
 *  1. 用 Tailwind v4 (@tailwindcss/node + @tailwindcss/oxide) 编译 `src/styles/boardui-scoped.css`
 *     （无全局 preflight，并将 `:root` 作用域化到 `.dsh-llm-wiki`，防止污染 DSH 宿主）；
 *  2. 拼接 `src/styles.css`，以字符串内联进组件 `<style>`（卸载即清理）。
 */
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { build } from 'esbuild'
import { compile } from '@tailwindcss/node'
import { Scanner } from '@tailwindcss/oxide'
import postcss from 'postcss'
import selectorParser from 'postcss-selector-parser'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const srcDir = resolve(root, 'src')
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))

async function compileBoardUiCss() {
  const entryPath = resolve(srcDir, 'styles/boardui-scoped.css')
  const raw = await readFile(entryPath, 'utf8')
  const compiler = await compile(raw, {
    base: dirname(entryPath),
    onDependency() {},
  })

  const scanner = new Scanner({
    sources: [{ base: srcDir, pattern: '**/*.{ts,tsx,css}', negated: false }],
  })
  const candidates = scanner.scan()
  let compiled = compiler.build(candidates)

  // 将 Tailwind @theme / BoardUI :root 变量作用域化到 .dsh-llm-wiki，避免泄露到 DSH 宿主 :root
  compiled = compiled.replace(/:root,\s*:host\b/g, '.dsh-llm-wiki')
  compiled = compiled.replace(/:root\b/g, '.dsh-llm-wiki')
  // 确保 .dark 仅作用在插件容器自身，不误伤宿主
  compiled = compiled.replace(/(^|[},;\s(])\.dark(?=\s*[,{[\s.#a-zA-Z*:)])/gm, '$1.dsh-llm-wiki.dark')
  return compiled
}

const [boardUiCss, customCss] = await Promise.all([
  compileBoardUiCss(),
  readFile(resolve(srcDir, 'styles.css'), 'utf8'),
])

const cssTree = postcss.parse(`${boardUiCss}\n${customCss}`)
cssTree.walkRules(rule => {
  if (rule.parent?.type === 'atrule' && /keyframes$/i.test(rule.parent.name)) return
  // Nested selectors are already inside a scoped parent.
  for (let ancestor = rule.parent; ancestor; ancestor = ancestor.parent) if (ancestor.type === 'rule') return
  rule.selector = selectorParser(selectors => {
    selectors.each(selector => {
      const first = selector.nodes.find(node => node.type !== 'comment')
      if (first?.type === 'class' && first.value === 'dsh-llm-wiki') return
      selector.prepend(selectorParser.combinator({ value: ' ' }))
      selector.prepend(selectorParser.pseudo({ value: ':where', nodes: [selectorParser.selector({ nodes: [selectorParser.className({ value: 'dsh-llm-wiki' })] })] }))
    })
  }).processSync(rule.selector)
})
const combinedCss = cssTree.toString().replace(/[ \t]+$/gm, '')

const result = await build({
  entryPoints: [resolve(srcDir, 'entry.tsx')],
  outfile: resolve(root, 'client.js'),
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome120', 'safari17'],
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  inject: [resolve(srcDir, 'react-shim.ts')],
  alias: {
    '@': srcDir,
  },
  plugins: [
    {
      name: 'atlas-jsx-runtime-shim',
      setup(pluginBuild) {
        pluginBuild.onResolve({ filter: /^react\/jsx-(dev-)?runtime$/ }, () => ({
          path: resolve(srcDir, 'jsx-runtime-shim.ts'),
        }))
      },
    },
    {
      name: 'atlas-combined-css',
      setup(pluginBuild) {
        pluginBuild.onLoad({ filter: /[/\\]src[/\\]styles\.css$/ }, () => ({
          contents: combinedCss,
          loader: 'text',
        }))
      },
    },
  ],
  external: ['react', 'react-dom'],
  legalComments: 'eof',
  charset: 'utf8',
  logLevel: 'warning',
})

const bundled = result.outputFiles[0].text
const indented = bundled
  .split('\n')
  .map((line) => (line.length > 0 ? `      ${line}` : line))
  .join('\n')

const client = `// 由 scripts/build.mjs 生成，请勿手改。
window.__ModuleLoader__.load({
  id: ${JSON.stringify(pkg.name)},
  factory(require) {
    const module = { exports: {} };
    const exports = module.exports;
    (function (module, exports, require) {
${indented}
    })(module, exports, require);
    return module.exports;
  },
});
`

await writeFile(resolve(root, 'client.js'), client, 'utf8')
console.log(
  `client.js 已生成：${(Buffer.byteLength(client) / 1024).toFixed(1)} KiB（CSS ${(Buffer.byteLength(combinedCss) / 1024).toFixed(1)} KiB）`,
)
