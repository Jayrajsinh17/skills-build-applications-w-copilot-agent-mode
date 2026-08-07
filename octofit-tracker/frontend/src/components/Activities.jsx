import { useEffect, useMemo, useState } from 'react'
import { parseCollectionResponse } from '../lib/api'

const codespaceName = (import.meta.env.VITE_CODESPACE_NAME ?? '').trim()
const codespaceEndpoint = `https://${codespaceName}-8000.app.github.dev/api/activities/`
const endpoint = codespaceName
  ? codespaceEndpoint
  : 'http://localhost:8000/api/activities/'

function formatValue(value) {
  if (value === null || value === undefined) {
    return '-'
  }

  if (typeof value === 'object') {
    return JSON.stringify(value)
  }

  return String(value)
}

export default function Activities() {
  const [rows, setRows] = useState([])
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadActivities() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(endpoint)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const payload = await response.json()
        const parsed = parseCollectionResponse(payload)

        if (isMounted) {
          setRows(parsed.rows)
          setPagination(parsed.pagination)
        }
      } catch (requestError) {
        if (isMounted) {
          setRows([])
          setPagination(null)
          setError(requestError.message)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadActivities()

    return () => {
      isMounted = false
    }
  }, [])

  const columns = useMemo(() => {
    const columnSet = new Set()
    rows.forEach((row) => {
      if (row && typeof row === 'object' && !Array.isArray(row)) {
        Object.keys(row).forEach((key) => columnSet.add(key))
      }
    })
    return Array.from(columnSet)
  }, [rows])

  return (
    <section>
      <h2 className="h4 mb-3">Activities</h2>
      <p className="text-secondary small">{endpoint}</p>

      {loading && <div className="alert alert-info">Loading activities...</div>}
      {!loading && error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && rows.length === 0 && (
        <div className="alert alert-secondary">No activities returned by the API.</div>
      )}

      {!loading && !error && rows.length > 0 && (
        <div className="table-responsive">
          <table className="table table-striped table-sm align-middle">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row._id ?? row.id ?? index}>
                  {columns.map((column) => (
                    <td key={`${row._id ?? row.id ?? index}-${column}`}>
                      {formatValue(row[column])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pagination && (
        <pre className="small bg-light border rounded p-2 mb-0">
          {JSON.stringify(pagination, null, 2)}
        </pre>
      )}
    </section>
  )
}
