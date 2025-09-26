import Header from "@/components/header";
import WeatherCard from "@/components/weather-card";
import FarmingTips from "@/components/farming-tips";
import MarketPrices from "@/components/market-prices";
import DirectSales from "@/components/direct-sales";
import { LocaleProvider } from "@/lib/i18n.tsx";

export default function Home() {
  return (
    <LocaleProvider>
      <div className="flex flex-col min-h-screen bg-secondary/50">
        <Header />
        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-1 xl:grid-cols-3 gap-8">
              <WeatherCard />
              <div className="md:col-span-2">
                <FarmingTips />
              </div>
            </div>

            <div className="lg:col-span-3">
              <MarketPrices />
            </div>

            <div className="lg:col-span-3">
              <DirectSales />
            </div>
          </div>
        </main>
      </div>
    </LocaleProvider>
  );
}
