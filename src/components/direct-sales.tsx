"use client";

import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ShoppingCart } from "lucide-react";
import { useLocale } from "@/lib/i18n.tsx";
import { useToast } from "@/hooks/use-toast";

const produceData = [
  { id: "produce-tomato", name: "Tomato", price: 25, unit: "kg" },
  { id: "produce-onion", name: "Onion", price: 30, unit: "kg" },
  { id: "produce-rice", name: "Paddy", price: 2200, unit: "quintal" },
  { id: "produce-mango", name: "Mango", price: 80, unit: "kg" },
  { id: "produce-banana", name: "Banana", price: 40, unit: "dozen" },
  { id: "produce-chilli", name: "Chilli", price: 90, unit: "kg" },
];

export default function DirectSales() {
  const { t } = useLocale();
  const { toast } = useToast();

  const getImageUrl = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? { url: image.imageUrl, hint: image.imageHint } : { url: "https://placehold.co/300x200", hint: "placeholder" };
  };

  const handleBuyClick = (itemName: string) => {
    toast({
      title: "Redirecting to GPay",
      description: `Preparing to purchase ${t(`produce.${itemName.toLowerCase()}`)}. This is a demo.`,
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("directSales.title")}</CardTitle>
        <CardDescription>{t("directSales.description")}</CardDescription>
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
                    alt={t(`produce.${item.name.toLowerCase()}`)}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={hint}
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-semibold">{t(`produce.${item.name.toLowerCase()}`)}</h3>
                  <p className="text-sm text-muted-foreground">
                    ₹{item.price} / {t(`units.${item.unit.toLowerCase()}`)}
                  </p>
                  <Button size="sm" className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => handleBuyClick(item.name)}>
                     <ShoppingCart className="mr-2 h-4 w-4"/> {t("directSales.buyButton")}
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
