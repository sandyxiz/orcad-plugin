import assert from 'node:assert/strict'
import test from 'node:test'
import { EditorSelection } from '@codemirror/state'
import { widenNativeSelectAll } from './editorSelection.js'

const range = (from, to) => EditorSelection.create([EditorSelection.range(from, to)])
const viewport = { from: 100, to: 400 }

test('a selection spanning exactly the rendered lines is widened to the whole document', () => {
  assert.equal(widenNativeSelectAll(range(100, 400), viewport, 1000), true)
  assert.equal(widenNativeSelectAll(range(99, 401), viewport, 1000), true)
  assert.equal(widenNativeSelectAll(range(0, 400), { from: 0, to: 400 }, 1000), true)
  assert.equal(widenNativeSelectAll(range(600, 1000), { from: 600, to: 1000 }, 1000), true)
})

test('ordinary selections are left alone', () => {
  assert.equal(widenNativeSelectAll(range(150, 400), viewport, 1000), false)
  assert.equal(widenNativeSelectAll(range(100, 350), viewport, 1000), false)
  assert.equal(widenNativeSelectAll(range(200, 200), viewport, 1000), false)
  assert.equal(widenNativeSelectAll(range(0, 1000), viewport, 1000), false)
  assert.equal(widenNativeSelectAll(range(0, 300), { from: 0, to: 1000 }, 1000), false)
  const multi = EditorSelection.create([EditorSelection.range(100, 200), EditorSelection.range(300, 400)])
  assert.equal(widenNativeSelectAll(multi, viewport, 1000), false)
})
