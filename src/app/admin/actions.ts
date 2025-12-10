// app/admin/tours/create/actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function createTourAction(formData: FormData) {
  // Get form data
  const title = formData.get("title") as string;
  const location = formData.get("location") as string;
  const price = formData.get("price") as string;
  const description = formData.get("description") as string;
  const image = formData.get("image") as string;

  // Validate (basic)
  if (!title || !location || !price || !description || !image) {
    throw new Error("All fields are required");
  }

  // Save to database
  await prisma.tourPackage.create({
    data: {
      title,
      location,
      price,
      description,
      image,
    },
  });

  // Refresh pages
  revalidatePath("/admin/tours");
  revalidatePath("/");

  // Redirect or return success
  redirect("/admin/tours");
}