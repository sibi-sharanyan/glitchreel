import React, { useEffect } from "react";
import { useMainStore } from "@/store";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import clsx from "clsx";

import { Resizable } from "re-resizable";

import RequestInfoPanel from "./RequestInfoPanel";

const getHumanReadableSize = (size: number) => {
  if (size < 1024) {
    return `${size} B`;
  } else if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(2)} KB`;
  } else {
    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  }
};

export default function NetworkTab({
  closestNetworkEvent,
}: {
  closestNetworkEvent: any;
}) {
  const { networkEvents, selectedRequest, setSelectedRequest } = useMainStore(
    (state) => state
  );

  const [data, setData] = React.useState<any[]>([]);

  // Assuming `networkEvents` is an array of `NetworkEvent` objects,
  // and you want to display `Request` objects in your table:

  useEffect(() => {
    setData(networkEvents);
  }, [networkEvents]);

  // Define columns based on the Request interface
  const columns: ColumnDef<(typeof data)[number]>[] = [
    {
      accessorKey: "url",
      header: "Name",
      cell: (info) => {
        const name = new URL(info.getValue() as string).pathname
          .split("/")
          .pop();

        return name;
      },
    },
    {
      accessorKey: "method",
      header: "Method",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "url",
      header: "Domain",
      cell: (info) => {
        const domain = new URL(info.getValue() as string).hostname;
        return domain;
      },
    },
    // {
    //   accessorKey: "requestType",
    //   header: "Type",
    //   cell: (info) => info.getValue(),
    // },
    {
      accessorKey: "responseBody",
      header: "Size",
      cell: (info) => {
        const responseBody = info.getValue() as string;
        return responseBody?.length
          ? getHumanReadableSize(responseBody?.length)
          : "";
      },
    },
    // Add more columns as needed
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="rounded-md border relative overflow-x-auto h-full">
      <Table>
        <TableHeader className="">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} className="h-0 text-left">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody className="px-4 cursor-pointer">
          {table.getRowModel().rows.length > 0 ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
                className={clsx("", {
                  "text-red-600": row.getVisibleCells().find((cell) => {
                    return (
                      cell.column.id === "status" &&
                      (cell.getValue() as number) >= 400
                    );
                  }),

                  "border-2 border-purple-900":
                    closestNetworkEvent &&
                    closestNetworkEvent.timestamp === row.original.timestamp,
                })}
                onClick={() => {
                  //deselct all rows
                  table
                    .getRowModel()
                    .rows.forEach((row) =>
                      row.getIsSelected() ? row.toggleSelected() : null
                    );
                  //select the clicked row
                  row.toggleSelected();

                  setSelectedRequest(networkEvents[Number(row.id)]);

                  //   if (row.getIsSelected()) {
                  //     const rowInd = row.id;

                  //     console.log("rowInd", rowInd);

                  //     setSelectedRequest();
                  //   } else {
                  //     setSelectedRequest(null);
                  //   }
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="p-0 py-1 border-l px-4">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <RequestInfoPanel
        open={!!selectedRequest}
        setOpen={() => {
          setSelectedRequest(null);
        }}
      />
    </div>
  );
}
