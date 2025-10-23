import React from 'react'
import { Link } from 'react-router-dom'

export default function PostCard({ post }) {
  const preview = post.content?.slice(0, 180) + (post.content?.length > 180 ? '...' : '')
  return (
    <div className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition">
      <h3 className="font-semibold text-lg text-gray-900">{post.title}</h3>
      <p className="text-sm text-gray-600 mt-2">{preview}</p>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-xs text-gray-500">By {post.author?.name || 'Unknown'}</div>
        <Link to={`/posts/${post._id}`} className="text-indigo-600 hover:underline text-sm">Read more</Link>
      </div>
    </div>
  )
}
