import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.RESEND_FROM_EMAIL ?? "TrueRank <noreply@truerank.app>";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://truerank.app";

export async function sendWelcomeEmail({
  email,
  referralCode,
  city,
}: {
  email: string;
  referralCode: string;
  city?: string;
}) {
  const refUrl = `${APP_URL}/?ref=${referralCode}`;
  const cityLabel = city ? `${city}の` : "あなたの街の";

  await resend.emails.send({
    from: FROM,
    to: email,
    subject: "【TrueRank】ご登録ありがとうございます",
    html: `
<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>TrueRank へようこそ</title>
</head>
<body style="margin:0;padding:0;background:#FAF8F2;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:560px;margin:40px auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #ECE7DA;">

    <!-- Header -->
    <div style="background:#14233A;padding:32px 40px;">
      <div style="display:inline-flex;align-items:center;gap:10px;">
        <div style="background:#E8B53C;color:#14233A;font-weight:700;font-size:13px;padding:6px 10px;border-radius:8px;">TR</div>
        <span style="color:#F4F1EA;font-weight:600;font-size:18px;letter-spacing:-0.3px;">TrueRank</span>
      </div>
    </div>

    <!-- Body -->
    <div style="padding:40px;">
      <h1 style="margin:0 0 12px;font-size:24px;font-weight:700;color:#0B1626;letter-spacing:-0.5px;">
        ご登録ありがとうございます
      </h1>
      <p style="margin:0 0 24px;color:#2A3344;line-height:1.8;font-size:15px;">
        TrueRank のウェイトリストへの登録が完了しました。<br>
        2026年秋のクローズドベータ開始時に、登録順にご招待します。
      </p>

      <!-- What you get -->
      <div style="background:#FAF8F2;border-radius:12px;padding:24px;margin-bottom:28px;border:1px solid #ECE7DA;">
        <p style="margin:0 0 12px;font-size:13px;font-weight:600;color:#E8B53C;text-transform:uppercase;letter-spacing:0.5px;">
          登録特典
        </p>
        <p style="margin:0;color:#2A3344;font-size:14px;line-height:1.9;">
          24時間以内に、<strong>${cityLabel}本音 Top 10</strong> と
          「★4以上だけど地元の人は誰も行っていない店」をこのメールアドレスにお届けします。
        </p>
      </div>

      <!-- Referral -->
      <div style="border:1px solid #ECE7DA;border-radius:12px;padding:24px;margin-bottom:28px;">
        <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:#14233A;">
          招待順を繰り上げる
        </p>
        <p style="margin:0 0 16px;font-size:13px;color:#6E7585;line-height:1.7;">
          下のリンクをシェアするたびに、クローズドベータへの招待順が繰り上がります。
        </p>
        <div style="background:#FAF8F2;border-radius:8px;padding:12px 16px;font-family:monospace;font-size:13px;color:#2A3344;word-break:break-all;">
          ${refUrl}
        </div>
      </div>

      <a href="${refUrl}"
         style="display:inline-block;background:#E8B53C;color:#0B1626;font-weight:600;font-size:14px;padding:14px 28px;border-radius:999px;text-decoration:none;">
        紹介リンクをコピー
      </a>
    </div>

    <!-- Footer -->
    <div style="padding:24px 40px;border-top:1px solid #ECE7DA;background:#FAF8F2;">
      <p style="margin:0;font-size:12px;color:#6E7585;line-height:1.7;">
        本メールは TrueRank ウェイトリストに登録されたアドレスへ自動送信されています。<br>
        登録に心当たりがない場合は、このメールを無視してください。<br>
        © 2026 TrueRank
      </p>
    </div>

  </div>
</body>
</html>
    `.trim(),
  });
}
