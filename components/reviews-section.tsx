import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    comment:
      "Best pizza I've ever had! The crust is perfectly crispy and the toppings are always fresh. Delivery is super fast too!",
    image: "/happy-woman-smiling-portrait.jpg",
    date: "2 days ago",
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5,
    comment:
      "Amazing burgers and fries! The quality is consistently excellent and the prices are very reasonable. Highly recommend!",
    image: "/happy-man-smiling-portrait.jpg",
    date: "1 week ago",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    rating: 5,
    comment:
      "My go-to place for pizza nights! The BBQ chicken pizza is absolutely delicious. Customer service is also top-notch!",
    image: "/happy-woman-with-glasses-portrait.jpg",
    date: "2 weeks ago",
  },
  {
    id: 4,
    name: "David Thompson",
    rating: 5,
    comment:
      "Great food, great service! The loaded fries are incredible and the portions are generous. Will definitely order again!",
    image: "/happy-man-with-beard-portrait.jpg",
    date: "3 weeks ago",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    rating: 5,
    comment:
      "Love their veggie pizza! As a vegetarian, it's hard to find good options, but this place nails it every time.",
    image: "/happy-woman-with-curly-hair-portrait.jpg",
    date: "1 month ago",
  },
  {
    id: 6,
    name: "James Wilson",
    rating: 5,
    comment:
      "The pepperoni deluxe is my favorite! Always hot, fresh, and delicious. The delivery drivers are friendly too!",
    image: "/placeholder.svg?height=100&width=100",
    date: "1 month ago",
  },
]

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Testimonials</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            What Our <span className="text-primary">Customers</span> Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Don't just take our word for it - hear from our happy customers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card key={review.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-6">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-secondary fill-secondary" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-muted-foreground mb-6 leading-relaxed">"{review.comment}"</p>

                {/* Customer Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={review.image || "/placeholder.svg"}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-card-foreground">{review.name}</p>
                    <p className="text-sm text-muted-foreground">{review.date}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">1000+</p>
            <p className="text-muted-foreground">Happy Customers</p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-accent mb-2">5000+</p>
            <p className="text-muted-foreground">Orders Delivered</p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-secondary mb-2">4.9</p>
            <p className="text-muted-foreground">Average Rating</p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-bold text-primary mb-2">10+</p>
            <p className="text-muted-foreground">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
