import { House, Moon, Users } from "lucide-react";
import { pluralize } from "@/shared/lib/format";

interface TripSummaryProps {
  nights: number;
  travelers: number;
  propertyCount: number;
}

export function TripSummary({ nights, travelers, propertyCount }: TripSummaryProps) {
  const stats = [
    { icon: Moon, label: pluralize(nights, "night") },
    { icon: Users, label: pluralize(travelers, "traveler") },
    { icon: House, label: pluralize(propertyCount, "property", "properties") },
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
