# 🔗 React useRef Hook — DOM Access Without Re-Rendering

## Overview

This project demonstrates the **React `useRef` hook** and how it differs from `useState`.

The main goal is to show how React can **remember values and interact with DOM elements**
**without triggering component re-renders**.

---

## What is `useRef`?

`useRef` is a React Hook that returns a **mutable reference object** with a single property:


Updating `ref.current`:
- ❌ Does NOT trigger a component re-render
- ✅ Persists between renders

This makes `useRef` ideal for **DOM access and mutable values**.

---

## useRef vs useState

| Feature | useState | useRef |
|-------|---------|--------|
| Triggers re-render | ✅ Yes | ❌ No |
| Updates UI | ✅ Yes | ❌ No |
| Access DOM elements | ❌ No | ✅ Yes |
| Stores mutable values | ❌ No | ✅ Yes |

---

## What This Project Demonstrates

- Focusing input elements programmatically
- Changing DOM styles directly
- Preventing unnecessary re-renders
- Managing multiple input references
- Observing render behavior with `useEffect`

---

## Key Concepts Shown

### 1️⃣ Accessing DOM Elements

Each input field uses a ref:

```js
const inputRef = useRef(null);
