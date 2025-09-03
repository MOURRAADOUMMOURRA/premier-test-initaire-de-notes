const { test } = require('node:test')
const assert = require('node:assert')
const reverse = require('../utils/for_testing').reverse

test('reverse of a', () => {
  // Given
  const string = 'a'

  // When
  const result = reverse(string)

  // Then
  assert.strictEqual(result, string)
})

test('reverse of react', () => {
  const result = reverse('react')
  assert.strictEqual(result, 'tcaer')
})

test('reverse of saippuakauppias', () => {
  const result = reverse('saippuakauppias')
  assert.strictEqual(result, 'saippuakauppias')
})
