import React from 'react'
import Review from '../constants/review'
import BlogCard from '../ui/dashboard/blogs/blogCard'

const Blogs = () => {
  return (
    <div className="flex flex-col gap-10">
        <BlogCard />
        <Review />
    </div>
  )
}

export default Blogs