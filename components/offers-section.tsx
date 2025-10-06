import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Percent, Gift, Clock } from "lucide-react"

const offers = [
  {
    id: 1,
    title: "50% OFF",
    subtitle: "First Order",
    description: "Get 50% off on your first order. Use code: FIRST50",
    code: "FIRST50",
    icon: Percent,
    color: "bg-primary",
  },
  {
    id: 2,
    title: "Buy 1 Get 1",
    subtitle: "Pizza Deal",
    description: "Buy any large pizza and get another one absolutely free!",
    code: "BOGO",
    icon: Gift,
    color: "bg-accent",
  },
  {
    id: 3,
    title: "Happy Hour",
    subtitle: "3PM - 6PM",
    description: "30% off on all items during happy hours every day",
    code: "HAPPY30",
    icon: Clock,
    color: "bg-secondary",
  },
]

export function OffersSection() {
  return (
    <section id="offers" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-secondary/10 text-secondary hover:bg-secondary/20">Special Deals</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            <span className="text-accent">Amazing</span> Offers Just For You
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Don't miss out on our exclusive deals and save big on your favorite meals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer) => {
            const Icon = offer.icon
            return (
              <Card
                key={offer.id}
                className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border-2"
              >
                <div className={`${offer.color} p-6 text-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                  <Icon className="w-12 h-12 mx-auto mb-3 text-white relative z-10" />
                  <h3 className="text-3xl font-bold text-white mb-1 relative z-10">{offer.title}</h3>
                  <p className="text-white/90 font-medium relative z-10">{offer.subtitle}</p>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4 leading-relaxed">{offer.description}</p>
                  <div className="bg-muted p-3 rounded-lg mb-4 text-center">
                    <p className="text-sm text-muted-foreground mb-1">Promo Code</p>
                    <p className="text-xl font-bold text-foreground font-mono">{offer.code}</p>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90">Claim Offer</Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
