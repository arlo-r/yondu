"use server";
import { createClient } from "@/lib/supabase/server";

export async function signInWithEmail(prev:unknown,loginData: FormData) {
  const client = await createClient();
  const email = loginData.get("email")?.toString();
  const password = loginData.get("password")?.toString();
  if (!email || !password) {
    return { error: "fill all data" };
  }
  const { data, error } = await client.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    return { error: error.message };
  }

  return { success: true, data };
}
