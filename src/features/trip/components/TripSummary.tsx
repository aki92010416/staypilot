import { House, Moon, Users } from "lucide-react";

interface TripSummaryProps {
  nights: number;
  travelers: number;
  propertyCount: number;
}

export function TripSummary({ nights, travelers, propertyCount }: TripSummaryProps) {
  const stats = [
    { icon: Moon, label: `${nights} 晚` },
    { icon: Users, label: `${travelers} 位旅伴` },
    { icon: House, label: `${propertyCount} 間房源` },
  ];

  return (
    <section>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {stats.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2">
            <Icon className="text-muted-foreground size-4" aria-hidden="true" />
            <span className="font-medium">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
