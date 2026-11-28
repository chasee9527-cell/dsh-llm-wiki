/**
 * 构建脚本用 esbuild 的 `--loader:.css=text` 把样式表打成字符串，
 * 这里给 tsc 同样的类型，避免 `import css from "./styles.css"` 报错。
 */
declare module "*.css" {
  const content: string;
  export default content;
}
