import React from "react";
import { createRoot } from "react-dom/client";
import {
  DataTable,
  Link,
  TableContainer,
  TableToolbar,
  TableBatchActions,
  TableToolbarContent,
  TableToolbarSearch,
  Table,
  TableHead,
  TableRow,
  TableExpandHeader,
  TableSelectAll,
  TableHeader,
  TableBody,
  TableExpandRow,
  TableSelectRow,
  TableCell,
  TableExpandedRow,
} from "@carbon/react";
import rows from "./rows.json";
const headers = [
  { key: "name", header: "이름" },
  { key: "group", header: "그룹" },
  { key: "count", header: "수량" },
];
const size = new URLSearchParams(location.search).get("size") ?? "lg";
createRoot(document.querySelector("main")).render(
  <DataTable rows={rows} headers={headers} size={size} isSortable>
    {(api) => (
      <TableContainer
        {...api.getTableContainerProps()}
        title="목록"
        description="검색과 선택"
      >
        <TableToolbar {...api.getToolbarProps()}>
          <TableBatchActions {...api.getBatchActionProps()} />
          <TableToolbarContent>
            <TableToolbarSearch
              persistent
              labelText="검색"
              placeholder="검색"
              onChange={api.onInputChange}
            />
          </TableToolbarContent>
        </TableToolbar>
        <Table {...api.getTableProps()}>
          <TableHead>
            <TableRow>
              <TableExpandHeader {...api.getExpandHeaderProps()} enableToggle />
              <TableSelectAll {...api.getSelectionProps()} />
              {api.headers.map((header) => (
                <TableHeader
                  {...api.getHeaderProps({ header })}
                  key={header.key}
                >
                  {header.header}
                </TableHeader>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {api.rows.map((row) => (
              <React.Fragment key={row.id}>
                <TableExpandRow {...api.getRowProps({ row })}>
                  <TableSelectRow {...api.getSelectionProps({ row })} />
                  {row.cells.map((cell) => (
                    <TableCell {...api.getCellProps({ cell })} key={cell.id}>
                      {cell.value}
                    </TableCell>
                  ))}
                </TableExpandRow>
                <TableExpandedRow
                  {...api.getExpandedRowProps({ row })}
                  colSpan={headers.length + 2}
                >
                  <Link href={`#${row.id}`}>{row.cells[0].value} 상세</Link>
                </TableExpandedRow>
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    )}
  </DataTable>,
);
