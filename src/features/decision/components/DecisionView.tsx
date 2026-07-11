import { BackToTripLink } from "@/components/layout/BackToTripLink";
import type { DecisionReason } from "../types/decision.types";

const REASON_LABELS: Record<DecisionReason, string> = {
  highest_score: "票數最高",
  higher_rating: "評分較高",
  lower_price: "價格較低",
};

interface DecisionRankingRow {
  propertyId: string;
  propertyName: string;
  score: number;
}

interface DecisionViewProps {
  tripId: string;
  /** null = no completed ranking votes exist yet, so no recommendation can be made. */
  decision: {
    winnerName: string;
    decisionReason: DecisionReason;
    ranking: DecisionRankingRow[];
  } | null;
}

const headerCellClass = "text-muted-foreground border-b py-2 pr-4 text-left text-sm font-medium";
const cellClass = "border-b py-3 pr-4 text-sm";

export function DecisionView({ tripId, decision }: DecisionViewProps) {
  if (decision === null) {
    return (
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
        <BackToTripLink tripId={tripId} className="self-start" />
        <header>
          <h1 className="text-3xl font-bold tracking-tight">推薦結果</h1>
        </header>
        <p className="text-muted-foreground">尚無足夠投票資料，無法產生推薦結果</p>
      </article>
    );
  }

  const { winnerName, decisionReason, ranking } = decision;

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <BackToTripLink tripId={tripId} className="self-start" />
      <header className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold tracking-tight">推薦住宿</h1>
        <p className="text-3xl font-bold tracking-tight">{winnerName}</p>
      </header>

      <section>
        <h2 className="text-lg font-semibold">推薦原因</h2>
        <p className="text-muted-foreground mt-1">{REASON_LABELS[decisionReason]}</p>
      </section>

      <section>
        <h2 className="text-lg font-semibold">最終排名</h2>
        <table className="mt-3 w-full border-collapse">
          <caption className="sr-only">依票數排序的最終排名</caption>
          <thead>
            <tr>
              <th scope="col" className={headerCellClass}>
                排名
              </th>
              <th scope="col" className={headerCellClass}>
                房源
              </th>
              <th scope="col" className={headerCellClass}>
                票數
              </th>
            </tr>
          </thead>
          <tbody>
            {ranking.map((row, index) => (
              <tr key={row.propertyId}>
                <td className={cellClass}>{index + 1}</td>
                <td className={cellClass}>{row.propertyName}</td>
                <td className={cellClass}>{row.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </article>
  );
}
