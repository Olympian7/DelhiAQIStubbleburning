import type { FC } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export const AirPathMap: FC = () => {
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d448193.9515264311!2d77.216721!3d28.613939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1622556212123!5m2!1sen!2sin";

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Pollution Air Path</CardTitle>
        <CardDescription>
          Visualizing wind patterns carrying pollutants to Delhi.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Delhi Map"
          ></iframe>
        </div>
      </CardContent>
    </Card>
  );
};
