"use client"
import Image from "next/image"
import { useState } from "react"
import {
  Card,
  CardContent
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

type BlogCardProps = {
  title: string
  description: string
  image: string
}

const BlogCard=({
  title,
  description,
  image,
}: BlogCardProps) =>{
    const [expanded,setExpanded]=useState(false)
  return (

    <Card className="bg-zinc-850 border-none overflow-hidden">

      <Image
        src={image}
        alt={title}
        width={400}
        height={250}
        className="w-full h-90 object-cover"
      />

      <CardContent className="p-6">

        <h3 className="text-white text-lg font-bold mb-2">
          {title}
        </h3>

        <p className="text-gray-400 text-sm mb-4">
          {expanded?description:description.substring(0,60)+"..."}
        </p>

        <Button className="bg-green-500 hover:bg-green-600 hover:cursor-pointer"  onClick={()=>setExpanded(!expanded)}>
          {expanded?"show less":"Read more"}
        </Button>

      </CardContent>

    </Card>
  )
}

export default BlogCard;
