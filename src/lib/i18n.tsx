"use client";

import React, { createContext, useState, useContext, ReactNode } from 'react';
import { get } from 'lodash';

type Locale = 'en' | 'ta';

const translations = {
  en: {
    header: {
      title: "Farmer's Service",
      myAccount: "My Account",
      profile: "Profile",
      settings: "Settings",
      language: "Language",
      logout: "Log out",
    },
    weatherCard: {
      title: "Local Weather",
      selectDistrict: "Select a district",
    },
    farmingTips: {
      title: "Farming Tips",
      description: "Enter details to get personalized advice",
      locationLabel: "Location",
      locationPlaceholder: "Select a district",
      weatherLabel: "Weather",
      weatherPlaceholder: "Select weather",
      cropsLabel: "Crops",
      cropsPlaceholder: "Select a crop",
      getTipsButton: "Get Tips",
    },
    marketPrices: {
        title: "Market Prices",
        description: "Live market prices for crops as of today.",
        crop: "Crop",
        price: "Price (₹)",
        unit: "Unit",
        change: "Change (%)"
    },
    directSales: {
        title: "Direct Sales",
        description: "Buy produce directly from farmers.",
        buyButton: "Buy"
    },
    toast: {
        errorTitle: "Error",
        farmingTipsError: "Failed to get farming tips. Please try again.",
        unexpectedError: "An unexpected error occurred."
    },
    weather: {
      sunny: "Sunny",
      cloudy: "Cloudy",
      rainy: "Rainy",
      windy: "Windy",
    },
    produce: {
      paddy: "Paddy",
      onion: "Onion",
      tomato: "Tomato",
      banana: "Banana",
      chilli: "Chilli",
      mango: "Mango"
    },
    units: {
      kg: "kg",
      quintal: "quintal",
      dozen: "dozen"
    },
    districts: {
      chennai: "Chennai",
      coimbatore: "Coimbatore",
      madurai: "Madurai",
      tiruchirappalli: "Tiruchirappalli",
      tirunelveli: "Tirunelveli",
      salem: "Salem",
      erode: "Erode",
      vellore: "Vellore",
      thanjavur: "Thanjavur",
      dindigul: "Dindigul",
    }
  },
  ta: {
    header: {
      title: "உழவன் சேவை",
      myAccount: "என் கணக்கு",
      profile: "சுயவிவரம்",
      settings: "அமைப்புகள்",
      language: "மொழி",
      logout: "வெளியேறு",
    },
    weatherCard: {
      title: "உள்ளூர் வானிலை",
      selectDistrict: "மாவட்டத்தைத் தேர்ந்தெடுக்கவும்",
    },
    farmingTips: {
      title: "விவசாய குறிப்புகள்",
      description: "தனிப்பயனாக்கப்பட்ட ஆலோசனைகளைப் பெற விவரங்களை உள்ளிடவும்",
      locationLabel: "இடம்",
      locationPlaceholder: "ஒரு மாவட்டத்தைத் தேர்ந்தெடுக்கவும்",
      weatherLabel: "வானிலை",
      weatherPlaceholder: "வானிலையைத் தேர்ந்தெடுக்கவும்",
      cropsLabel: "பயிர்கள்",
      cropsPlaceholder: "ஒரு பயிரைத் தேர்ந்தெடுக்கவும்",
      getTipsButton: "குறிப்புகளைப் பெறு",
    },
    marketPrices: {
        title: "சந்தை விலைகள்",
        description: "இன்றைய நிலவரப்படி பயிர்களின் நேரடி சந்தை விலைகள்.",
        crop: "பயிர்",
        price: "விலை (₹)",
        unit: "அலகு",
        change: "மாற்றம் (%)"
    },
    directSales: {
        title: "நேரடி விற்பனை",
        description: "விவசாயிகளிடமிருந்து நேரடியாக விளைபொருட்களை வாங்கவும்.",
        buyButton: "வாங்க"
    },
    toast: {
        errorTitle: "பிழை",
        farmingTipsError: "விவசாயக் குறிப்புகளைப் பெறத் தவறிவிட்டது. மீண்டும் முயக்கவும்.",
        unexpectedError: "ஒரு எதிர்பாராத பிழை ஏற்பட்டது."
    },
    weather: {
      sunny: "வெயில்",
      cloudy: "மேகமூட்டமாக",
      rainy: "மழை",
      windy: "காற்றோட்டமாக",
    },
    produce: {
      paddy: "நெல்",
      onion: "வெங்காயம்",
      tomato: "தக்காளி",
      banana: "வாழைப்பழம்",
      chilli: "மிளகாய்",
      mango: "மாம்பழம்"
    },
    units: {
      kg: "கிலோ",
      quintal: "குவிண்டால்",
      dozen: "டஜன்"
    },
    districts: {
      chennai: "சென்னை",
      coimbatore: "கோயம்புத்தூர்",
      madurai: "மதுரை",
      tiruchirappalli: "திருச்சிராப்பள்ளி",
      tirunelveli: "திருநெல்வேலி",
      salem: "சேலம்",
      erode: "ஈரோடு",
      vellore: "வேலூர்",
      thanjavur: "தஞ்சாவூர்",
      dindigul: "திண்டுக்கல்",
    }
  },
};

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, forceLocale?: Locale) => string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>('ta');

  const t = (key: string, forceLocale?: Locale) => {
    const currentLocale = forceLocale || locale;
    return get(translations[currentLocale], key, key);
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = (): LocaleContextType => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};
