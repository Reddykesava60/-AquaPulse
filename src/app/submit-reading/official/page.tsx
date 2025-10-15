import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";
import Link from "next/link";

// This is a placeholder for the official staff upload page.
// In the future, this page would include GPS/geofencing and QR code validation.

export default function OfficialSubmitReadingPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="space-y-4">
        <header className="space-y-2">
          <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Official Staff Upload</h1>
          <p className="text-muted-foreground">
            Please validate your location and site before submitting an official reading.
          </p>
        </header>
        
        <Card>
          <CardHeader>
            <CardTitle>Site Validation Required</CardTitle>
            <CardDescription>
              For official submissions, you must be at the monitoring site.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert variant="destructive">
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle>Access Restricted</AlertTitle>
              <AlertDescription>
                This portal is for authorized staff only. Your access level will be checked before you can proceed.
              </AlertDescription>
            </Alert>
            <div className="text-center p-8 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground mb-4">
                    [Placeholder for GPS/QR Code validation components]
                </p>
                <Button disabled>Proceed to Reading (Validation Needed)</Button>
            </div>
             <p className="text-sm text-center text-muted-foreground">
                If you are not staff, please use the community portal.
             </p>
             <Link href="/submit-reading/community" passHref>
                <Button variant="outline" className="w-full">
                    Go to Community Upload
                </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
