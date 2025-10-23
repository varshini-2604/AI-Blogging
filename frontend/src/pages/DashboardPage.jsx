import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from '../api/axios'
import PostCard from '../components/PostCard'

export default function DashboardPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get('/posts')
        setPosts(res.data)
      } catch (err) {
        console.error('Failed to load posts:', err)
        // Show example posts if API fails or during development
        setPosts([
          {
            _id: '1',
            title: 'Getting Started with AI-Powered Blogging',
            content: 'Learn how to leverage artificial intelligence to enhance your writing process and create more engaging content. We\'ll explore various AI tools and techniques...',
            author: { name: 'John Doe' },
            createdAt: new Date().toISOString()
          },
          {
            _id: '2',
            title: '10 Tips for Better Technical Writing',
            content: 'Writing technical content doesn\'t have to be difficult. Here are 10 proven tips to improve your technical writing skills and make your content more accessible...',
            author: { name: 'Jane Smith' },
            createdAt: new Date().toISOString()
          },
          {
            _id: '3',
            title: 'The Future of Content Creation',
            content: 'AI tools are revolutionizing how we create and consume content. Explore the latest trends and technologies shaping the future of content creation...',
            author: { name: 'Alex Johnson' },
            createdAt: new Date().toISOString()
          }
        ])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome to AI Blog</h1>
          <p className="mt-2 text-gray-600">Discover AI-powered articles and share your thoughts</p>
        </div>
        <Link to="/create" className="mt-4 md:mt-0 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-500 transition-colors">
          Create New Post
        </Link>
      </div>
      
      {loading ? (
        <div className="text-center py-10">
          <div className="animate-pulse text-gray-500">Loading posts...</div>
        </div>
      ) : (
        <>
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {posts.map(post => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
          
          {posts.length === 0 && (
            <div className="text-center py-10">
              <h3 className="text-lg font-medium text-gray-900">No posts yet</h3>
              <p className="mt-2 text-gray-600">Be the first to create a post!</p>
            </div>
          )}
        </>
      )}
      
      <div className="mt-12 bg-gray-50 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Featured Topics</h2>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          {['AI & Machine Learning', 'Web Development', 'Data Science', 'Tech Trends'].map(topic => (
            <div key={topic} className="bg-white p-4 rounded-lg shadow-sm hover:shadow transition-shadow cursor-pointer">
              <p className="font-medium text-gray-800">{topic}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
