const rawCodespaceName = import.meta.env.VITE_CODESPACE_NAME

export const codespaceName = typeof rawCodespaceName === 'string'
  ? rawCodespaceName.trim()
  : ''

export const API_ORIGIN = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000'

export const API_BASE_URL = `${API_ORIGIN}/api`

export function buildApiUrl(resource) {
  const rawResource = String(resource).trim()

  if (rawResource.startsWith('/api/')) {
    const normalizedPath = `/${rawResource.replace(/^\/+|\/+$/g, '')}/`
    return `${API_ORIGIN}${normalizedPath}`
  }

  const normalizedResource = rawResource.replace(/^\/+|\/+$/g, '')
  return `${API_BASE_URL}/${normalizedResource}/`
}

export function parseCollectionResponse(payload) {
  if (Array.isArray(payload)) {
    return { rows: payload, pagination: null }
  }

  if (!payload || typeof payload !== 'object') {
    return { rows: [], pagination: null }
  }

  const candidates = ['data', 'results', 'items', 'docs']
  for (const key of candidates) {
    if (Array.isArray(payload[key])) {
      return { rows: payload[key], pagination: extractPagination(payload) }
    }
  }

  return { rows: [], pagination: extractPagination(payload) }
}

function extractPagination(payload) {
  const source = payload?.pagination && typeof payload.pagination === 'object'
    ? payload.pagination
    : payload

  const paginationKeys = [
    'page',
    'limit',
    'total',
    'totalPages',
    'hasNextPage',
    'hasPrevPage',
    'nextPage',
    'prevPage',
  ]

  const pagination = {}
  for (const key of paginationKeys) {
    if (source[key] !== undefined && source[key] !== null) {
      pagination[key] = source[key]
    }
  }

  return Object.keys(pagination).length > 0 ? pagination : null
}
