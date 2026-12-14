import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DataColumn = {
  key: string;
  header: string;
  align?: "left" | "right" | "num";
  className?: string;
};

export type DataRow = Record<string, ReactNode> & { id?: string };

export function DataTable({
  columns,
  rows,
  caption,
  className,
}: {
  columns: DataColumn[];
  rows: DataRow[];
  caption?: string;
  className?: string;
}) {
  return (
    <div className={cn("data-table-wrap", className)}>
      <table className="data-table">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  column.align === "right" || column.align === "num" ? "is-num" : undefined,
                  column.className,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id ?? String(index)}>
              {columns.map((column) => (
                <td
                  key={column.key}
                  data-label={column.header}
                  className={cn(
                    column.align === "right" || column.align === "num" ? "is-num" : undefined,
                    column.className,
                  )}
                >
                  {row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
