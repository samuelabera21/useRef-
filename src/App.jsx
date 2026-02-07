// ==============================
// useRef() vs useState() — NOTES
// ==============================
//
// useState()
// - Stores state
// - Triggers a RE-RENDER when value changes
// - Used when UI must update
//
// useRef()
// - Stores a mutable value
// - DOES NOT trigger re-render when value changes
// - Used when React needs to "remember" something
//   without affecting rendering
//
// Common use cases of useRef():
// 1️⃣ Accessing / interacting with DOM elements
//    (focus, styles, scroll, animations)
// 2️⃣ Managing focus, transitions, animations
// 3️⃣ Storing timers, intervals, previous values
//
// Key idea:
// 👉 If changing the value should NOT update the UI,
// 👉 use useRef instead of useState.
//

import Mycomponent from "./Mycomponent"

function App() {
  return (
    <>
      {/* Demo component showing practical useRef usage */}
      <Mycomponent/>
    </>
  )
}

export default App
