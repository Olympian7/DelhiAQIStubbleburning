'use server';
/**
 * @fileOverview Generates safety tips based on current AQI levels, focusing on pollutants from stubble burning.
 *
 * - generateAqiSafetyTips - A function that generates AQI safety tips.
 * - GenerateAqiSafetyTipsInput - The input type for the generateAqiSafetyTips function.
 * - GenerateAqiSafetyTipsOutput - The return type for the generateAqiSafetyTips function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateAqiSafetyTipsInputSchema = z.object({
  aqiLevel: z
    .string()
    .describe('The current AQI level (e.g., Good, Moderate, Unhealthy).'),
  majorPollutants: z
    .string()
    .describe(
      'The major pollutants contributing to the AQI, specifically from stubble burning (e.g., PM2.5, PM10).'
    ),
});
export type GenerateAqiSafetyTipsInput = z.infer<
  typeof GenerateAqiSafetyTipsInputSchema
>;

const GenerateAqiSafetyTipsOutputSchema = z.object({
  safetyTips: z
    .string()
    .describe(
      'Safety tips tailored to the given AQI level and pollutants from stubble burning.'
    ),
});
export type GenerateAqiSafetyTipsOutput = z.infer<
  typeof GenerateAqiSafetyTipsOutputSchema
>;

export async function generateAqiSafetyTips(
  input: GenerateAqiSafetyTipsInput
): Promise<GenerateAqiSafetyTipsOutput> {
  return generateAqiSafetyTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAqiSafetyTipsPrompt',
  input: {schema: GenerateAqiSafetyTipsInputSchema},
  output: {schema: GenerateAqiSafetyTipsOutputSchema},
  prompt: `You are an expert in air quality and health safety.

  Based on the current AQI level and major pollutants caused by stubble burning, provide safety tips to the user.

  AQI Level: {{{aqiLevel}}}
  Major Pollutants: {{{majorPollutants}}}

  Safety Tips:`,
});

const generateAqiSafetyTipsFlow = ai.defineFlow(
  {
    name: 'generateAqiSafetyTipsFlow',
    inputSchema: GenerateAqiSafetyTipsInputSchema,
    outputSchema: GenerateAqiSafetyTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input, {
      model: googleAI.model('gemini-2.5-flash'),
      config: {
        responseMimeType: 'application/json',
      },
    });
    return output!;
  }
);
