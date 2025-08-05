"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import Card from "@/components/Card";
import FormTitle from "@/components/FormTitle";

const AccountActivated = () => {
  const router = useRouter();

  return (
<div className="flex justify-center px-4 mt-12 sm:mt-20 mb-24">
      <Card className="max-w-xl w-full py-10 px-8 text-center">
        <FormTitle>Konto aktywowane</FormTitle>
        <p className="text-darkSlateGray mt-4 text-sm">
          Twoje konto zostało pomyślnie aktywowane. Możesz teraz rozpocząć korzystanie z Leasy.
          Aby zwiększyć wiarygodność, możesz przejść do weryfikacji i uzyskać znacznik <strong>Verified</strong>.
        </p>

        <div className="mt-8 space-y-4">
          <Button className="w-full" onClick={() => router.push("/confirm-identity")}>
            Weryfikuj konto
          </Button>
          <Button
            variant="bordered"
            className="w-full border-chineseBlack font-bold"
            onClick={() => router.push("/add-offer")}
          >
            Zrobię to później – dodaj ogłoszenie
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AccountActivated;
