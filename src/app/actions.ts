"use server";

import {
  personalizedFarmingTips,
  type PersonalizedFarmingTipsInput,
  type PersonalizedFarmingTipsOutput,
} from "@/ai/flows/personalized-farming-tips";

export async function getPersonalizedFarmingTips(
  input: PersonalizedFarmingTipsInput
): Promise<PersonalizedFarmingTipsOutput> {
  try {
    const result = await personalizedFarmingTips(input);
    return result;
  } catch (error) {
    console.error("Error getting farming tips:", error);
    return { tips: "An error occurred while fetching tips. Please try again." };
  }
}
