"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { createClient } from "@supabase/supabase-js";
import Header from "@/components/ui/header";
import Image from "next/image";
import { Spinner } from "@/components/ui/shadcn-io/spinner";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_KEY!
);

export default function QR() {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchToken() {
      const today = new Date();
      today.setUTCHours(0, 0, 0, 0);
      const validFor = today.toISOString().split("T")[0]; // YYYY-MM-DD

      const { data, error } = await supabase
        .from("qr_tokens")
        .select("token")
        .eq("valid_for", validFor)
        .maybeSingle();

      if (error) {
        console.error("Error fetching token:", error.message);
      }

      setToken(data?.token ?? null);
      setLoading(false);
    }

    fetchToken();
    const interval = setInterval(fetchToken, 600000); // refresh every 10min
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#dedede]">
      <Header />

      <div className="flex flex-col flex-1 items-center justify-center mb-20">
        {loading ? (
          <Spinner variant="ellipsis" size={60} />
        ) : token ? (
          <>
            <h2 className="text-black font-extrabold text-4xl">Welcome!</h2>
            <h3 className="text-2xl font-bold mb-10 text-[#9a9a9a]">
              Scan to Check In/Out
            </h3>
            <QRCodeSVG value={token} size={300} bgColor="#dedede" />
          </>
        ) : (
          <div className="flex flex-col items-center mt-16">
            <h2 className="text-black font-extrabold text-4xl mb-4">
              Ups! We're having some issues
            </h2>
            <p className="text-2xl font-bold mb-6 text-[#9a9a9a]">
              The QR code is not available at the moment
            </p>
            <Image
              src={require("../../../public/qrcode-off.svg")}
              alt="no qr code"
              height={200}
              width={200}
            />
          </div>
        )}
      </div>
    </div>
  );
}
