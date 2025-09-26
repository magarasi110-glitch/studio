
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
  prompt: `You are an expert agricultural advisor specializing in farming practices in Tamil Nadu, India.
Your goal is to provide personalized, actionable farming tips to a Tamil-speaking farmer.

The tips MUST be in the Tamil language.
The response MUST be a valid JSON object that conforms to the following JSON schema.
{{jsonSchema}}

Here is the farmer's information:
- Location: {{location}}
- Current Weather: {{weatherCondition}}
- Crop(s) Being Grown: {{cropsGrowing}}

Based on this information, provide 2-3 concise and practical tips. The tips should be easy to understand and implement.

Example of a good response for a farmer in Tirunelveli with sunny weather growing paddy:
{
  "tips": "சூரிய ஒளி அதிகமாக இருப்பதால், நெல் பயிர்களுக்கு நீர் பற்றாக்குறை ஏற்படாமல் பார்த்துக் கொள்ளவும். வழக்கத்தை விட ஒரு மணி நேரம் கூடுதலாக நீர் பாய்ச்சுவது நல்லது. மேலும், இலை சுருட்டுப் புழு தாக்குதல் தென்பட்டால், வேப்ப எண்ணெய் கரைசல் தெளிக்கவும்."
}

Now, generate the tips for the provided farmer information.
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
