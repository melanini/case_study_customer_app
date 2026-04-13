import type { ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export function SpecTable({
  headers,
  rows,
  className,
}: {
  headers: string[];
  rows: Array<Array<ReactNode>>;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border bg-card shadow-sm ring-1 ring-foreground/5",
        className,
      )}
    >
      <Table>
        <TableHeader>
          <TableRow className="border-b bg-primary hover:bg-primary">
            {headers.map((header) => (
              <TableHead
                key={header}
                className="px-4 py-3 text-xs font-semibold tracking-wide whitespace-normal text-primary-foreground uppercase"
              >
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow
              key={rowIndex}
              className={cn(
                "border-border/80",
                rowIndex % 2 === 1 ? "bg-muted/30" : "bg-card",
              )}
            >
              {row.map((cell, cellIndex) => (
                <TableCell
                  key={cellIndex}
                  className="max-w-[280px] px-4 py-3 align-top text-sm whitespace-normal text-foreground/90"
                >
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
