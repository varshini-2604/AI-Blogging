import React, { useState } from 'react'
import axios from '../api/axios'
import AIContentSuggestionBox from '../components/AIContentSuggestionBox'
import { useNavigate } from 'react-router-dom'

export default function PostEditorPage() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/posts', { title, content }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      nav('/')
    } catch (err) { alert('Create failed') }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white rounded-xl shadow p-4">
          <input className="w-full border-b pb-2 mb-4 text-xl font-semibold" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
          <textarea className="w-full h-64 border rounded p-2" placeholder="Write markdown content..." value={content} onChange={e => setContent(e.target.value)} />
          <div className="mt-3 flex gap-2">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded" onClick={submit}>Publish</button>
            <button className="border px-4 py-2 rounded" onClick={() => { setTitle(''); setContent('') }}>Clear</button>
          </div>
        </div>
        <div>
          <AIContentSuggestionBox onInsert={(txt) => setContent(c => c + '\n\n' + txt)} />
        </div>
      </div>
    </div>
  )
}
