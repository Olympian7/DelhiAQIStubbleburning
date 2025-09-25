import type { FC } from 'react';
import { Thermometer, Gauge, WindIcon, BarChart } from 'lucide-react';
import { aqiData, stubbleBurningData } from '@/lib/data';
import { Header } from '@/components/delhi-air/header';
import { AqiMetricCard } from '@/components/delhi-air/aqi-metric-card';
import { DataDashboard } from '@/components/delhi-air/data-dashboard';
import { TrendAnalysis } from '@/components/delhi-air/trend-analysis';
import { SafetyTips } from '@/components/delhi-air/safety-tips';
import { AirPathMap } from '@/components/delhi-air/air-path-map';

const HomePage: FC = () => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <main className="flex-1 space-y-6 p-6 md:p-8">
        <Header />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <AqiMetricCard
            icon={Gauge}
            title="PM2.5"
            value={aqiData.pm25}
            description="Fine Particulate Matter"
            status={aqiData.status}
          />
          <AqiMetricCard
            icon={Thermometer}
            title="PM10"
            value={aqiData.pm10}
            description="Particulate Matter"
            status={aqiData.status}
          />
          <AqiMetricCard
            icon={WindIcon}
            title="Major Pollutants"
            value={aqiData.majorPollutants}
            description="Primary airborne particles"
          />
          <AqiMetricCard
            icon={BarChart}
            title="Stubble Burning Incidents"
            value={stubbleBurningData.totalIncidents.toString()}
            description={`As of ${stubbleBurningData.reportDate}`}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="col-span-1 space-y-6 lg:col-span-2">
            <DataDashboard />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <TrendAnalysis />
              <SafetyTips />
            </div>
          </div>
          <div className="col-span-1">
            <AirPathMap />
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
