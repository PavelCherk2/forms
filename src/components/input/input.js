import { useRef } from 'react';
import './input.css';

export function MyForm() {
  const nameInput = useRef()
  const emailInput = useRef()
  const passwordInput = useRef()

  function checkInfo(e) {
    e.preventDefault();

    const name = nameInput.current.value
    const email = emailInput.current.value
    const password = passwordInput.current.value

    if (name === '') {
      nameInput.current.focus()
      return
    }

    if (email === '') {
      emailInput.current.focus()
      return
    }

    if (password.length < 6) {
      alert("Too small password")
      return
    }

    alert(`Success! Name: ${name} Email: ${email} Password: ${password}`)
  }

  return (
    <form className='login-form' onSubmit={checkInfo}>
      <label>Name:</label>
      <input type='text' ref={nameInput} placeholder="Name"/>
      <label>Email:</label>
      <input type='text' ref={emailInput} placeholder="Email"/>
      <label>Password:</label>
      <input type='password' ref={passwordInput} placeholder="password"/>
      <button type='submit'>Login</button>
    </form>
  )
}