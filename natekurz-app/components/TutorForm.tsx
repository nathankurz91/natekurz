"use client"

import { useState } from "react"

export default function TutorForm() {
  const [input, setInput] = useState("")
  const [response, setResponse] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    fetch('/api/tutor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: input }),
    })
      .then(async (res) => {
        setLoading(false)
        if (!res.ok) {
          const body = await res.json().catch(() => ({}))
          throw new Error(body?.error || 'API error')
        }
        return res.json()
      })
      .then((data) => {
        setResponse(data.reply ?? 'No reply returned')
      })
      .catch((err) => {
        setError(err.message ?? String(err))
      })
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type here..."
          className="w-full p-3 border rounded-md min-h-[120px]"
        />
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">Submit</button>
          <button
            type="button"
            onClick={() => { setInput(""); setResponse(null) }}
            className="px-4 py-2 bg-gray-200 rounded-md text-black"
          >
            Clear
          </button>
        </div>
      </form>

      {loading && <p className="mt-4">Loading...</p>}
      {error && <p className="mt-4 text-red-600">Error: {error}</p>}
      {response && (
        <div className="mt-6 p-4 border rounded-md bg-gray-50">
          <strong className="text-black">Response:</strong>
          <p className="mt-2 text-black">{response}</p>
        </div>
      )}
    </div>
  )
}
