
"use client";

import { useEffect, useState, useRef, useActionState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import { Camera, QrCode, MapPin, AlertTriangle, Ruler, Clock, Loader2, CheckCircle } from "lucide-react";

import { submitReading } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Separator } from "./ui/separator";

const initialState = { message: null, errors: {}, success: false };

// Example allowed zone (e.g., a specific water district)
const ALLOWED_ZONE = { minLat: 33.9, maxLat: 34.2, minLng: -118.5, maxLng: -118.1 };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Submitting...
        </>
      ) : (
        "Submit Reading"
      )}
    </Button>
  );
}

export default function ReadingForm() {
  const [state, formAction] = useActionState(submitReading, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isOutsideZone, setIsOutsideZone] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [timestamp, setTimestamp] = useState<Date | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ lat: latitude, lng: longitude });
          if (
            latitude < ALLOWED_ZONE.minLat ||
            latitude > ALLOWED_ZONE.maxLat ||
            longitude < ALLOWED_ZONE.minLng ||
            longitude > ALLOWED_ZONE.maxLng
          ) {
            setIsOutsideZone(true);
          }
        },
        (error) => {
          setLocationError(error.message);
          setIsOutsideZone(true); // Assume outside zone if location fails
        }
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
      setIsOutsideZone(true);
    }

    // Set initial timestamp and start timer
    setTimestamp(new Date());
    const timer = setInterval(() => setTimestamp(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Success!",
        description: state.message,
        variant: 'default',
      });
      formRef.current?.reset();
      setImagePreview(null);
    } else if (state.message && !state.success) {
       toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleScanQr = () => {
    // In a real app, this would open a camera scanner
    const siteIdInput = formRef.current?.elements.namedItem('siteId') as HTMLInputElement;
    if(siteIdInput) {
        siteIdInput.value = `SITE-${Math.floor(100 + Math.random() * 900)}`;
        toast({ title: "QR Scan Simulated", description: `Site ID set to ${siteIdInput.value}`});
    }
  };

  const defaultGaugeImage = PlaceHolderImages.find(p => p.id === 'water-gauge-1');

  return (
    <Card className="w-full">
      <form ref={formRef} action={formAction}>
        <CardContent className="pt-6 space-y-6">
          {isOutsideZone && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Location Warning</AlertTitle>
              <AlertDescription>
                {locationError || "You appear to be outside the designated monitoring zone. Please ensure you are at the correct site."}
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="siteId">Site ID</Label>
            <div className="flex gap-2">
              <Input id="siteId" name="siteId" placeholder="e.g., SITE-123" required aria-describedby={state?.errors?.siteId ? "siteId-error" : undefined} />
              <Button type="button" variant="outline" onClick={handleScanQr}>
                <QrCode className="mr-2 h-4 w-4" /> Scan
              </Button>
            </div>
            {state?.errors?.siteId && <p id="siteId-error" className="text-sm text-destructive">{state.errors.siteId[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="waterLevel">Water Level (in meters)</Label>
            <div className="relative">
                <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="waterLevel" name="waterLevel" type="number" step="0.01" placeholder="e.g., 2.54" required className="pl-9" aria-describedby={state?.errors?.waterLevel ? "waterLevel-error" : undefined} />
            </div>
            {state?.errors?.waterLevel && <p id="waterLevel-error" className="text-sm text-destructive">{state.errors.waterLevel[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Gauge Photo</Label>
            <div className="aspect-video w-full rounded-md border-2 border-dashed bg-muted flex items-center justify-center overflow-hidden">
                {imagePreview ? (
                    <Image src={imagePreview} alt="Gauge preview" width={400} height={300} className="object-cover h-full w-full" />
                ) : (
                    defaultGaugeImage && <Image src={defaultGaugeImage.imageUrl} data-ai-hint={defaultGaugeImage.imageHint} alt="Default gauge placeholder" width={400} height={300} className="object-cover h-full w-full opacity-30" />
                )}
            </div>
            <Input id="image" name="image" type="file" accept="image/*" capture="environment" required onChange={handleImageChange} className="hidden" />
            <div className="flex gap-2">
                <Button type="button" variant="secondary" className="w-full" onClick={() => document.getElementById('image')?.click()}>
                    <Camera className="mr-2 h-4 w-4" /> Use Camera
                </Button>
                 <Button type="button" variant="secondary" className="w-full" onClick={() => document.getElementById('image-upload')?.click()}>
                    Upload
                </Button>
                <Input id="image-upload" name="image-upload" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </div>
            {state?.errors?.image && <p id="image-error" className="text-sm text-destructive">{state.errors.image[0]}</p>}
          </div>

          <Separator />
          
          <div className="space-y-3 text-sm text-muted-foreground">
             <h3 className="font-medium text-foreground">Metadata (Auto-captured)</h3>
             <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-accent" />
                <span>Timestamp: {timestamp ? timestamp.toLocaleString() : 'Loading...'}</span>
             </div>
             <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-accent" />
                {location ? (
                    <span>Location: {location.lat.toFixed(5)}, {location.lng.toFixed(5)}</span>
                ) : (
                    <span>Acquiring location...</span>
                )}
             </div>
          </div>
          
          <input type="hidden" name="timestamp" value={timestamp ? timestamp.toISOString() : ''} />
          {location && (
              <>
                  <input type="hidden" name="latitude" value={location.lat} />
                  <input type="hidden" name="longitude" value={location.lng} />
              </>
          )}

        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
