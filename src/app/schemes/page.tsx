
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, CheckCircle2, ArrowUpRight, HelpCircle } from "lucide-react"

const schemes = [
  {
    title: 'PM Kisan Samman Nidhi',
    benefit: '₹6,000 per year',
    desc: 'Direct income support for landholding farmer families across the country.',
    tags: ['Income Support', 'Central Gov'],
    status: 'Active'
  },
  {
    title: 'Kisan Credit Card (KCC)',
    benefit: 'Low-interest Loans',
    desc: 'Credit support for purchase of agriculture inputs like seeds, fertilizers, pesticides etc.',
    tags: ['Finance', 'Banking'],
    status: 'Active'
  },
  {
    title: 'PM Fasal Bima Yojana',
    benefit: 'Crop Insurance',
    desc: 'Protect your crops against natural calamities, pests and diseases.',
    tags: ['Insurance', 'Safety Net'],
    status: 'Active'
  },
  {
    title: 'Soil Health Card Scheme',
    benefit: 'Soil Testing Service',
    desc: 'Get a report on soil fertility and recommended nutrient doses for your farm.',
    tags: ['Quality', 'Optimization'],
    status: 'Active'
  },
  {
    title: 'PM-KUSUM',
    benefit: 'Solar Pumps Subsidy',
    desc: 'Support for installation of solar pumps and grid-connected solar power plants.',
    tags: ['Infrastructure', 'Renewable'],
    status: 'Limited Slots'
  }
];

export default function SchemesPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="max-w-3xl space-y-4">
        <h1 className="text-4xl font-bold text-primary font-headline flex items-center gap-3">
          <BookOpen className="w-10 h-10" />
          Agri-Scheme Directory
        </h1>
        <p className="text-muted-foreground text-lg">
          Quick access to central and state government benefits. Check eligibility and apply online.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {schemes.map((s, i) => (
          <Card key={i} className="flex flex-col md:flex-row overflow-hidden border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group">
            <div className="md:w-1/3 bg-muted p-8 flex items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 left-0 p-4">
                <Badge className={s.status === 'Active' ? 'bg-green-600' : 'bg-amber-600'}>{s.status}</Badge>
              </div>
              <BookOpen className="w-20 h-20 text-primary opacity-20 group-hover:scale-110 transition-transform" />
            </div>
            <div className="md:w-2/3 flex flex-col">
              <CardHeader>
                <div className="flex flex-wrap gap-2 mb-2">
                  {s.tags.map((t, idx) => (
                    <span key={idx} className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground bg-muted-foreground/10 px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
                <CardTitle className="text-xl text-primary font-headline">{s.title}</CardTitle>
                <CardDescription className="font-bold text-accent">{s.benefit}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground line-clamp-3">{s.desc}</p>
              </CardContent>
              <CardFooter className="border-t pt-4">
                <Button variant="link" className="text-primary font-bold p-0 flex items-center gap-2 group/btn">
                  Check Eligibility <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                </Button>
              </CardFooter>
            </div>
          </Card>
        ))}
      </div>

      {/* Help Section */}
      <Card className="bg-primary/5 border-dashed border-2 border-primary/20">
        <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <div className="space-y-2 flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-primary">Need help with documentation?</h3>
            <p className="text-muted-foreground">Visit your local CSC (Common Service Center) or talk to our AI Assistant for a checklist of required documents for any scheme.</p>
          </div>
          <Button className="bg-primary text-white hover:bg-primary/90 rounded-full px-8">Contact Helpline</Button>
        </CardContent>
      </Card>
    </div>
  )
}
