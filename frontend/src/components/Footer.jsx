import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container mx-auto p-4 text-center text-sm text-gray-600">© {new Date().getFullYear()} AI Blog. All rights reserved.</div>
    </footer>
  )
}
