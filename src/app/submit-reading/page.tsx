import ReadingForm from "@/components/reading-form";

export default function SubmitReadingPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <div className="space-y-4">
        <header className="space-y-2">
          <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">New Water Reading</h1>
          <p className="text-muted-foreground">
            Fill in the details below to submit a new water level measurement.
          </p>
        </header>
        <ReadingForm />
      </div>
    </div>
  );
}
