
import Image from "next/image";
import { Button } from "../ui/button";
const Hero=()=>{
    return (
        <section className="text-white w-full" id="home">
            <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 items-center gap-10">
                {/* left content */}
                <div>
                    <h1 className="text-5xl md:text-6xl font-bold text-green-500 leading-right">Commit To Be Fit</h1>
                    <p className="mt-4 text-lg text-gray-300">Once You see Result , It becomes an addiction</p>
                    <p className="mt-4 text-gray-400 max-w-md limit-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. At, quam.
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. At, quam.
                        
                    </p>
                      <Button className="mt-6 bg-green-500 hover:bg-green-600 cursor-pointer">
            Join Now
          </Button>
                </div>
                {/* right content */}
                 <div className="flex justify-center md:justify-end">
          <Image
            src="/men.png"
            alt="Gym Hero"
            width={450}
            height={500}
            className="object-contain"
          />
        </div>
            </div>
        </section>
    )
}

export default Hero;