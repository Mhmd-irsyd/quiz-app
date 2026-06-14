// src/utils/auth.js
// Simple localStorage-based authentication (no backend)

const USERS_KEY = 'quizapp_users'
const SESSION_KEY = 'quizapp_session'

function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function registerUser(username, password) {
  username = username.trim()

  if (!username || !password) {
    return { success: false, message: 'Username dan password wajib diisi.' }
  }

  if (password.length < 6) {
    return { success: false, message: 'Password minimal 6 karakter.' }
  }

  const users = getUsers()
  const exists = users.some(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  )

  if (exists) {
    return { success: false, message: 'Username sudah digunakan.' }
  }

  users.push({ username, password })
  saveUsers(users)

  return { success: true, message: 'Registrasi berhasil! Silakan login.' }
}

export function loginUser(username, password) {
  username = username.trim()

  if (!username || !password) {
    return { success: false, message: 'Username dan password wajib diisi.' }
  }

  const users = getUsers()
  const user = users.find(
    (u) =>
      u.username.toLowerCase() === username.toLowerCase() &&
      u.password === password
  )

  if (!user) {
    return { success: false, message: 'Username atau password salah.' }
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify({ username: user.username }))
  return { success: true, message: 'Login berhasil!' }
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY)
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function isAuthenticated() {
  return !!getSession()
}