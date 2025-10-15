"use client";

import { useState } from "react";
import Image from "next/image";
import { format } from "date-fns";
import { CheckCircle, Clock, XCircle, MoreHorizontal } from "lucide-react";

import { WaterReading } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "../ui/input";
import { Card, CardContent } from "../ui/card";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type ReadingsTableProps = {
  readings: WaterReading[];
};

const statusConfig = {
  Verified: { icon: CheckCircle, color: "bg-green-500", label: "Verified" },
  Pending: { icon: Clock, color: "bg-yellow-500", label: "Pending" },
  Rejected: { icon: XCircle, color: "bg-red-500", label: "Rejected" },
};

export default function ReadingsTable({ readings }: ReadingsTableProps) {
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSiteId, setFilterSiteId] = useState("");
  const { toast } = useToast();

  const handleVerify = (readingId: string) => {
    toast({
      title: "Reading Verified",
      description: `Reading ${readingId} has been marked as verified.`,
    });
  };

  const handleReject = (readingId: string) => {
    toast({
      variant: "destructive",
      title: "Reading Rejected",
      description: `Reading ${readingId} has been rejected.`,
    });
  };

  const filteredReadings = readings
    .filter((reading) => filterStatus === "all" || reading.status === filterStatus)
    .filter((reading) => filterSiteId === "" || reading.siteId.toLowerCase().includes(filterSiteId.toLowerCase()));
    
  const uniqueSiteIds = [...new Set(readings.map(r => r.siteId))];

  return (
    <Card>
      <CardContent className="p-0">
      <div className="p-4 flex flex-col sm:flex-row gap-4">
        <Input 
            placeholder="Filter by Site ID..."
            value={filterSiteId}
            onChange={(e) => setFilterSiteId(e.target.value)}
            className="max-w-xs"
        />
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Verified">Verified</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Site ID</TableHead>
              <TableHead>Water Level</TableHead>
              <TableHead>Timestamp</TableHead>
              <TableHead>Personnel</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReadings.map((reading) => {
              const StatusIcon = statusConfig[reading.status].icon;

              return (
                <TableRow key={reading.id}>
                  <TableCell className="font-medium">{reading.siteId}</TableCell>
                  <TableCell>{reading.waterLevel.toFixed(2)}m</TableCell>
                  <TableCell>
                    {format(reading.timestamp, "MMM d, yyyy HH:mm")}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={reading.userAvatar} alt={reading.userName} />
                            <AvatarFallback>{reading.userName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span>{reading.userName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={reading.status === "Verified" ? "default" : "secondary"} className={
                        cn(
                          reading.status === 'Verified' && 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
                          reading.status === 'Pending' && 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
                          reading.status === 'Rejected' && 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
                          'border-none'
                        )
                    }>
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {reading.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="p-1 rounded-md hover:bg-muted">
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DialogTrigger asChild>
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                          </DialogTrigger>
                          <DropdownMenuItem onClick={() => handleVerify(reading.id)}>Verify Reading</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-500" onClick={() => handleReject(reading.id)}>Reject Reading</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>

                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Reading Details - {reading.siteId}</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="aspect-video w-full overflow-hidden rounded-lg">
                            <Image
                              src={reading.imageUrl}
                              data-ai-hint="water gauge"
                              alt={`Gauge photo for ${reading.siteId}`}
                              width={400}
                              height={300}
                              className="object-cover w-full h-full"
                            />
                          </div>
                          <p><strong>Water Level:</strong> {reading.waterLevel.toFixed(2)}m</p>
                          <p><strong>Timestamp:</strong> {format(reading.timestamp, "PPPpp")}</p>
                          <p><strong>Location:</strong> {`${reading.latitude.toFixed(5)}, ${reading.longitude.toFixed(5)}`}</p>
                          <p><strong>Status:</strong> {reading.status}</p>
                          <p><strong>Submitted by:</strong> {reading.userName}</p>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        {filteredReadings.length === 0 && (
            <div className="text-center p-8 text-muted-foreground">
                No readings found for the selected filters.
            </div>
        )}
      </div>
      </CardContent>
    </Card>
  );
}
