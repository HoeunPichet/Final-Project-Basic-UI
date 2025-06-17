
"use server"

import { revalidateTag } from "next/cache"

export async function revalidateMuseumProfile() {
  revalidateTag("profile-museum")
}