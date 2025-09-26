"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Wand2 } from "lucide-react";
import { getPersonalizedFarmingTips } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { useLocale } from "@/lib/i18n.tsx";

const districts = [
  "Tirunelveli", "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", 
  "Salem", "Erode", "Vellore", "Thanjavur", "Dindigul"
];

const crops = ["Paddy", "Onion", "Tomato", "Banana", "Chilli", "Mango"];

const formSchema = z.object({
  location: z.string().min(2, "Location is required"),
  weatherCondition: z.string().min(2, "Weather condition is required"),
  cropsGrowing: z.string().min(2, "Crops are required"),
});

type FormValues = z.infer<typeof formSchema>;

export default function FarmingTips() {
  const [loading, setLoading] = useState(false);
  const [tips, setTips] = useState("");
  const { toast } = useToast();
  const { t } = useLocale();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: "Tirunelveli",
      weatherCondition: "Sunny",
      cropsGrowing: "Paddy",
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setTips("");
    try {
      // For the AI prompt, we translate the inputs to Tamil
      // This helps the AI which is tuned for Tamil.
      const inputForAI = {
        location: t(`districts.${values.location.toLowerCase()}` as any, 'ta') || values.location,
        weatherCondition: t(`weather.${values.weatherCondition.toLowerCase()}` as any, 'ta') || values.weatherCondition,
        cropsGrowing: t(`produce.${values.cropsGrowing.toLowerCase()}` as any, 'ta') || values.cropsGrowing,
      };
      
      const result = await getPersonalizedFarmingTips(inputForAI);
      if (result.tips) {
        setTips(result.tips);
      } else {
        toast({
          variant: "destructive",
          title: t("toast.errorTitle"),
          description: t("toast.farmingTipsError"),
        });
      }
    } catch (error) {
       toast({
          variant: "destructive",
          title: t("toast.errorTitle"),
          description: t("toast.unexpectedError"),
        });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>{t("farmingTips.title")}</CardTitle>
        <CardDescription>{t("farmingTips.description")}</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 flex flex-col">
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("farmingTips.locationLabel")}</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t("farmingTips.locationPlaceholder")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {districts.map(district => (
                            <SelectItem key={district} value={district}>
                                {t(`districts.${district.toLowerCase()}`)}
                            </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="weatherCondition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("farmingTips.weatherLabel")}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t("farmingTips.weatherPlaceholder")} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Sunny">{t("weather.sunny")}</SelectItem>
                        <SelectItem value="Cloudy">{t("weather.cloudy")}</SelectItem>
                        <SelectItem value="Rainy">{t("weather.rainy")}</SelectItem>
                        <SelectItem value="Windy">{t("weather.windy")}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="cropsGrowing"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("farmingTips.cropsLabel")}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder={t("farmingTips.cropsPlaceholder")} />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {crops.map(crop => (
                                <SelectItem key={crop} value={crop}>
                                    {t(`produce.${crop.toLowerCase()}`)}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            {tips && (
              <div className="mt-4 p-4 bg-primary/10 border-l-4 border-primary rounded-r-lg">
                <p className="text-sm whitespace-pre-wrap">{tips}</p>
              </div>
            )}
          </CardContent>
          <CardFooter className="mt-auto">
            <Button type="submit" disabled={loading} className="w-full sm:w-auto">
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              {t("farmingTips.getTipsButton")}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
