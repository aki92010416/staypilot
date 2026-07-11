import { notFound } from "next/navigation";
import { BackToTripLink } from "@/components/layout/BackToTripLink";
import { mockTrip } from "@/features/trip";

interface AddPropertyPageProps {
  params: Promise<{ tripId: string }>;
}

// Placeholder route — the add-property form arrives in a later task.
export default async function AddPropertyPage({ params }: AddPropertyPageProps) {
  const { tripId } = await params;

  if (tripId !== mockTrip.id) {
    notFound();
  }

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <BackToTripLink tripId={tripId} className="self-start" />
      <header>
        <h1 className="text-3xl font-bold tracking-tight">新增住宿</h1>
      </header>
      <p className="text-muted-foreground">此功能即將推出。</p>
    </article>
  );
}
