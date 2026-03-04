import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Mail,
  MapPin,
  ShoppingBag,
  TrendingUp,
  Globe,
  Paintbrush,
  Shield,
  Heart,
  Star,
  Truck,
} from "lucide-react"

export default function Home() {
  const platforms = [
    { name: "Amazon", color: "bg-[#ff9900]" },
    { name: "eBay", color: "bg-[#e53238]" },
    { name: "Etsy", color: "bg-[#f1641e]" },
    { name: "Shopify", color: "bg-[#96bf48]" },
    { name: "Walmart", color: "bg-[#0071dc]" },
    { name: "TikTok Shop", color: "bg-[#25f4ee]" },
  ]

  const allPlatforms = [...platforms, ...platforms, ...platforms, ...platforms]

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-background/92 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex h-[4.25rem] items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.jpeg"
                alt="Hihihaha LLC"
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-br from-foreground from-60% to-primary bg-clip-text text-transparent">
                Hihihaha LLC
              </span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#expertise" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Our Expertise</a>
              <a href="#why-us" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Why Us</a>
              <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About</a>
              <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Contact</a>
            </nav>
            <Button asChild variant="default" size="default" className="bg-primary hover:bg-accent text-primary-foreground shadow-md shadow-primary/30">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-28 lg:py-36 relative overflow-hidden">
        <div className="absolute -top-32 -right-52 w-[600px] h-[600px] rounded-full bg-primary/[0.06] blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-[52rem] mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 bg-primary/[0.08] border border-primary/15 rounded-full px-4 py-1.5 text-sm font-medium text-accent mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Selling on 6+ platforms
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-[4.5rem] font-black tracking-[-0.04em] leading-[1.08] text-balance mb-6">
              Ecommerce{" "}
              <span className="text-primary relative inline-block">
                done differently.
                <span className="absolute bottom-0.5 -left-1 -right-1 h-2 bg-primary/15 rounded-sm -z-10" />
              </span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-balance mb-8 max-w-[38rem] mx-auto">
              Hihihaha LLC is a U.S.-registered company focused on managing and growing multiple online stores
              across Amazon, eBay, Etsy, Shopify, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-accent text-primary-foreground text-base shadow-md shadow-primary/30">
                <a href="#about">Learn More</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base bg-transparent">
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
            <p className="mt-12 text-2xl font-hand text-primary -rotate-2">
              Yes, the name is funny. The results aren't a joke.
            </p>
          </div>
        </div>
      </section>

      {/* Platform Marquee */}
      <section className="py-8 border-y border-border bg-card overflow-hidden">
        <p className="text-center text-xs uppercase tracking-[0.15em] font-semibold text-muted-foreground mb-5">
          Platforms where we sell
        </p>
        <div className="marquee-mask overflow-hidden">
          <div className="flex w-max animate-marquee">
            {allPlatforms.map((platform, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 px-5 py-2.5 mx-3 border border-border rounded-full text-sm font-semibold text-foreground whitespace-nowrap bg-background hover:border-primary transition-colors shrink-0"
              >
                <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${platform.color}`} />
                {platform.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: <ShoppingBag className="w-6 h-6 text-primary" />, big: "6+", label: "Sales Platforms" },
              { icon: <TrendingUp className="w-6 h-6 text-primary" />, big: "24/7", label: "Store Operations" },
              { icon: <Globe className="w-6 h-6 text-primary" />, big: "Global", label: "Customer Reach" },
              { icon: <Shield className="w-6 h-6 text-primary" />, big: "100%", label: "U.S. Registered" },
            ].map((stat, i) => (
              <div key={i} className="text-center py-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-black text-primary tracking-tight leading-none mb-1">
                  {stat.big}
                </div>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="py-20 md:py-28" id="expertise">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="mb-12">
            <p className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-primary mb-3">
              <span className="w-5 h-0.5 bg-primary rounded-full" />
              Our Expertise
            </p>
            <h2 className="text-3xl md:text-[2.8rem] font-extrabold tracking-tight leading-[1.15] mb-4">
              What drives our<br />online stores forward.
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              We combine deep marketplace knowledge with strong brand building to deliver real value to customers
              around the world.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: <ShoppingBag className="w-5.5 h-5.5 text-primary" />,
                title: "Multi-Platform Retail",
                desc: "We operate stores across Amazon, eBay, Etsy, Shopify, Walmart, and TikTok Shop — reaching customers wherever they shop.",
              },
              {
                icon: <Paintbrush className="w-5.5 h-5.5 text-primary" />,
                title: "Digital Branding",
                desc: "We build strong, trustworthy brand identities with professional listings, optimized content, and visuals that stand out.",
              },
              {
                icon: <TrendingUp className="w-5.5 h-5.5 text-primary" />,
                title: "Growth & Optimization",
                desc: "We use data-driven strategies to continuously improve performance, scale revenue, and identify new opportunities across all our stores.",
              },
              {
                icon: <Heart className="w-5.5 h-5.5 text-primary" />,
                title: "Customer Experience",
                desc: "Every buyer matters. We focus on fast responses, smooth transactions, and building the kind of trust that earns five-star reviews.",
              },
              {
                icon: <Truck className="w-5.5 h-5.5 text-primary" />,
                title: "Fulfillment & Logistics",
                desc: "From inventory management to shipping coordination and FBA, we make sure every order arrives on time, every time.",
              },
              {
                icon: <Globe className="w-5.5 h-5.5 text-primary" />,
                title: "Global Reach",
                desc: "Our stores serve customers worldwide. We manage cross-border operations to bring our products to new markets around the globe.",
              },
            ].map((service, i) => (
              <Card
                key={i}
                className="p-8 bg-card border-border hover:shadow-lg hover:-translate-y-1 transition-all relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-primary scale-x-0 origin-left group-hover:scale-x-100 transition-transform" />
                <div className="w-12 h-12 rounded-xl bg-primary/[0.08] flex items-center justify-center mb-5">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{service.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 md:py-28 bg-foreground text-primary-foreground relative overflow-hidden" id="why-us">
        <div className="absolute -top-28 -left-28 w-[400px] h-[400px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-primary/80 mb-3">
            <span className="w-5 h-0.5 bg-primary/80 rounded-full" />
            Why Hihihaha
          </p>
          <h2 className="text-3xl md:text-[2.8rem] font-extrabold tracking-tight leading-[1.15] mb-4 text-white">
            What sets us apart.
          </h2>
          <p className="text-lg text-white/40 max-w-xl leading-relaxed mb-12">
            We're not just another online store. Here's what makes us different.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: <Shield className="w-5 h-5 text-primary" />,
                title: "Trust & Transparency",
                desc: "As a U.S.-registered LLC, we operate with full accountability. Our customers know exactly who they're buying from.",
              },
              {
                icon: <Star className="w-5 h-5 text-primary" />,
                title: "Quality First",
                desc: "We carefully curate every product we sell and maintain high standards across all our stores, because our reputation is everything.",
              },
              {
                icon: <Globe className="w-5 h-5 text-primary" />,
                title: "Everywhere You Shop",
                desc: "From Amazon to Etsy to TikTok Shop — we meet customers on the platforms they already love and trust.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white/[0.05] border border-white/[0.08] rounded-xl p-8 hover:bg-white/[0.08] hover:border-primary/30 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 md:py-28 bg-secondary/40" id="about">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-[64rem] mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-primary mb-3">
                <span className="w-5 h-0.5 bg-primary rounded-full" />
                About Hihihaha LLC
              </p>
              <h2 className="text-3xl md:text-[2.8rem] font-extrabold tracking-tight leading-[1.15] mb-6">
                Serious about selling.<br />Not so serious about ourselves.
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground">Hihihaha LLC</strong> is a U.S.-registered company focused on
                  managing and growing multiple online stores. We specialize in eCommerce operations, digital branding,
                  and online retail across platforms like Amazon, eBay, Etsy, Shopify, Walmart, and TikTok Shop.
                </p>
                <p>
                  Our goal is simple:{" "}
                  <strong className="text-foreground">build trustworthy online brands that offer real value
                  to customers around the world</strong>. We believe ecommerce should be profitable, scalable,
                  and — dare we say — fun.
                </p>
                <p>
                  From product sourcing to customer experience, we handle every aspect of our online retail
                  operations with care, expertise, and a commitment to quality.
                </p>
              </div>
            </div>
            <Card className="p-10 bg-card border-border text-center">
              <Image
                src="/logo.jpeg"
                alt="Hihihaha LLC"
                width={80}
                height={80}
                className="rounded-full object-cover mx-auto mb-4"
              />
              <h3 className="text-2xl font-extrabold tracking-tight mb-2">
                Built to scale.<br />Named to smile.
              </h3>
              <p className="text-muted-foreground text-sm">Registered in the United States. Selling globally.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-10 md:p-16 text-center text-primary-foreground relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-52 h-52 bg-white/[0.08] rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/[0.05] rounded-full" />
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-3 relative">
              Interested in what we do?<br />We'd love to connect.
            </h2>
            <p className="text-lg opacity-85 max-w-md mx-auto mb-8 relative">
              Whether it's a business inquiry, a partnership opportunity, or just curiosity — drop us a line.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-accent font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all relative text-base"
            >
              <a href="#contact">Reach Out</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 md:py-24 bg-secondary/40" id="contact">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.12em] font-bold text-primary mb-3">
              <span className="w-5 h-0.5 bg-primary rounded-full" />
              Get in Touch
            </p>
            <h2 className="text-3xl md:text-[2.8rem] font-extrabold tracking-tight leading-[1.15] mb-4">
              Let's talk.
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto">
              Have a question, a business inquiry, or want to learn more about what we do? We'd love to hear from you.
            </p>
          </div>
          <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-4">
            <Card className="flex items-center gap-5 p-6 bg-card border-border hover:border-primary hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/[0.08] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-sm mb-0.5">Email</h3>
                <a
                  href="mailto:contact@hihihahallc.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  contact@hihihahallc.com
                </a>
              </div>
            </Card>
            <Card className="flex items-center gap-5 p-6 bg-card border-border hover:border-primary hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-primary/[0.08] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-sm mb-0.5">Location</h3>
                <p className="text-sm text-muted-foreground">United States</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10 bg-card">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.jpeg"
                alt="Hihihaha LLC"
                width={28}
                height={28}
                className="rounded-full object-cover"
              />
              <span className="text-lg font-extrabold tracking-tight">Hihihaha LLC</span>
            </div>
            <p className="text-muted-foreground text-sm">Ecommerce done differently.</p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Hihihaha LLC. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}