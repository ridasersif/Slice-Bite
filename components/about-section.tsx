import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

const features = [
  "Fresh ingredients sourced daily",
  "Authentic Italian recipes",
  "Made with love and passion",
  "Fast and reliable delivery",
  "Eco-friendly packaging",
  "Award-winning chefs",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/chef-making-pizza-in-kitchen.jpg"
                alt="Chef making pizza"
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
              <img
                src="/fresh-pizza-ingredients-tomatoes-basil-mozzarella.jpg"
                alt="Fresh ingredients"
                className="rounded-2xl shadow-xl w-full h-64 object-cover mt-8"
              />
              <img
                src="/pizza-oven-with-fire.jpg"
                alt="Pizza oven"
                className="rounded-2xl shadow-xl w-full h-64 object-cover -mt-8"
              />
              <img
                src="/happy-customers-eating-pizza.jpg"
                alt="Happy customers"
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-2xl">
              <p className="text-4xl font-bold">10+</p>
              <p className="text-sm">Years Experience</p>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <Badge className="mb-4 bg-accent/10 text-accent hover:bg-accent/20">About Us</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              We Serve <span className="text-primary">Quality</span> Food With <span className="text-accent">Love</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              At Slice & Bite, we're passionate about serving the best pizza and fast food in town. Our journey started
              over 10 years ago with a simple mission: to bring authentic flavors and quality ingredients to every meal.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every pizza is handcrafted by our expert chefs using traditional methods and the freshest ingredients. We
              believe that great food brings people together, and we're honored to be part of your special moments.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
