import type { DecisionReason } from "../types/decision.types";

const REASON_LABELS: Record<DecisionReason, string> = {
  highest_score: "Highest vote score",
  higher_rating: "Higher rating",
  lower_price: "Lower total price",
};

interface DecisionRankingRow {
  propertyId: string;
  propertyName: string;
  score: number;
}

interface DecisionViewProps {
  winnerName: string;
  decisionReason: DecisionReason;
  ranking: DecisionRankingRow[];
}

const headerCellClass = "text-muted-foreground border-b py-2 pr-4 text-left text-sm font-medium";
const cellClass = "border-b py-3 pr-4 text-sm";

export function DecisionView({ winnerName, decisionReason, ranking }: DecisionViewProps) {
  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold tracking-tight">Recommended property</h1>
        <p className="text-3xl font-bold tracking-tight">{winnerName}</p>
      </header>

      <section>
        <h2 className="text-lg font-semibold">Reason</h2>
        <p className="text-muted-foreground mt-1">{REASON_LABELS[decisionReason]}</p>
      </section>

      <section>
        <h2 className="text-lg font-semibold">Final ranking</h2>
        <table className="mt-3 w-full border-collapse">
          <caption className="sr-only">Final ranking by vote score</caption>
          <thead>
            <tr>
              <th scope="col" className={headerCellClass}>
                Rank
              </th>
              <th scope="col" className={headerCellClass}>
                Property
              </th>
              <th scope="col" className={headerCellClass}>
                Score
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
