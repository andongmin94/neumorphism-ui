"use client";
import * as T from "@tanstack/react-table";
import { DataTable, DataTablePagination } from "@/components/ui/data-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

type RecordRow = { id: string; email: string };
const features = T.tableFeatures({
  columnFilteringFeature: T.columnFilteringFeature,
  columnVisibilityFeature: T.columnVisibilityFeature,
  rowPaginationFeature: T.rowPaginationFeature,
  rowSelectionFeature: T.rowSelectionFeature,
  rowSortingFeature: T.rowSortingFeature,
  filteredRowModel: T.createFilteredRowModel(),
  paginatedRowModel: T.createPaginatedRowModel(),
  sortedRowModel: T.createSortedRowModel(),
  filterFns: { includesString: T.filterFn_includesString },
  sortFns: { alphanumeric: T.sortFn_alphanumeric },
});
const columns: T.ColumnDef<typeof features, RecordRow>[] = [
  {
    id: "select",
    header: "Select",
    enableSorting: false,
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        onCheckedChange={(v) => row.toggleSelected(!!v)}
      />
    ),
  },
  {
    accessorKey: "email",
    filterFn: "includesString",
    sortFn: "alphanumeric",
    header: ({ column }) => (
      <button type="button" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Email
      </button>
    ),
  },
];
export default function Records({ data }: { data: RecordRow[] }) {
  const table = T.useTable({ features, data, columns, getRowId: (r) => r.id });
  return (
    <>
      <Input
        aria-label="Filter email records"
        onChange={(event) => {
          table.getColumn("email")?.setFilterValue(event.target.value);
          table.setPageIndex(0);
        }}
      />
      <DataTable caption="Payment records" table={table} />
      <DataTablePagination table={table} />
    </>
  );
}
