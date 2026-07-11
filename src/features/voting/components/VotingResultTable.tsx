export interface VotingResultRow {
  propertyId: string;
  propertyName: string;
  score: number;
}

interface VotingResultTableProps {
  results: VotingResultRow[];
}

const headerCellClass = "text-muted-foreground border-b py-2 pr-4 text-left text-sm font-medium";
const cellClass = "border-b py-3 pr-4 text-sm";

export function VotingResultTable({ results }: VotingResultTableProps) {
  return (
    <table className="w-full border-collapse">
      <caption className="sr-only">Voting results ranked by Borda Count score</caption>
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
        {results.map((result, index) => (
          <tr key={result.propertyId}>
            <td className={cellClass}>{index + 1}</td>
            <td className={cellClass}>{result.propertyName}</td>
            <td className={cellClass}>{result.score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
