import assert from 'node:assert/strict'
import { test } from 'node:test'
import { regexValidator } from '../src/@core/utils/validators'

test('optional fields and valid values pass', () => {
  assert.equal(regexValidator('', /^a$/), true)
  assert.equal(regexValidator('a', /^a$/), true)
})

test('each value must match even for a global expression', () => {
  assert.equal(regexValidator(['a', 'a'], /^a$/g), true)
  assert.equal(regexValidator(['a', 'b'], /^a$/g), 'The Regex field format is invalid')
})
