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

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: "திருநெல்வேலி",
      weatherCondition: "Sunny",
      cropsGrowing: "நெல்",
    },
  });

  async function onSubmit(values: FormValues) {
    setLoading(true);
    setTips("");
    try {
      const result = await getPersonalizedFarmingTips(values);
      if (result.tips) {
        setTips(result.tips);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to get farming tips. Please try again.",
        });
      }
    } catch (error) {
       toast({
          variant: "destructive",
          title: "Error",
          description: "An unexpected error occurred.",
        });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>விவசாய குறிப்புகள்</CardTitle>
        <CardDescription>தனிப்பயனாக்கப்பட்ட ஆலோசனைகளைப் பெற விவரங்களை உள்ளிடவும்</CardDescription>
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
                    <FormLabel>இடம்</FormLabel>
                    <FormControl>
                      <Input placeholder="எ.கா. மதுரை" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="weatherCondition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>வானிலை</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select weather" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Sunny">Sunny</SelectItem>
                        <SelectItem value="Cloudy">Cloudy</SelectItem>
                        <SelectItem value="Rainy">Rainy</SelectItem>
                        <SelectItem value="Windy">Windy</SelectItem>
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
                  <FormLabel>பயிர்கள்</FormLabel>
                  <FormControl>
                    <Input placeholder="எ.கா. நெல், கரும்பு" {...field} />
                  </FormControl>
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
              குறிப்புகளைப் பெறு
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
