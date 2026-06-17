import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  Sprout, 
  CloudSun, 
  TrendingUp, 
  BookOpen, 
  MessageSquare, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Leaf
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-farm') || PlaceHolderImages[0];

  const features = [
    { title: 'Crop Guide', icon: Sprout, desc: 'Detailed info for Wheat, Rice, etc.', color: 'bg-green-100 text-green-700', path: '/crops' },
    { title: 'Weather', icon: CloudSun, desc: 'Localized forecasts & alerts.', color: 'bg-blue-100 text-blue-700', path: '/weather' },
    { title: 'Mandi Rates', icon: TrendingUp, desc: 'Current market prices.', color: 'bg-amber-100 text-amber-700', path: '/mandi' },
    { title: 'AI Assistant', icon: MessageSquare, desc: 'Chat with our agri-expert.', color: 'bg-purple-100 text-purple-700', path: '/assistant' },
  ];

  const tips = [
    { title: 'Soil Health', content: 'Test your soil every 2 years to optimize fertilizer use.', icon: Leaf },
    { title: 'Water Management', content: 'Use drip irrigation for potatoes to increase yield.', icon: Zap },
    { title: 'Pest Control', content: 'Neem-based pesticides are best for mustard crops.', icon: ShieldCheck },
  ];

  return (
    <div className="flex flex-col gap-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        {heroImg && (
          <Image 
            src={heroImg.imageUrl} 
            alt={heroImg.description}
            fill
            priority
            className="object-cover brightness-[0.4]"
            data-ai-hint={heroImg.imageHint}
          />
        )}
        <div className="container relative z-10 px-4 text-center text-white space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight">Empowering Every Farmer,<br />Every Day.</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90">Your digital companion for smart farming. Access real-time data, expert advice, and government schemes in your language.</p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-12" asChild>
              <Link href="/assistant">Talk to AI Expert</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white text-white rounded-full px-8 h-12" asChild>
              <Link href="/crops">Explore Crops</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-3xl font-bold text-primary font-headline">Smart Tools for Your Farm</h2>
          <p className="text-muted-foreground">Everything you need to manage your agriculture journey.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <Link key={i} href={f.path}>
              <Card className="h-full hover:shadow-xl transition-all hover:-translate-y-1 group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                    <f.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors">{f.title}</CardTitle>
                  <CardDescription>{f.desc}</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-end">
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Farmer Tips Section */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-primary font-headline">Weekly Farming Tips</h2>
              <p className="text-muted-foreground">Expert advice to boost your productivity this season.</p>
            </div>
            <Button variant="link" className="text-primary font-bold">View all tips</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tips.map((tip, i) => (
              <Card key={i} className="bg-background border-none shadow-md overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <tip.icon className="w-16 h-16 text-primary" />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg text-primary">{tip.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{tip.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Government Schemes Highlight */}
      <section className="container mx-auto px-4">
        <div className="bg-primary rounded-3xl p-8 md:p-12 text-primary-foreground flex flex-col md:flex-row items-center gap-10">
          <div className="space-y-6 flex-1">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Don't Miss Out on Government Benefits</h2>
            <p className="text-primary-foreground/80 text-lg">Check your eligibility for PM Kisan, Kisan Credit Card (KCC), and PM Fasal Bima Yojna today.</p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8" asChild>
              <Link href="/schemes">View Schemes</Link>
            </Button>
          </div>
          <div className="w-full max-w-[300px] h-[300px] relative rounded-2xl overflow-hidden bg-white/10 flex items-center justify-center">
            <BookOpen className="w-32 h-32 opacity-20" />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
              <span className="text-5xl font-bold mb-2">12+</span>
              <span className="text-sm font-medium uppercase tracking-widest">Active Schemes</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
