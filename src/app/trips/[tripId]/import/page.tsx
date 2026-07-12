import { notFound } from "next/navigation";
import { PropertyImportForm } from "@/features/property";
import { mockTrip } from "@/features/trip";

interface ImportPageProps {
  params: Promise<{ tripId: string }>;
}

export default async function ImportPage({ params }: ImportPageProps) {
  const { tripId } = await params;

  if (tripId !== mockTrip.id) {
    notFound();
  }

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight">貼上 Airbnb 房源</h1>
        <p className="text-muted-foreground">一次貼上多個 Airbnb 房源連結，每行一個。</p>
      </header>
      <PropertyImportForm tripId={tripId} />
    </article>
  );
}
