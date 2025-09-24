'use server';

import { analyzeStubbleBurningTrends } from '@/ai/flows/analyze-stubble-burning-trends';
import { generateAqiSafetyTips } from '@/ai/flows/generate-aqi-safety-tips';
import { aqiData, combinedDataString } from '@/lib/data';

export async function getTrendAnalysis(): Promise<string> {
  try {
    const result = await analyzeStubbleBurningTrends({
      stubbleBurningData: combinedDataString,
      aqiData: `Current Delhi AQI is ${aqiData.aqi} (${aqiData.level})`,
    });
    return result.trends;
  } catch (error) {
    console.error('Error in getTrendAnalysis:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return `Failed to analyze trends. Please check your API key and try again. Details: ${errorMessage}`;
  }
}

export async function getSafetyTips(): Promise<string> {
  try {
    const result = await generateAqiSafetyTips({
      aqiLevel: aqiData.level,
      majorPollutants: aqiData.majorPollutants,
    });
    return result.safetyTips;
  } catch (error) {
    console.error('Error in getSafetyTips:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return `Failed to generate safety tips. Please check your API key and try again. Details: ${errorMessage}`;
  }
}
