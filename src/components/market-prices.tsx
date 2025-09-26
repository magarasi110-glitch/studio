import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowUpRight, ArrowDownRight, Minus, Banana, Leaf, Utensils } from "lucide-react";

const marketData = [
  { crop: "நெல்", icon: <Utensils className="h-5 w-5 text-muted-foreground" />, price: 2150, change: 2.5, unit: "குவிண்டால்" },
  { crop: "வெங்காயம்", icon: <Leaf className="h-5 w-5 text-muted-foreground" />, price: 1800, change: -1.2, unit: "குவிண்டால்" },
  { crop: "தக்காளி", icon: <Leaf className="h-5 w-5 text-muted-foreground" />, price: 1200, change: 0, unit: "குவிண்டால்" },
  { crop: "வாழைப்பழம்", icon: <Banana className="h-5 w-5 text-muted-foreground" />, price: 30, change: 5.0, unit: "டஜன்" },
  { crop: "மிளகாய்", icon: <Leaf className="h-5 w-5 text-muted-foreground" />, price: 4500, change: -3.1, unit: "குவிண்டால்" },
];

export default function MarketPrices() {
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
        <CardTitle>சந்தை விலைகள்</CardTitle>
        <CardDescription>இன்றைய நிலவரப்படி பயிர்களின் நேரடி சந்தை விலைகள்.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>பயிர்</TableHead>
              <TableHead className="text-right">விலை (₹)</TableHead>
              <TableHead className="text-right">அலகு</TableHead>
              <TableHead className="text-right">மாற்றம் (%)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {marketData.map((item) => (
              <TableRow key={item.crop}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span>{item.crop}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">{item.price.toLocaleString('en-IN')}</TableCell>
                <TableCell className="text-right">{item.unit}</TableCell>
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
