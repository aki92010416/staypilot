"use client";

import { Check, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  parseBulkAirbnbUrls,
  type AirbnbUrlParseResult,
  type AirbnbUrlStatus,
} from "@/shared/lib/airbnb-url";
import { cn } from "@/shared/lib/utils";

const STATUS_LABELS: Record<AirbnbUrlStatus, string> = {
  importable: "可匯入",
  duplicate: "網址重複",
  invalid_url: "網址格式錯誤",
  not_airbnb: "不是 Airbnb 網址",
  missing_room_id: "無法辨識房源 ID",
};

const PLACEHOLDER = "https://www.airbnb.com/rooms/123456\nhttps://www.airbnb.com/rooms/654321";

interface PropertyImportFormProps {
  tripId: string;
}

export function PropertyImportForm({ tripId }: PropertyImportFormProps) {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<AirbnbUrlParseResult[] | null>(null);

  const handleAnalyze = () => {
    setResults(parseBulkAirbnbUrls(input));
  };

  const importableCount = results?.filter((result) => result.status === "importable").length ?? 0;
  const failedCount = results === null ? 0 : results.length - importableCount;

  return (
    <div className="flex flex-col gap-6">
      <Textarea
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder={PLACEHOLDER}
        rows={8}
        aria-label="Airbnb 房源連結"
        className="font-mono text-sm"
      />

      <div className="flex flex-wrap gap-2">
        <Button onClick={handleAnalyze} disabled={input.trim() === ""}>
          開始分析
        </Button>
        <Link href={`/trips/${tripId}`} className={cn(buttonVariants({ variant: "outline" }))}>
          返回旅程
        </Link>
      </div>

      {results !== null && (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">分析結果</h2>
          <p className="text-muted-foreground">
            成功：{importableCount}　失敗：{failedCount}
          </p>

          {results.length === 0 ? (
            <p className="text-muted-foreground">沒有可分析的連結。</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {results.map((result, index) => (
                <li
                  key={`${result.originalUrl}-${index}`}
                  className="flex items-start gap-2 rounded-lg border p-3 text-sm"
                >
                  {result.status === "importable" ? (
                    <Check className="mt-0.5 size-4 shrink-0 text-green-600" aria-hidden="true" />
                  ) : (
                    <X
                      className="text-muted-foreground mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-medium">
                      {result.roomId !== null
                        ? `房源 ID：${result.roomId}`
                        : STATUS_LABELS[result.status]}
                    </span>
                    <span className="text-muted-foreground break-all">{result.originalUrl}</span>
                    {result.roomId !== null && (
                      <span
                        className={
                          result.status === "importable"
                            ? "text-green-600"
                            : "text-muted-foreground"
                        }
                      >
                        {STATUS_LABELS[result.status]}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
