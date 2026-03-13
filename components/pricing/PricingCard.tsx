import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"

type PricingCardProps = {
  title: string
  price: string
  features: string[]
}
const  PricingCard=({
  title,
  price,
  features,
}: PricingCardProps)=> {
  return (
    <Card className="bg-zinc-900 text-center border-none p-6">

      <CardHeader>
        <CardTitle className="text-green-500 text-lg">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent>

        <h2 className="text-3xl font-bold text-green-500 mb-6">
          {price}
        </h2>

        <ul className="text-gray-300 space-y-2 mb-6">
          {features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>

        <Button className="bg-orange-500 hover:bg-orange-600 hover:cursor-pointer">
          Buy Plan
        </Button>

      </CardContent>

    </Card>
  )
}

export default PricingCard;