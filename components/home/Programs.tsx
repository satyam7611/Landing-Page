import ProgramCard from "@/components/program/ProgramCard"

const programs = [
  {
    title: "FUN GROUP CLASSES",
    description: "Yoga, dance, HRX and many more",
    image: "/dance.webp",
  },
  {
    title: "AT-HOME WORKOUTS",
    description: "Yoga, dance, HRX and many more",
    image: "/home-workout.jpg",
  },
  {
    title: "WORKOUT AT ELITE & PRO GYMS",
    description: "Yoga, dance, HRX and many more",
    image: "/heavy.webp",
  },
]

const Programs=()=> {
  return (
    <section className=" text-white py-20" id="program">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-12">
          Our <span className="text-green-500">Program's</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {programs.map((program, index) => (
            <ProgramCard
              key={index}
              title={program.title}
              description={program.description}
              image={program.image}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default Programs;