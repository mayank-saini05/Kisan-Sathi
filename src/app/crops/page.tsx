import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Sprout, Info, Droplets, Thermometer, ShieldAlert } from 'lucide-react';

const cropsData = [
  {
    id: 'wheat',
    name: 'Wheat (गेहूं)',
    scientificName: 'Triticum aestivum',
    type: 'Rabi',
    season: 'Oct - March',
    image: PlaceHolderImages.find(img => img.id === 'crop-wheat') || PlaceHolderImages[0],
    info: 'Wheat is the second most important cereal crop in India. It is a temperate crop.',
    growth: 'Requires a cool climate during growing and warm, sunny weather for ripening.',
    water: 'Needs 450-650 mm water. Requires 4-6 irrigations at critical stages.',
    pests: 'Rust, Loose Smut, Aphids.'
  },
  {
    id: 'rice',
    name: 'Rice (चावल)',
    scientificName: 'Oryza sativa',
    type: 'Kharif',
    season: 'June - Oct',
    image: PlaceHolderImages.find(img => img.id === 'crop-rice') || PlaceHolderImages[0],
    info: 'Rice is the staple food of most people in India. India is the second largest producer.',
    growth: 'Requires high temperature (above 25°C) and high humidity.',
    water: 'Requires heavy rainfall (100+ cm). Mostly grown in flooded fields.',
    pests: 'Stem Borer, Leaf Folder, Blast.'
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane (गन्ना)',
    scientificName: 'Saccharum officinarum',
    type: 'Cash Crop',
    season: 'Year-round',
    image: PlaceHolderImages.find(img => img.id === 'crop-sugarcane') || PlaceHolderImages[0],
    info: 'India is one of the leading producers of sugarcane globally.',
    growth: 'Hot and humid climate with temp 21-27°C.',
    water: 'Needs 75-100 cm rainfall. Irrigation needed in low rain areas.',
    pests: 'Red Rot, Top Borer, Pyrilla.'
  },
  {
    id: 'mustard',
    name: 'Mustard (सरसों)',
    scientificName: 'Brassica juncea',
    type: 'Rabi',
    season: 'Oct - Feb',
    image: PlaceHolderImages.find(img => img.id === 'crop-mustard') || PlaceHolderImages[0],
    info: 'Important oilseed crop. Extensively grown in North India.',
    growth: 'Requires dry and cool weather. Frost sensitive.',
    water: 'Low water requirement. 2 irrigations usually sufficient.',
    pests: 'Aphids, Painted Bug, Alternaria Blight.'
  },
  {
    id: 'potato',
    name: 'Potato (आलू)',
    scientificName: 'Solanum tuberosum',
    type: 'Rabi',
    season: 'Oct - Feb',
    image: PlaceHolderImages.find(img => img.id === 'crop-potato') || PlaceHolderImages[0],
    info: 'Most popular vegetable crop. Rich in carbohydrates.',
    growth: 'Cool night temperature is essential for tuber formation.',
    water: 'Medium water requirement. Periodic irrigation needed.',
    pests: 'Late Blight, Early Blight, Leaf Roll.'
  }
];

export default function CropsPage() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      <div className="max-w-3xl space-y-4">
        <h1 className="text-4xl font-bold text-primary font-headline flex items-center gap-3">
          <Sprout className="w-10 h-10" />
          Crop Knowledge Hub
        </h1>
        <p className="text-muted-foreground text-lg">
          Master the art of cultivation with expert guides for the most common regional crops. Learn about soil, weather, water, and pest management.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cropsData.map((crop) => (
          <Card key={crop.id} className="overflow-hidden group hover:shadow-2xl transition-all border-none shadow-lg">
            <div className="h-56 relative">
              {crop.image && (
                <Image 
                  src={crop.image.imageUrl} 
                  alt={crop.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  data-ai-hint={crop.image.imageHint}
                />
              )}
              <div className="absolute top-4 left-4">
                <Badge className="bg-accent text-white border-none">{crop.type}</Badge>
              </div>
            </div>
            <CardHeader>
              <CardTitle className="text-2xl text-primary font-headline">{crop.name}</CardTitle>
              <CardDescription className="italic">{crop.scientificName}</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="info" className="w-full">
                <TabsList className="grid w-full grid-cols-4 bg-muted mb-4">
                  <TabsTrigger value="info"><Info className="w-4 h-4" /></TabsTrigger>
                  <TabsTrigger value="growth"><Thermometer className="w-4 h-4" /></TabsTrigger>
                  <TabsTrigger value="water"><Droplets className="w-4 h-4" /></TabsTrigger>
                  <TabsTrigger value="pests"><ShieldAlert className="w-4 h-4" /></TabsTrigger>
                </TabsList>
                <TabsContent value="info" className="text-sm text-muted-foreground animate-in fade-in slide-in-from-top-1">
                  <p className="min-h-[60px]">{crop.info}</p>
                  <div className="mt-2 font-bold text-primary">Season: {crop.season}</div>
                </TabsContent>
                <TabsContent value="growth" className="text-sm text-muted-foreground animate-in fade-in slide-in-from-top-1">
                  <p className="min-h-[60px]">{crop.growth}</p>
                </TabsContent>
                <TabsContent value="water" className="text-sm text-muted-foreground animate-in fade-in slide-in-from-top-1">
                  <p className="min-h-[60px]">{crop.water}</p>
                </TabsContent>
                <TabsContent value="pests" className="text-sm text-muted-foreground animate-in fade-in slide-in-from-top-1">
                  <p className="min-h-[60px]">{crop.pests}</p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
