"use server";

import { createClient } from "@/lib/supabase/server";
import { sendWelcomeEmail } from "@/lib/email";
import { randomBytes } from "crypto";
import { CITY_LABELS, type City } from "@/types";

interface WaitlistFormData {
  email: string;
  interests: string[];
  city: string;
  referredBy?: string;
}

interface WaitlistResult {
  success: boolean;
  error?: string;
  referralCode?: string;
  position?: number;
}

function generateReferralCode(): string {
  return randomBytes(4).toString("hex").toUpperCase();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export async function registerWaitlist(
  data: WaitlistFormData
): Promise<WaitlistResult> {
  const { email, interests, city, referredBy } = data;

  if (!email || !isValidEmail(email)) {
    return { success: false, error: "メールアドレスが正しくありません。" };
  }

  const supabase = await createClient();

  // Check for existing entry (upsert pattern)
  const { data: existing } = await supabase
    .from("waitlist")
    .select("id, referral_code, position")
    .eq("email", email.toLowerCase())
    .maybeSingle();

  if (existing) {
    await supabase
      .from("waitlist")
      .update({ interests, city, updated_at: new Date().toISOString() })
      .eq("id", existing.id);

    return {
      success: true,
      referralCode: existing.referral_code,
      position: existing.position,
    };
  }

  // Resolve referred_by UUID from referral code
  let referredByUuid: string | null = null;
  if (referredBy) {
    const { data: referrer } = await supabase
      .from("waitlist")
      .select("id")
      .eq("referral_code", referredBy.toUpperCase())
      .maybeSingle();
    if (referrer) referredByUuid = referrer.id;
  }

  const referralCode = generateReferralCode();

  const { data: inserted, error } = await supabase
    .from("waitlist")
    .insert({
      email: email.toLowerCase(),
      interests,
      city,
      referral_code: referralCode,
      referred_by: referredByUuid,
    })
    .select("id, position")
    .single();

  if (error) {
    console.error("Waitlist insert error:", error);
    return { success: false, error: "登録に失敗しました。もう一度お試しください。" };
  }

  // Send welcome email (non-blocking — don't fail the registration if email fails)
  const cityLabel = city ? CITY_LABELS[city as City] : undefined;
  sendWelcomeEmail({ email, referralCode, city: cityLabel }).catch((err) =>
    console.error("Welcome email error:", err)
  );

  return {
    success: true,
    referralCode,
    position: inserted?.position,
  };
}
