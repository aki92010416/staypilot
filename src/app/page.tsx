import Link from "next/link";
import { PropertyCard, mockPropertyRepository } from "@/features/property";

export default async function HomePage() {
  const properties = await mockPropertyRepository.getAll();
  const property = properties[0];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-4">
      <PropertyCard {...property} />
      <Link
        href="/trips/kyoto-new-year"
        className="text-sm underline underline-offset-4 hover:no-underline"
      >
        View trip dashboard
      </Link>
    </main>
  );
}
