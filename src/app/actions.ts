
"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

const readingSchema = z.object({
  siteId: z.string().min(1, "Site ID is required."),
  latitude: z.coerce.number(),
  longitude: z.coerce.number(),
  timestamp: z.coerce.date(),
  image: z.instanceof(File).refine(file => file.size > 0, "An image is required."),
});

export async function submitReading(prevState: any, formData: FormData) {
  try {
    const imageFile = formData.get("image") as File;
    const uploadFile = formData.get("image-upload") as File;
    const submittedImage = imageFile && imageFile.size > 0 ? imageFile : uploadFile;

    const validatedFields = readingSchema.safeParse({
      siteId: formData.get("siteId"),
      latitude: formData.get("latitude"),
      longitude: formData.get("longitude"),
      timestamp: formData.get("timestamp"),
      image: submittedImage,
    });

    if (!validatedFields.success) {
      return {
        message: "Invalid form data. Please check your inputs.",
        errors: validatedFields.error.flatten().fieldErrors,
        success: false,
      };
    }
    
    // Simulate AI/OCR processing of the image to get water level
    const simulatedWaterLevel = parseFloat((Math.random() * 5 + 1).toFixed(2));

    // Simulate database submission and image upload
    console.log("Submitting reading to the database:", {
      ...validatedFields.data,
      waterLevel: simulatedWaterLevel, // Add simulated water level
      image: {
        name: validatedFields.data.image.name,
        size: validatedFields.data.image.size,
        type: validatedFields.data.image.type,
      },
    });
    
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log("Submission successful!");

    revalidatePath("/dashboard");
    
    return {
      message: `Successfully submitted reading for Site ID: ${validatedFields.data.siteId}. Detected water level: ${simulatedWaterLevel}m.`,
      success: true,
      errors: {},
    };
  } catch (error) {
    console.error("Submission failed:", error);
    return {
      message: "An unexpected error occurred on the server. Please try again.",
      success: false,
      errors: {},
    };
  }
}
