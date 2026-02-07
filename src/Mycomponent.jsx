import { useState, useEffect, useRef } from "react"

// ======================================
// KEY DIFFERENCE (VERY IMPORTANT)
// ======================================
//
// useState:
// - Causes component to re-render
// - Used when UI depends on the value
//
// useRef:
// - Does NOT cause re-render
// - Used for direct DOM access or storing mutable values
//
// useRef() returns an OBJECT like this:
// {
//   current: initialValue
// }
//
// The `current` property can store:
// - numbers
// - strings
// - objects
// - arrays
// - DOM elements
//
// Updating `ref.current` does NOT re-render the component
//

function Mycomponent() {

    // Instead of useState (which would re-render),
    // we use useRef to store references to input elements
    //
    // Each ref will point to a specific DOM node
    const inputRef1 = useRef(0);
    const inputRef2 = useRef(0);
    const inputRef3 = useRef(0);

    // useEffect WITHOUT dependency array
    // This runs after EVERY render
    //
    // In this example, notice:
    // - Clicking buttons does NOT cause re-render
    // - So this log appears ONLY ONCE
    useEffect(() => {
        console.log("component rendered!");
    })

    // ==============================
    // Button click handlers
    // ==============================

    function handleClick1(){
        // Focus the first input element
        // This directly manipulates the DOM
        inputRef1.current.focus();

        // Change background color dynamically
        inputRef1.current.style.backgroundColor = "green";

        // Reset other inputs
        inputRef2.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "";

        // Logs the actual DOM element
        console.log(inputRef1.current);
    }

    function handleClick2(){
        inputRef2.current.focus();
        inputRef1.current.style.backgroundColor = "";
        inputRef2.current.style.backgroundColor = "yellow";
        inputRef3.current.style.backgroundColor = "";

        console.log(inputRef2.current);
    }

    function handleClick3(){
        inputRef3.current.focus();
        inputRef1.current.style.backgroundColor = "";
        inputRef2.current.style.backgroundColor = "";
        inputRef3.current.style.backgroundColor = "red";

        console.log(inputRef3.current);
    }

    // IMPORTANT OBSERVATION:
    // ----------------------------------
    // Clicking buttons:
    // - changes DOM styles
    // - moves focus
    // - updates ref.current
    //
    // BUT:
    // ❌ does NOT trigger component re-render
    //
    // This is EXACTLY why useRef exists.
    //

  return (
    <div>

        {/* Button + Input pair #1 */}
        <button onClick={handleClick1}>click me</button>
        <input ref={inputRef1} />

        {/* Button + Input pair #2 */}
        <button onClick={handleClick2}>click me</button>
        <input ref={inputRef2} />

        {/* Button + Input pair #3 */}
        <button onClick={handleClick3}>click me</button>
        <input ref={inputRef3} />

    </div>
  )
}

export default Mycomponent
