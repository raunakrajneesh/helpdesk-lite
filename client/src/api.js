export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export class ApiError extends Error {
  constructor(message, status = 0, code = 'API_ERROR') {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

async function request(path, { token, ...options } = {}) {
  if (path !== '/auth/login' && path !== '/auth/register' && !token) {
    throw new ApiError('Your session has expired. Please sign in again.', 401, 'UNAUTHORIZED')
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    })
  } catch {
    throw new ApiError('Unable to reach the server. Check your connection and try again.', 0, 'NETWORK_ERROR')
  }

  let data
  try {
    data = await response.json()
  } catch {
    throw new ApiError('The server returned an invalid response.', response.status, 'INVALID_RESPONSE')
  }

  if (!response.ok) {
    const message = typeof data?.error === 'string' ? data.error : `Request failed (${response.status}).`
    throw new ApiError(
      response.status === 401 ? 'Your session is invalid or expired. Please sign in again.' : message,
      response.status,
      response.status === 401 ? 'UNAUTHORIZED' : 'HTTP_ERROR',
    )
  }

  return data
}

function assertObject(value, key, label) {
  if (!value || typeof value !== 'object' || !(key in value)) {
    throw new ApiError(`The server returned an invalid ${label} response.`, 0, 'INVALID_RESPONSE')
  }
  return value[key]
}

export async function register({ name, email, password }) {
  const data = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
  const user = assertObject(data, 'user', 'registration')
  if (typeof data.token !== 'string' || typeof user.role !== 'string') {
    throw new ApiError('The server returned an invalid registration response.', 0, 'INVALID_RESPONSE')
  }
  return { token: data.token, user }
}

export async function login({ email, password }) {
  const data = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  const user = assertObject(data, 'user', 'login')
  if (typeof data.token !== 'string' || typeof user.role !== 'string') {
    throw new ApiError('The server returned an invalid login response.', 0, 'INVALID_RESPONSE')
  }
  return { token: data.token, user }
}

export async function getTickets(token, status = '') {
  const query = status ? `?status=${encodeURIComponent(status)}` : ''
  const data = await request(`/tickets${query}`, { token })
  const tickets = assertObject(data, 'tickets', 'tickets')
  if (!Array.isArray(tickets)) {
    throw new ApiError('The server returned an invalid tickets response.', 0, 'INVALID_RESPONSE')
  }
  return tickets
}

export async function createTicket(token, ticket) {
  const data = await request('/tickets', {
    token,
    method: 'POST',
    body: JSON.stringify(ticket),
  })
  return assertObject(data, 'ticket', 'ticket creation')
}

export async function getTicket(token, id) {
  const data = await request(`/tickets/${encodeURIComponent(id)}`, { token })
  return assertObject(data, 'ticket', 'ticket')
}

export async function updateTicketStatus(token, id, status) {
  const data = await request(`/tickets/${encodeURIComponent(id)}/status`, {
    token,
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
  return assertObject(data, 'ticket', 'ticket update')
}
