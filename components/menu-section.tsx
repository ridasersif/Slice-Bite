"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Flame } from "lucide-react"

const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    description: "Classic tomato sauce, fresh mozzarella, and basil",
    price: 12.99,
    image: "/margherita-pizza.jpg",
    popular: true,
  },
  {
    id: 2,
    name: "Pepperoni Deluxe",
    category: "Pizza",
    description: "Loaded with pepperoni, extra cheese, and Italian herbs",
    price: 15.99,
    image: "/pepperoni-pizza-with-lots-of-cheese.jpg",
    popular: true,
  },
  {
    id: 3,
    name: "BBQ Chicken Pizza",
    category: "Pizza",
    description: "BBQ sauce, grilled chicken, onions, and cilantro",
    price: 16.99,
    image: "/bbq-chicken-pizza-with-onions.jpg",
    popular: false,
  },
  {
    id: 4,
    name: "Veggie Supreme",
    category: "Pizza",
    description: "Bell peppers, mushrooms, olives, onions, and tomatoes",
    price: 14.99,
    image: "/colorful-vegetarian-pizza.png",
    popular: false,
  },
  {
    id: 5,
    name: "Classic Burger",
    category: "Fast Food",
    description: "Juicy beef patty, lettuce, tomato, cheese, and special sauce",
    price: 9.99,
    image: "/juicy-cheeseburger-with-lettuce-and-tomato.jpg",
    popular: true,
  },
  {
    id: 6,
    name: "Chicken Burger",
    category: "Fast Food",
    description: "Crispy chicken, mayo, lettuce, and pickles",
    price: 10.99,
    image: "/crispy-chicken-burger-with-mayo.jpg",
    popular: false,
  },
  {
    id: 7,
    name: "Loaded Fries",
    category: "Fast Food",
    description: "Crispy fries topped with cheese, bacon, and ranch",
    price: 7.99,
    image: "/loaded-french-fries-with-cheese-and-bacon.jpg",
    popular: true,
  },
  {
    id: 8,
    name: "Chicken Wings",
    category: "Fast Food",
    description: "8 pieces of spicy buffalo wings with blue cheese dip",
    price: 11.99,
    image: "/spicy-buffalo-chicken-wings.jpg",
    popular: false,
  },
  {
    id: 9,
    name: "Coca Cola",
    category: "Drinks",
    description: "Refreshing cold Coca Cola (500ml)",
    price: 2.99,
    image: "/cold-coca-cola-drink-with-ice.jpg",
    popular: false,
  },
  {
    id: 10,
    name: "Fresh Lemonade",
    category: "Drinks",
    description: "Homemade lemonade with fresh lemons",
    price: 3.99,
    image: "/fresh-lemonade-with-lemon-slices.jpg",
    popular: true,
  },
  {
    id: 11,
    name: "Iced Tea",
    category: "Drinks",
    description: "Refreshing iced tea with a hint of peach",
    price: 3.49,
    image: "/iced-tea-with-peach.jpg",
    popular: false,
  },
  {
    id: 12,
    name: "Milkshake",
    category: "Drinks",
    description: "Creamy vanilla milkshake topped with whipped cream",
    price: 5.99,
    image: "/vanilla-milkshake-with-whipped-cream.jpg",
    popular: false,
  },
]

const categories = ["All", "Pizza", "Fast Food", "Drinks"]

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredItems =
    selectedCategory === "All" ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

  return (
    <section id="menu" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">Our Menu</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Explore Our <span className="text-primary">Delicious</span> Menu
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From classic pizzas to mouth-watering burgers, we've got something for everyone
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="lg"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-primary hover:bg-primary/90" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {item.popular && (
                  <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground">
                    <Flame className="w-3 h-3 mr-1" />
                    Popular
                  </Badge>
                )}
              </div>
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-xl font-bold text-primary">${item.price}</span>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
                <Button className="w-full bg-primary hover:bg-primary/90 group/btn">
                  <Plus className="w-4 h-4 mr-2 group-hover/btn:rotate-90 transition-transform" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
