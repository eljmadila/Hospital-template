import React from 'react'
import Recentstories from '@/components/Recentstories'

function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50">
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Health Blog & Stories</h1>
        <p className="text-blue-100 max-w-2xl mx-auto text-lg">
          Stay informed with the latest medical news, health tips, and inspiring patient stories.
        </p>
      </section>

      <div className="py-12 bg-white">
        <Recentstories />
      </div>
    </div>
  )
}

export default BlogPage
