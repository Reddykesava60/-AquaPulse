'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, LogIn, UserPlus, Droplets, Camera, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col h-full bg-background">
      <div className="flex-grow container mx-auto max-w-4xl px-4 py-8 sm:py-16 flex flex-col">
        <div className="flex flex-col items-center text-center">
          <Droplets className="h-16 w-16 text-primary mb-4" />
          <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter">
            Welcome to Aqua Pulse
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Your community-driven platform for monitoring river health. Contribute data, view real-time readings, and help protect our waterways.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6" />
                Staff Portal
              </CardTitle>
              <CardDescription>
                Authorized personnel can submit official readings after site validation.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-end">
               <Link href="/submit-reading/official" passHref>
                  <Button className="w-full justify-between">
                    Official Upload
                    <ArrowRight className="h-4 w-4" />
                  </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-6 w-6" />
                Community Hub
              </CardTitle>
              <CardDescription>
                Join the effort! Upload your observations and photos of river conditions.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-end">
              <Link href="/submit-reading/community" passHref>
                  <Button variant="secondary" className="w-full justify-between">
                    Community Upload
                    <ArrowRight className="h-4 w-4" />
                  </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
        
        <div className="mt-8 text-center">
           <Link href="/dashboard" passHref>
                <Button variant="link" className="text-lg">
                  Explore River Data
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </Link>
        </div>
      </div>
    </div>
  );
}
