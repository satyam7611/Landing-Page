import Image from "next/image"
import {
  Card,
  CardContent
} from "@/components/ui/card"

type ProgramCardProps = {
  title: string
  description: string
  image: string
}
const ProgramCard=({
  title,
  description,
  image
}: ProgramCardProps)=> {
  return (
    <Card className="overflow-hidden bg-black border-none group">

      <div className="relative">

        <Image
          src={image}
          alt={title}
          width={400}
          height={500}
          className="w-full h-105 object-cover group-hover:scale-110 transition duration-500"
        />

        <CardContent className="absolute bottom-0 bg-black/60 w-full p-6">

          <h3 className="text-white text-lg font-bold">
            {title}
          </h3>

          <p className="text-gray-300 text-sm">
            {description}
          </p>

        </CardContent>

      </div>

    </Card>
  )
}

export default ProgramCard;