import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from '../api/axios'
import ReactMarkdown from 'react-markdown'

export default function PostDetailPage() {
  const { id } = useParams()
  const [post, setPost] = useState(null)

  useEffect(() => {
    const load = async () => {
      const res = await axios.get(`/posts/${id}`)
      setPost(res.data)
    }
    load()
  }, [id])

  if (!post) return <div>Loading...</div>

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-6">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <div className="text-sm text-gray-500 mb-4">By {post.author?.name} • {new Date(post.createdAt).toLocaleString()}</div>
      <div className="prose max-w-none">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
  )
}
