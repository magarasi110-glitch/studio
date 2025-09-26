import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ShoppingCart } from "lucide-react";

const produceData = [
  { id: "produce-tomato", name: "தக்காளி", price: 25, unit: "கிலோ" },
  { id: "produce-onion", name: "வெங்காயம்", price: 30, unit: "கிலோ" },
  { id: "produce-rice", name: "நெல்", price: 2200, unit: "குவிண்டால்" },
  { id: "produce-mango", name: "மாம்பழம்", price: 80, unit: "கிலோ" },
  { id: "produce-banana", name: "வாழைப்பழம்", price: 40, unit: "டஜன்" },
  { id: "produce-chilli", name: "மிளகாய்", price: 90, unit: "கிலோ" },
];

export default function DirectSales() {
  const getImageUrl = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? { url: image.imageUrl, hint: image.imageHint } : { url: "https://placehold.co/300x200", hint: "placeholder" };
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>நேரடி விற்பனை</CardTitle>
        <CardDescription>விவசாயிகளிடமிருந்து நேரடியாக விளைபொருட்களை வாங்கவும்.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {produceData.map((item) => {
            const { url, hint } = getImageUrl(item.id);
            return (
              <Card key={item.id} className="overflow-hidden flex flex-col group">
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src={url}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={hint}
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    ₹{item.price} / {item.unit}
                  </p>
                  <Button size="sm" className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90">
                     <ShoppingCart className="mr-2 h-4 w-4"/> வாங்க
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      </CardContent>
    </Card>
  );
}
