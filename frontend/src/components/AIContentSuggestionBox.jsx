import React, { useState } from 'react'
import axios from '../api/axios'

export default function AIContentSuggestionBox({ onInsert }) {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [output, setOutput] = useState('')

  const generate = async () => {
    setLoading(true)
    try {
      const res = await axios.post('/posts/suggest', { prompt }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      setOutput(res.data.suggestion || 'No suggestion')
    } catch (err) {
      setOutput('Failed to generate suggestion')
    } finally { setLoading(false) }
  }

  return (
    <div className="bg-gray-50 p-4 rounded-xl border">
      <label className="block text-sm font-medium text-gray-700">AI Prompt</label>
      <textarea className="w-full mt-2 p-2 rounded-md border" rows={3} value={prompt} onChange={e => setPrompt(e.target.value)} />
      <div className="flex gap-2 mt-2">
        <button className="bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-500" onClick={generate} disabled={loading}>{loading ? 'Generating...' : '✨ Generate'}</button>
        <button className="bg-white border px-3 py-1 rounded-md" onClick={() => { setOutput(''); setPrompt('') }}>Clear</button>
      </div>
      {output && (
        <div className="mt-3 bg-white p-3 rounded-md border text-sm text-gray-800">
          <div className="whitespace-pre-wrap">{output}</div>
          <div className="mt-2 text-right">
            <button className="text-indigo-600" onClick={() => onInsert(output)}>Insert into editor</button>
          </div>
        </div>
      )}
    </div>
  )
}
