
"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowUpRight, ArrowDownRight, Minus, Banana, Leaf, Utensils } from "lucide-react";
import { useLocale } from "@/lib/i18n.tsx";
import { getMarketData, type MarketDataItem } from "@/services/market-data";
import { Skeleton } from "@/components/ui/skeleton";

const getIconForCrop = (crop: string) => {
    switch (crop.toLowerCase()) {
        case "paddy":
            return <Utensils className="h-5 w-5 text-muted-foreground" />;
        case "banana":
            return <Banana className="h-5 w-5 text-muted-foreground" />;
        default:
            return <Leaf className="h-5 w-5 text-muted-foreground" />;
    }
}

export default function MarketPrices() {
  const { t } = useLocale();
  const [marketData, setMarketData] = useState<MarketDataItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const data = await getMarketData();
      setMarketData(data);
      setLoading(false);
    }
    fetchData();
  }, []);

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
            {loading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-5 w-16" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-5 w-20" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-5 w-12" /></TableCell>
                </TableRow>
              ))
            ) : (
              marketData.map((item) => (
                <TableRow key={item.crop}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      {getIconForCrop(item.crop)}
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
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
