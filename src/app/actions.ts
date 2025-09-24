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
    return 'Failed to analyze trends. Please try again later.';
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
    return 'Failed to generate safety tips. Please try again later.';
  }
}
