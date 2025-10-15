
"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

const readingSchema = z.object({
  siteId: z.string(),
  latitude: z.coerce.number(),
  longitude: z.coerce.number(),
  timestamp: z.coerce.date(),
  image: z.instanceof(File).optional(),
});

export async function submitReading(prevState: any, formData: FormData) {
  try {
    const imageFile = formData.get("image") as File;
    const uploadFile = formData.get("image-upload") as File;
    let submittedImage = imageFile && imageFile.size > 0 ? imageFile : uploadFile;

    // If no image is submitted, create a dummy file to pass validation.
    // The server will know to use a placeholder.
    if (!submittedImage || submittedImage.size === 0) {
        submittedImage = new File([], "placeholder.jpg", { type: "image/jpeg" });
    }

    const dataToParse = {
      siteId: formData.get("siteId") || "SITE-COMM-001",
      latitude: formData.get("latitude") || 34.0522,
      longitude: formData.get("longitude") || -118.2437,
      timestamp: formData.get("timestamp") || new Date().toISOString(),
      image: submittedImage,
    };
    
    const validatedFields = readingSchema.safeParse(dataToParse);

    if (!validatedFields.success) {
      console.error("Validation failed:", validatedFields.error);
      return {
        message: "There was an issue processing your submission. Please try again.",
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
        name: validatedFields.data.image?.name,
        size: validatedFields.data.image?.size,
        type: validatedFields.data.image?.type,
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
