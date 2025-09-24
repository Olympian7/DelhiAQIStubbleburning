import type { FC, ElementType } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface AqiMetricCardProps {
  icon: ElementType;
  title: string;
  value: string;
  description: string;
  status?: 'error' | 'warning' | 'success';
}

export const AqiMetricCard: FC<AqiMetricCardProps> = ({
  icon: Icon,
  title,
  value,
  description,
  status,
}) => {
  const statusClasses = {
    error: 'text-destructive',
    warning: 'text-yellow-400',
    success: 'text-green-400',
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className={cn('text-3xl font-bold', status && statusClasses[status])}>
          {value}
        </div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};
