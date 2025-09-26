
'use server';

export type MarketDataItem = {
  crop: string;
  price: number;
  change: number;
  unit: string;
};

const marketData: MarketDataItem[] = [
  { crop: "Paddy", price: 2150, change: 2.5, unit: "quintal" },
  { crop: "Onion", price: 1800, change: -1.2, unit: "quintal" },
  { crop: "Tomato", price: 1200, change: 0, unit: "quintal" },
  { crop: "Banana", price: 30, change: 5.0, unit: "dozen" },
  { crop: "Chilli", price: 4500, change: -3.1, unit: "quintal" },
];

export async function getMarketData(): Promise<MarketDataItem[]> {
  // In a real application, this would fetch data from an API or database.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(marketData);
    }, 500); // Simulate network delay
  });
}
