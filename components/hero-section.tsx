import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, Star, Truck } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/delicious-pizza-with-melted-cheese-and-fresh-toppi.jpg" alt="Delicious Pizza" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in-up">
            <Star className="w-4 h-4 text-secondary fill-secondary" />
            <span className="text-sm font-semibold text-foreground">Rated #1 Pizza in Town</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance animate-fade-in-up animation-delay-100">
            <span className="text-primary">Hot & Fresh</span>
            <br />
            Pizza Delivered
            <br />
            <span className="text-accent">To Your Door</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed animate-fade-in-up animation-delay-200">
            Craving something delicious? We serve the best pizzas and fast food made with fresh ingredients and lots of
            love. Order now and taste the difference!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up animation-delay-300">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 group">
              Order Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 bg-transparent">
              View Menu
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in-up animation-delay-400">
            <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm p-4 rounded-lg">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-card-foreground">30 Min Delivery</p>
                <p className="text-sm text-muted-foreground">Or it's free!</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm p-4 rounded-lg">
              <div className="bg-accent/10 p-3 rounded-lg">
                <Truck className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold text-card-foreground">Free Delivery</p>
                <p className="text-sm text-muted-foreground">On orders $25+</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-card/80 backdrop-blur-sm p-4 rounded-lg">
              <div className="bg-secondary/10 p-3 rounded-lg">
                <Star className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="font-semibold text-card-foreground">5 Star Rated</p>
                <p className="text-sm text-muted-foreground">By 1000+ customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
