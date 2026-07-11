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
      <caption className="sr-only">依波達計數法票數排名的投票結果</caption>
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
