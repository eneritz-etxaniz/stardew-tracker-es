import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from './App.tsx'

describe('App', () => {
  it('renders the main area', () => {
    expect(renderToStaticMarkup(<App />)).toBe('<main></main>')
  })
})
