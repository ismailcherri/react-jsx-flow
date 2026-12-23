// Checks the built package against whichever React version is installed.
// Runs in plain Node from a project where react-jsx-flow is installed.
import assert from 'node:assert/strict'
import console from 'node:console'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

const require = createRequire(join(process.cwd(), 'smoke.cjs'))
const { createElement: h, version } = require('react')
const { renderToStaticMarkup: render } = require('react-dom/server')

const cjs = require('react-jsx-flow')
const esmPath = require
  .resolve('react-jsx-flow')
  .replace(/index\.cjs$/, 'index.js')
const esm = await import(pathToFileURL(esmPath).href)

for (const [format, lib] of Object.entries({ cjs, esm })) {
  const { For, ForMemo, ForIf, ForIfMemo, Show, Hide, Switch, Match } = lib
  const item = (value) => h('i', { key: value }, value)
  const fallback = h('b')

  for (const Component of [For, ForMemo]) {
    assert.equal(
      render(h(Component, { each: ['a', 'b'] }, item)),
      '<i>a</i><i>b</i>',
    )
  }
  for (const Component of [ForIf, ForIfMemo]) {
    assert.equal(
      render(h(Component, { each: ['a', 'b'], when: (v) => v === 'b' }, item)),
      '<i>b</i>',
    )
  }
  assert.equal(render(h(Show, { when: true, fallback }, h('i'))), '<i></i>')
  assert.equal(render(h(Hide, { when: true, fallback }, h('i'))), '<b></b>')
  assert.equal(
    render(
      h(
        Switch,
        { fallback },
        h(Match, { when: false }, h('u')),
        h(Match, { when: true }, h('i')),
      ),
    ),
    '<i></i>',
  )
  console.log(`react ${version}, ${format}: ok`)
}
