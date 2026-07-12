"use client";

import { useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import {
  vehicles,
  type Vehicle,
  type VehicleStatus,
  type VehicleType,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Search,
  Plus,
  Filter,
  Truck,
  Eye,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import AppShell from "@/components/layout/AppShell";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const statusConfig: Record<
  VehicleStatus,
  { label: string; className: string }
> = {
  available: {
    label: "Available",
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
  },
  on_trip: {
    label: "On Trip",
    className:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
  },
  maintenance: {
    label: "Maintenance",
    className:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
  },
  idle: {
    label: "Idle",
    className:
      "bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-900 dark:text-gray-400 dark:border-gray-700",
  },
};

const typeConfig: Record<
  VehicleType,
  { className: string; badgeClass: string }
> = {
  Truck: {
    className: "bg-blue-100 text-blue-600",
    badgeClass:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
  },
  Bus: {
    className: "bg-green-100 text-green-600",
    badgeClass:
      "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-300 dark:border-green-800",
  },
  Van: {
    className: "bg-purple-100 text-purple-600",
    badgeClass:
      "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800",
  },
  Tanker: {
    className: "bg-amber-100 text-amber-600",
    badgeClass:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",
  },
};

function formatOdometer(value: number): string {
  return value.toLocaleString("en-IN") + " km";
}

export default function FleetPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [capacityFilter, setCapacityFilter] = useState("all");
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 15,
  });

  const filteredData = useMemo(() => {
    return vehicles.filter((vehicle) => {
      if (search) {
        const q = search.toLowerCase();
        if (
          !vehicle.registration.toLowerCase().includes(q) &&
          !vehicle.make.toLowerCase().includes(q) &&
          !vehicle.model.toLowerCase().includes(q) &&
          !vehicle.licensePlate.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      if (typeFilter !== "all" && vehicle.type !== typeFilter) return false;
      if (statusFilter !== "all" && vehicle.status !== statusFilter)
        return false;
      if (capacityFilter !== "all") {
        switch (capacityFilter) {
          case "small":
            if (vehicle.capacity >= 10) return false;
            break;
          case "medium":
            if (vehicle.capacity < 10 || vehicle.capacity > 30) return false;
            break;
          case "large":
            if (vehicle.capacity <= 30) return false;
            break;
        }
      }
      return true;
    });
  }, [search, typeFilter, statusFilter, capacityFilter]);

  const columns = useMemo<ColumnDef<Vehicle>[]>(
    () => [
      {
        accessorKey: "imageUrl",
        header: "Image",
        cell: ({ row }) => {
          const vehicle = row.original;
          const config = typeConfig[vehicle.type];
          return (
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg",
                config.className
              )}
            >
              <Truck className="h-5 w-5" />
            </div>
          );
        },
        size: 60,
      },
      {
        accessorKey: "registration",
        header: "Registration",
        cell: ({ getValue }) => (
          <span className="font-mono text-sm font-semibold tracking-wide text-foreground">
            {getValue() as string}
          </span>
        ),
      },
      {
        accessorKey: "make",
        header: "Vehicle",
        cell: ({ row }) => {
          const { make, model, year } = row.original;
          return (
            <div>
              <div className="font-medium text-foreground">
                {make} {model}
              </div>
              <div className="text-xs text-muted-foreground">{year}</div>
            </div>
          );
        },
      },
      {
        accessorKey: "type",
        header: "Type",
        cell: ({ getValue }) => {
          const type = getValue() as VehicleType;
          const config = typeConfig[type];
          return (
            <Badge
              variant="outline"
              className={cn("font-medium", config.badgeClass)}
            >
              {type}
            </Badge>
          );
        },
      },
      {
        accessorKey: "capacity",
        header: "Capacity",
        cell: ({ getValue }) => (
          <span className="text-sm text-foreground">
            {(getValue() as number)} tons
          </span>
        ),
      },
      {
        accessorKey: "odometer",
        header: "Odometer",
        cell: ({ getValue }) => (
          <span className="font-mono text-sm text-foreground">
            {formatOdometer(getValue() as number)}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ getValue }) => {
          const status = getValue() as VehicleStatus;
          const config = statusConfig[status];
          return (
            <Badge
              variant="outline"
              className={cn("font-medium", config.className)}
            >
              {config.label}
            </Badge>
          );
        },
      },
      {
        id: "actions",
        header: "",
        cell: () => (
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon-sm">
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon-sm">
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon-sm">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ),
        size: 120,
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      pagination,
    },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const { pageIndex, pageSize } = table.getState().pagination;
  const totalRows = filteredData.length;
  const startRow = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <AppShell>
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                Fleet Management
              </h1>
              <p className="text-muted-foreground">
                Manage your vehicles, track status, and monitor fleet health.
              </p>
            </div>
            <Button>
              <Plus className="h-4 w-4" />
              Add Vehicle
            </Button>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardContent>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative min-w-[200px] flex-1">
                  <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search vehicles..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Vehicle Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Truck">Truck</SelectItem>
                    <SelectItem value="Bus">Bus</SelectItem>
                    <SelectItem value="Van">Van</SelectItem>
                    <SelectItem value="Tanker">Tanker</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="on_trip">On Trip</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="idle">Idle</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={capacityFilter}
                  onValueChange={setCapacityFilter}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Capacity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Capacity</SelectItem>
                    <SelectItem value="small">
                      Small (&lt;10 tons)
                    </SelectItem>
                    <SelectItem value="medium">
                      Medium (10–30 tons)
                    </SelectItem>
                    <SelectItem value="large">
                      Large (&gt;30 tons)
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr
                      key={headerGroup.id}
                      className="border-b bg-muted/50"
                    >
                      {headerGroup.headers.map((header) => (
                        <th
                          key={header.id}
                          className="h-10 px-4 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground"
                          style={{
                            width:
                              header.getSize() !== 150
                                ? header.getSize()
                                : undefined,
                          }}
                        >
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b transition-colors hover:bg-muted/30 last:border-0"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="h-14 px-4 align-middle"
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t px-4 py-3">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-medium text-foreground">
                  {startRow}–{endRow}
                </span>{" "}
                of{" "}
                <span className="font-medium text-foreground">
                  {totalRows}
                </span>{" "}
                vehicles
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
