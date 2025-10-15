export type WaterReading = {
  id: string;
  siteId: string;
  waterLevel: number;
  timestamp: Date;
  latitude: number;
  longitude: number;
  imageUrl: string;
  status: 'Verified' | 'Pending' | 'Rejected';
  userName: string;
  userAvatar: string;
};
