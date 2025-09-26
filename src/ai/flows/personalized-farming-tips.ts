'use server';

/**
 * @fileOverview Personalized farming tips in Tamil based on location, weather, and crops.
 *
 * - personalizedFarmingTips - A function that provides personalized farming tips.
 * - PersonalizedFarmingTipsInput - The input type for the personalizedFarmingTips function.
 * - PersonalizedFarmingTipsOutput - The return type for the personalizedFarmingTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFarmingTipsInputSchema = z.object({
  location: z.string().describe('The location of the farm.'),
  weatherCondition: z.string().describe('The current weather conditions.'),
  cropsGrowing: z.string().describe('The crops currently being grown.'),
});
export type PersonalizedFarmingTipsInput = z.infer<
  typeof PersonalizedFarmingTipsInputSchema
>;

const PersonalizedFarmingTipsOutputSchema = z.object({
  tips: z.string().describe('Personalized farming tips in Tamil.'),
});
export type PersonalizedFarmingTipsOutput = z.infer<
  typeof PersonalizedFarmingTipsOutputSchema
>;

export async function personalizedFarmingTips(
  input: PersonalizedFarmingTipsInput
): Promise<PersonalizedFarmingTipsOutput> {
  return personalizedFarmingTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFarmingTipsPrompt',
  input: {schema: PersonalizedFarmingTipsInputSchema},
  output: {schema: PersonalizedFarmingTipsOutputSchema},
  prompt: `You are an expert agricultural advisor specializing in Tamil Nadu farming practices.

  Provide personalized farming tips based on the following information. The tips must be in the Tamil language.

  Location: {{location}}
  Weather Conditions: {{weatherCondition}}
  Crops Growing: {{cropsGrowing}}

  Please provide concise and actionable tips to improve yield and efficiency. The tips should be easy to understand for a Tamil speaking farmer.

  Structure your response to match the following JSON schema:
  {{jsonSchema}}
`,
});

const personalizedFarmingTipsFlow = ai.defineFlow(
  {
    name: 'personalizedFarmingTipsFlow',
    inputSchema: PersonalizedFarmingTipsInputSchema,
    outputSchema: PersonalizedFarmingTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
