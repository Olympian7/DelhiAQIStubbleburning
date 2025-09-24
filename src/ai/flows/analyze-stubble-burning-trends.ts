'use server';
/**
 * @fileOverview Trend analysis AI agent for extracting insights from stubble burning data.
 *
 * - analyzeStubbleBurningTrends - A function that analyzes stubble burning trends and their impact on Delhi's air quality.
 * - AnalyzeStubbleBurningTrendsInput - The input type for the analyzeStubbleBurningTrends function.
 * - AnalyzeStubbleBurningTrendsOutput - The return type for the analyzeStubbleBurningTrends function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const AnalyzeStubbleBurningTrendsInputSchema = z.object({
  stubbleBurningData: z
    .string()
    .describe('Data related to stubble burning incidents in Punjab and Haryana.'),
  aqiData: z.string().describe('Air Quality Index data for Delhi.'),
});
export type AnalyzeStubbleBurningTrendsInput = z.infer<
  typeof AnalyzeStubbleBurningTrendsInputSchema
>;

const AnalyzeStubbleBurningTrendsOutputSchema = z.object({
  trends: z
    .string()
    .describe(
      'Key trends and insights extracted from the stubble burning and AQI data, focusing on the impact on Delhi air quality.'
    ),
});
export type AnalyzeStubbleBurningTrendsOutput = z.infer<
  typeof AnalyzeStubbleBurningTrendsOutputSchema
>;

export async function analyzeStubbleBurningTrends(
  input: AnalyzeStubbleBurningTrendsInput
): Promise<AnalyzeStubbleBurningTrendsOutput> {
  return analyzeStubbleBurningTrendsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeStubbleBurningTrendsPrompt',
  input: {schema: AnalyzeStubbleBurningTrendsInputSchema},
  output: {schema: AnalyzeStubbleBurningTrendsOutputSchema},
  prompt: `You are an expert in analyzing environmental data, particularly focusing on the impact of stubble burning on air quality.

  Analyze the provided stubble burning data and AQI data to identify key trends and insights regarding the impact on Delhi's air quality. Provide a concise summary of the trends.

  Stubble Burning Data: {{{stubbleBurningData}}}
  AQI Data: {{{aqiData}}}`,
});

const analyzeStubbleBurningTrendsFlow = ai.defineFlow(
  {
    name: 'analyzeStubbleBurningTrendsFlow',
    inputSchema: AnalyzeStubbleBurningTrendsInputSchema,
    outputSchema: AnalyzeStubbleBurningTrendsOutputSchema,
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
