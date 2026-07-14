import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Accessibility Demo</h1>

      <section id="accessible-examples">
        <h2>Accessible examples</h2>

        <img src={reactLogo} width="40" height="40" alt="React logo" />

        <p>
          <label htmlFor="name">Name</label>
          <input id="name" type="text" name="name" />
        </p>

        <p>
          <a href="https://vite.dev/">Learn more about Vite</a>
        </p>

        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Count is {count}
        </button>
      </section>

      <section id="inaccessible-examples">
        <h2>Inaccessible examples (intentional pa11y failures)</h2>

        {/* Missing alt attribute on an informative image */}
        <img src={viteLogo} width="40" height="40" />

        {/* Insufficient color contrast */}
        <p style={{ color: '#dddddd', backgroundColor: '#ffffff' }}>
          This text has insufficient color contrast.
        </p>

        {/* Input with no associated label */}
        <p>
          <input type="text" placeholder="Email address" />
        </p>

        {/* Link with no discernible text */}
        <p>
          <a href="/"></a>
        </p>

        {/* Button with no accessible name */}
        <button type="button"></button>

        {/* Duplicate IDs on the page */}
        <div id="duplicate">First</div>
        <div id="duplicate">Second</div>
      </section>
    </>
  )
}

export default App
