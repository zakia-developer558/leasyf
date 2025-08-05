import Button from "@/components/Button";
import Card from "@/components/Card";
import CookieSection from "@/components/general-sections/CookieSection";
import Heading from "@/components/Heading";
import Link from "next/link";
import React from "react";

const NotFoundPage = () => {
  return (
    <div className="pt-[70px]">
      <div className="py-8 px-24 w-fit m-auto">
        <div className="w-full max-w-md text-center">
          <Heading title="404" />
          <p className="text-[17px] mt-5">Strona nie znaleziona</p>
        </div>
        <div className="my-8">
          <Button>
            <Link href="/confirm-identity">Wróć do strony głównej</Link>
          </Button>
        </div>
      </div>
      <Card className="max-w-[850px] mx-auto mt-11 pt-6 pb-9 px-10 max-620:px-4 max-620:pt-3 max-620:pb-5 max-620:mt-5">
        <CookieSection />
      </Card>
    </div>
  );
};

export default NotFoundPage;
