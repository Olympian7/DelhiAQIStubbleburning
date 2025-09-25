import type { FC } from 'react';
import { AppSidebar } from '@/components/breathe-easy/app-sidebar';
import { Header } from '@/components/breathe-easy/header';
import { AqiForecast } from '@/components/breathe-easy/aqi-forecast';
import { PollutionSources } from '@/components/breathe-easy/pollution-sources';
import { HistoricalAqiTrend } from '@/components/breathe-easy/historical-aqi-trend';

const HomePage: FC = () => {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <AppSidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <AqiForecast />
            <PollutionSources />
          </div>
          <div className="mt-6">
            <HistoricalAqiTrend />
          </div>
        </main>
      </div>
    </div>
  );
};

export default HomePage;
