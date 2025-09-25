import type { FC } from 'react';
import { Button } from '@/components/ui/button';
import { Wind } from 'lucide-react';

export const Header: FC = () => {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-6">
      <div className="flex items-center gap-2">
        <Wind className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-semibold">BreatheEasy</h1>
      </div>
      <Button>Policymaker Login</Button>
    </header>
  );
};
