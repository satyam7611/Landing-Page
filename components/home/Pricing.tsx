import PricingCard from "@/components/pricing/PricingCard"

const plans = [
  {
    title: "Basic Package",
    price: "30 Day in $10",
    features: [
      "No Personal Trainer",
      "Valid for 30 Days",
      "Full Day valid",
      "Lorem ipsum",
      "Lorem ipsum",
    ],
  },
  {
    title: "Premium Package",
    price: "30 Day in $10",
    features: [
      "No Personal Trainer",
      "Valid for 30 Days",
      "Full Day valid",
      "Lorem ipsum",
      "Lorem ipsum",
    ],
  },
  {
    title: "Diamond Package",
    price: "30 Day in $10",
    features: [
      "No Personal Trainer",
      "Valid for 30 Days",
      "Full Day valid",
      "Lorem ipsum",
      "Lorem ipsum",
    ],
  },
]

const  Pricing=()=> {
  return (
    <section className="bg-black text-white py-20" id="plan">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          Our <span className="text-green-500">Plan's</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              title={plan.title}
              price={plan.price}
              features={plan.features}
            />
          ))}

        </div>

      </div>

    </section>
  )
}
export default Pricing;