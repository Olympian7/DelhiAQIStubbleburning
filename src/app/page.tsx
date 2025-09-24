import type { FC } from 'react';
import { Header } from '@/components/delhi-air/header';
import { AqiMetricCard } from '@/components/delhi-air/aqi-metric-card';
import { TrendAnalysis } from '@/components/delhi-air/trend-analysis';
import { SafetyTips } from '@/components/delhi-air/safety-tips';
import { aqiData } from '@/lib/data';
import { Gauge, Cloud, AlertTriangle } from 'lucide-react';
import { AirPathMap } from '@/components/delhi-air/air-path-map';
import { DataDashboard } from '@/components/delhi-air/data-dashboard';

const HomePage: FC = () => {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl">
        <Header />
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-foreground/90">
            Current Air Quality
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <AqiMetricCard
              icon={Gauge}
              title="Delhi AQI"
              value={aqiData.aqi}
              description={aqiData.level}
              status={aqiData.status}
            />
            <AqiMetricCard
              icon={Cloud}
              title="PM2.5"
              value={aqiData.pm25}
              description="Hazardous"
            />
            <AqiMetricCard
              icon={Cloud}
              title="PM10"
              value={aqiData.pm10}
              description="Very Poor"
            />
            <AqiMetricCard
              icon={AlertTriangle}
              title="Major Pollutants"
              value={aqiData.majorPollutants}
              description="from Stubble Burning"
            />
          </div>
        </section>
        <section className="mt-6">
          <DataDashboard />
        </section>
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <AirPathMap />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-2">
            <TrendAnalysis />
            <SafetyTips />
          </div>
        </section>
      </div>
    </main>
  );
};

export default HomePage;
