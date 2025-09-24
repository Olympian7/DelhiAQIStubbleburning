import type { FC } from 'react';
import { Wind } from 'lucide-react';

export const Header: FC = () => {
  return (
    <header className="flex items-center gap-3 text-primary">
      <Wind className="h-8 w-8" />
      <h1 className="text-3xl font-bold tracking-tight">Delhi Air Insights</h1>
    </header>
  );
};
