import ReadingsTable from "@/components/dashboard/readings-table";
import { WaterReading } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const mockReadings: WaterReading[] = [
  {
    id: "rec_1",
    siteId: "SITE-123",
    waterLevel: 2.54,
    timestamp: new Date("2024-07-29T10:30:00Z"),
    latitude: 34.0522,
    longitude: -118.2437,
    imageUrl: PlaceHolderImages.find(p => p.id === 'water-gauge-1')?.imageUrl || '',
    status: "Verified",
    userName: "Alice Johnson",
    userAvatar: PlaceHolderImages.find(p => p.id === 'user-avatar-1')?.imageUrl || ''
  },
  {
    id: "rec_2",
    siteId: "SITE-456",
    waterLevel: 3.12,
    timestamp: new Date("2024-07-29T11:05:00Z"),
    latitude: 34.0600,
    longitude: -118.2500,
    imageUrl: PlaceHolderImages.find(p => p.id === 'water-gauge-2')?.imageUrl || '',
    status: "Pending",
    userName: "Bob Williams",
    userAvatar: PlaceHolderImages.find(p => p.id === 'user-avatar-2')?.imageUrl || ''
  },
  {
    id: "rec_3",
    siteId: "SITE-123",
    waterLevel: 2.51,
    timestamp: new Date("2024-07-28T10:35:00Z"),
    latitude: 34.0522,
    longitude: -118.2437,
    imageUrl: PlaceHolderImages.find(p => p.id === 'water-gauge-3')?.imageUrl || '',
    status: "Verified",
    userName: "Alice Johnson",
    userAvatar: PlaceHolderImages.find(p => p.id === 'user-avatar-1')?.imageUrl || ''
  },
  {
    id: "rec_4",
    siteId: "SITE-789",
    waterLevel: 1.89,
    timestamp: new Date("2024-07-29T09:00:00Z"),
    latitude: 34.0750,
    longitude: -118.2600,
    imageUrl: PlaceHolderImages.find(p => p.id === 'water-gauge-1')?.imageUrl || '',
    status: "Rejected",
    userName: "Charlie Brown",
    userAvatar: PlaceHolderImages.find(p => p.id === 'user-avatar-3')?.imageUrl || ''
  },
  {
    id: "rec_5",
    siteId: "SITE-456",
    waterLevel: 3.15,
    timestamp: new Date("2024-07-28T11:10:00Z"),
    latitude: 34.0600,
    longitude: -118.2500,
    imageUrl: PlaceHolderImages.find(p => p.id === 'water-gauge-2')?.imageUrl || '',
    status: "Verified",
    userName: "Diana Prince",
    userAvatar: PlaceHolderImages.find(p => p.id === 'user-avatar-4')?.imageUrl || ''
  },
  {
    id: "rec_6",
    siteId: "SITE-123",
    waterLevel: 2.6,
    timestamp: new Date("2024-07-30T10:30:00Z"),
    latitude: 34.0522,
    longitude: -118.2437,
    imageUrl: PlaceHolderImages.find(p => p.id === 'water-gauge-3')?.imageUrl || '',
    status: "Pending",
    userName: "Bob Williams",
    userAvatar: PlaceHolderImages.find(p => p.id === 'user-avatar-2')?.imageUrl || ''
  }
];


export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-4">
        <header className="space-y-2">
          <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Readings Dashboard</h1>
          <p className="text-muted-foreground">
            Track and manage water level data from all monitoring sites.
          </p>
        </header>
        <ReadingsTable readings={mockReadings} />
      </div>
    </div>
  );
}
