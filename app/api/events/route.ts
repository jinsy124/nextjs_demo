import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

import connectDB from "@/lib/mongodb";
import Event from "@/database/event.model";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const formData = await req.formData();

    // ✅ Get the file directly
    const file = formData.get("image");

    console.log("FILE VALUE:", file);
    console.log("IS FILE INSTANCE:", file instanceof File);

    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "Image must be uploaded as a file (multipart/form-data)" },
        { status: 400 }
      );
    }

    // ✅ Text fields
    const title = formData.get("title")?.toString();
    const description = formData.get("description")?.toString();
    const overview = formData.get("overview")?.toString();
    const slug = formData.get("slug")?.toString();
    const venue = formData.get("venue")?.toString();
    const location = formData.get("location")?.toString();
    const date = formData.get("date")?.toString();
    const time = formData.get("time")?.toString();
    const mode = formData.get("mode")?.toString();
    const audience = formData.get("audience")?.toString();
    const organizer = formData.get("organizer")?.toString();

    if (!title ||  !date || !time) {
      return NextResponse.json(
        { message: "Title, date, and time are required" },
        { status: 400 }
      );
    }

    // ✅ JSON fields
    const tags = formData.get("tags")
      ? JSON.parse(formData.get("tags")!.toString())
      : [];
    const agenda = formData.get("agenda")
      ? JSON.parse(formData.get("agenda")!.toString())
      : [];
   
    // ✅ Convert file → Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // ✅ Upload to Cloudinary
    const uploadResult = await new Promise<{ secure_url: string }>(
      (resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: "DevEvent", resource_type: "image" },
          (error, result) => {
            if (error) return reject(error);
            if (!result?.secure_url)
              return reject(new Error("Cloudinary upload failed"));
            resolve({ secure_url: result.secure_url });
          }
        ).end(buffer);
      }
    );
    const existingEvent = await Event.findOne({ slug });

    if (existingEvent) {
      return NextResponse.json(
        { message: "Event with this slug already exists" },
        { status: 409 }
      );
    }
    // ✅ Save event to DB
    const createdEvent = await Event.create({
      title,
      description,
      overview,
      slug,
      image: uploadResult.secure_url,
      venue,
      location,
      date,
      time,
      mode,
      audience,
      organizer,
      tags,
      agenda,
    });

    return NextResponse.json(
      { message: "Event created successfully", event: createdEvent },
      { status: 201 }
    );
  } catch (e: any) {
    console.error("EVENT CREATE ERROR:", e);
    return NextResponse.json(
      { message: "Event Creation Failed", error: e.message || "Unknown" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const events = await Event.find().sort({ createdAt: -1 });
    return NextResponse.json(
      { message: "Events fetched successfully", events },
      { status: 200 }
    );
  } catch (e: any) {
    return NextResponse.json(
      { message: "Event fetching failed", error: e.message || e },
      { status: 500 }
    );
  }
}
