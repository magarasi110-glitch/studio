import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Sun, Cloud, CloudRain, Wind } from "lucide-react";

export default function WeatherCard() {
  const weatherData = {
    location: "சென்னை",
    condition: "Sunny",
    temp: 32,
    wind: 12,
    icon: <Sun className="h-16 w-16 text-accent" />,
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>உள்ளூர் வானிலை</CardTitle>
        <CardDescription>{weatherData.location}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        {weatherData.icon}
        <div>
          <p className="text-5xl font-bold">{weatherData.temp}°C</p>
          <p className="text-muted-foreground">{weatherData.condition}</p>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Wind className="h-5 w-5" />
          <span>{weatherData.wind} km/h</span>
        </div>
      </CardContent>
    </Card>
  );
}
