
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus, Info } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const mandiPrices = [
  { crop: 'Wheat (कनक)', variety: 'Sharbati', price: '₹2,650', unit: 'Quintal', change: '+₹50', trend: 'up' },
  { crop: 'Rice (चावल)', variety: 'Basmati', price: '₹4,800', unit: 'Quintal', change: '-₹120', trend: 'down' },
  { crop: 'Potato (आलू)', variety: 'Jyoti', price: '₹1,200', unit: 'Quintal', change: '₹0', trend: 'flat' },
  { crop: 'Mustard (सरसों)', variety: 'Black', price: '₹5,400', unit: 'Quintal', change: '+₹210', trend: 'up' },
  { crop: 'Sugarcane (गन्ना)', variety: 'Hybrid', price: '₹345', unit: 'Quintal (FRP)', change: '₹0', trend: 'flat' },
];

export default function MandiPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="max-w-3xl space-y-4">
        <h1 className="text-4xl font-bold text-primary font-headline flex items-center gap-3">
          <TrendingUp className="w-10 h-10" />
          Market Mandi Tracker
        </h1>
        <p className="text-muted-foreground text-lg">
          Live updates from local mandis. Track crop prices to sell your harvest at the right time.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mandiPrices.slice(0, 4).map((m, i) => (
          <Card key={i} className="border-none shadow-lg overflow-hidden relative">
            <div className={`absolute top-0 left-0 w-full h-1 ${m.trend === 'up' ? 'bg-green-500' : m.trend === 'down' ? 'bg-red-500' : 'bg-blue-500'}`} />
            <CardHeader className="pb-2">
              <CardDescription>{m.crop}</CardDescription>
              <CardTitle className="text-3xl font-bold text-primary">{m.price}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">per {m.unit}</span>
                <div className={`flex items-center gap-1 text-sm font-bold ${m.trend === 'up' ? 'text-green-600' : m.trend === 'down' ? 'text-red-600' : 'text-blue-600'}`}>
                  {m.trend === 'up' && <TrendingUp className="w-4 h-4" />}
                  {m.trend === 'down' && <TrendingDown className="w-4 h-4" />}
                  {m.trend === 'flat' && <Minus className="w-4 h-4" />}
                  {m.change}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-none shadow-xl overflow-hidden">
        <CardHeader className="bg-primary text-white p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <CardTitle className="text-2xl font-headline">Regional Price Board</CardTitle>
              <CardDescription className="text-white/70">Updated today: 10:30 AM</CardDescription>
            </div>
            <Badge variant="outline" className="border-white text-white bg-white/10 uppercase tracking-widest px-4 py-1">
              Haryana & Punjab Region
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b">
                <TableHead className="w-[200px] py-4 pl-6">Crop Name</TableHead>
                <TableHead>Variety</TableHead>
                <TableHead>Current Price</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead className="pr-6 text-right">Market Trend</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mandiPrices.map((m, i) => (
                <TableRow key={i} className="hover:bg-muted/50 transition-colors">
                  <TableCell className="font-bold py-5 pl-6">{m.crop}</TableCell>
                  <TableCell>{m.variety}</TableCell>
                  <TableCell className="text-primary font-bold">{m.price}</TableCell>
                  <TableCell>{m.unit}</TableCell>
                  <TableCell className="pr-6 text-right">
                    <div className={`inline-flex items-center gap-1 font-bold ${m.trend === 'up' ? 'text-green-600' : m.trend === 'down' ? 'text-red-600' : 'text-blue-600'}`}>
                       {m.change}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="bg-muted p-6 rounded-2xl flex items-start gap-4">
        <Info className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
        <div className="space-y-1">
          <h4 className="font-bold">Pro-tip for Farmers</h4>
          <p className="text-sm text-muted-foreground">Market prices usually drop in the first two weeks of heavy harvest. Consider storing your dry wheat if current rates are below ₹2,400 to sell during off-season peak.</p>
        </div>
      </div>
    </div>
  )
}
