"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sun, Cloud, CloudRain, Wind, Thermometer } from "lucide-react";
import { useLocale } from '@/lib/i18n.tsx';

const districts = [
  "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Tirunelveli", 
  "Salem", "Erode", "Vellore", "Thanjavur", "Dindigul"
];

const getWeatherData = (district: string) => {
  // Mock weather data generator
  const seed = district.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const conditions = ["Sunny", "Cloudy", "Rainy", "Windy"];
  const condition = conditions[seed % 4];
  
  let icon;
  switch (condition) {
    case "Cloudy": icon = <Cloud className="h-16 w-16 text-accent" />; break;
    case "Rainy": icon = <CloudRain className="h-16 w-16 text-accent" />; break;
    case "Windy": icon = <Wind className="h-16 w-16 text-accent" />; break;
    default: icon = <Sun className="h-16 w-16 text-yellow-500" />; break;
  }
  
  return {
    location: district,
    condition: condition,
    temp: 28 + (seed % 9), // Temp between 28-36
    wind: 5 + (seed % 15), // Wind between 5-19 km/h
    icon: icon,
  };
};

export default function WeatherCard() {
  const { t } = useLocale();
  const [selectedDistrict, setSelectedDistrict] = useState(districts[0]);
  const weatherData = getWeatherData(selectedDistrict);

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>{t("weatherCard.title")}</CardTitle>
        <CardDescription>
          <Select onValueChange={setSelectedDistrict} defaultValue={selectedDistrict}>
            <SelectTrigger className="w-full mt-2">
              <SelectValue placeholder={t("weatherCard.selectDistrict")} />
            </SelectTrigger>
            <SelectContent>
              {districts.map(district => (
                <SelectItem key={district} value={district}>
                  {t(`districts.${district.toLowerCase()}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        {weatherData.icon}
        <div>
          <p className="text-5xl font-bold">{weatherData.temp}°C</p>
          <p className="text-muted-foreground">{t(`weather.${weatherData.condition.toLowerCase()}`)}</p>
        </div>
        <div className="flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
                <Wind className="h-5 w-5" />
                <span>{weatherData.wind} km/h</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
