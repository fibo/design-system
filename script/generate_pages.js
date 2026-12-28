import { readFile, writeFile } from 'node:fs/promises'
import { dirname, extname, join, parse } from 'node:path'
import { processPath } from 'codinj'
import markdownItParser from 'markdown-it'

const rootDir = dirname(import.meta.dirname)

/**
 * List of input files to generate HTML files in pages/ folder.
 *
 * Input files can be in html/ or doc/ folder according to the extension.
 */
const pages = [
  'code.md',
  'colors.md',
  'favicon.md',
  'homepage.html',
  'login.html',
  'principles.md',
  'typography.md'
]

const markdownIt = markdownItParser({ html: true })

function stripComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '')
}

async function getHtml(fileName) {
  const extension = extname(fileName)

  // If it is an HTML file, just strip the comments.
  if (extension === '.html') {
    const content = await readFile(join('html', fileName), 'utf-8')
    return stripComments(content)
  }

  // If it is a markdown, convert it to HTML. Snippet markers are comments.
  if (extension === '.md') {
    const content = await readFile(join('doc', fileName), 'utf-8')
    return stripComments(markdownIt.render(content))
  }
}

const head = await getHtml('_head.html', 'utf-8')

function getHead(pageName) {
  const ROOT_DIR = pageName === 'homepage' ? '.' : '..'
  return head.replaceAll('ROOT_DIR', ROOT_DIR)
}

function outputPath(pageName) {
  if (pageName === 'homepage') return join(rootDir, 'index.html')
  return join(rootDir, 'page', `${pageName}.html`)
}

async function generatePage(inputfileName) {
  const pageName = parse(inputfileName).name
  const content = await getHtml(inputfileName)

  const html = `<!doctype html>
${getHead(pageName)}<body>
${content}</body>
`

  await writeFile(outputPath(pageName), html)
}

export async function generatePages() {
  // Inject CSS snippets in docs.
  await processPath('doc')

  for (const fileName of pages) {
    await generatePage(fileName)
  }
}

if (import.meta.main) {
  generatePages()
}
