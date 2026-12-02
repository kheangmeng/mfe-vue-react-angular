import './index.css';
import React from 'react'
import './refresh-preamble.js'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ProductList } from './components/ProductList'

/**
 * Mount contract shared by every remote:
 *   mount(el, props) -> { update(props), unmount() }
 */
export function mount(el, props = {}) {
  const root = createRoot(el)
  const render = (p) => root.render(<ProductList {...p} />)
  render(props)
  return {
    update: render,
    unmount: () => root.unmount(),
  }
}
