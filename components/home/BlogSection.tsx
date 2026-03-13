"use client"
import BlogCard from "@/components/blog/BlogCard"

const blogs = [
  {
    title: "How To Make Abs?",
    description:
"Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde mollitia distinctio quas. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "/dance.webp",
  },
  {
    title: "How To Make Abs?",
description:
"Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde mollitia distinctio quas. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "/home-workout.jpg",
  },
  {
    title: "How To Make Abs?",
 description:
"Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde mollitia distinctio quas. Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    image: "/heavy.webp",
  },
]

const BlogSection=()=> {
  return (
    <section className="bg-black text-white py-20" id="blog">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          Our <span className="text-green-500">Blog's</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {blogs.map((blog, index) => (
            <BlogCard
              key={index}
              title={blog.title}
              description={blog.description}
              image={blog.image}
            />
          ))}

        </div>

      </div>

    </section>
  )
}
export default BlogSection;