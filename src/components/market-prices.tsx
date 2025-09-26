"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowUpRight, ArrowDownRight, Minus, Banana, Leaf, Utensils } from "lucide-react";
import { useLocale } from "@/lib/i18n.tsx";

const marketData = [
  { crop: "Paddy", icon: <Utensils className="h-5 w-5 text-muted-foreground" />, price: 2150, change: 2.5, unit: "quintal" },
  { crop: "Onion", icon: <Leaf className="h-5 w-5 text-muted-foreground" />, price: 1800, change: -1.2, unit: "quintal" },
  { crop: "Tomato", icon: <Leaf className="h-5 w-5 text-muted-foreground" />, price: 1200, change: 0, unit: "quintal" },
  { crop: "Banana", icon: <Banana className="h-5 w-5 text-muted-foreground" />, price: 30, change: 5.0, unit: "dozen" },
  { crop: "Chilli", icon: <Leaf className="h-5 w-5 text-muted-foreground" />, price: 4500, change: -3.1, unit: "quintal" },
];

export default function MarketPrices() {
  const { t } = useLocale();

  const getChangeIndicator = (change: number) => {
    if (change > 0) {
      return <ArrowUpRight className="h-4 w-4 text-green-600" />;
    }
    if (change < 0) {
      return <ArrowDownRight className="h-4 w-4 text-red-600" />;
    }
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("marketPrices.title")}</CardTitle>
        <CardDescription>{t("marketPrices.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("marketPrices.crop")}</TableHead>
              <TableHead className="text-right">{t("marketPrices.price")}</TableHead>
              <TableHead className="text-right">{t("marketPrices.unit")}</TableHead>
              <TableHead className="text-right">{t("marketPrices.change")}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {marketData.map((item) => (
              <TableRow key={item.crop}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span>{t(`produce.${item.crop.toLowerCase()}`)}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">{item.price.toLocaleString('en-IN')}</TableCell>
                <TableCell className="text-right">{t(`units.${item.unit.toLowerCase()}`)}</TableCell>
                <TableCell className="text-right">
                  <div className={`flex items-center justify-end gap-1 ${item.change > 0 ? 'text-green-600' : item.change < 0 ? 'text-red-600' : 'text-gray-500'}`}>
                    {getChangeIndicator(item.change)}
                    <span>{Math.abs(item.change)}%</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
