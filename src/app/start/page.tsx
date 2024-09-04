"use client";

import React from "react";
import { useRouter } from "next/navigation";

import HeadingCentered from "~/components/centered-header";
import Wizard from "~/components/wizard/wizard";

const steps = [
  {
    id: 0,
    counterText: "01",
    label: "Title & Slogan",
  },
  {
    id: 1,
    counterText: "02",
    label: "Category & Subcategory",
  },
  {
    id: 2,
    counterText: "03",
    label: "Location",
  },
];

const StartPage = () => {
  const router = useRouter();
  const handleCancel = () => router.push("/");

  return (
    <main>
      <HeadingCentered
        line1="Let's get started!"
        line2="We just need to collect some basic information first"
      />
      <Wizard steps={steps} store={{}} onCancel={handleCancel}>
        <Wizard.Pages>
          <div>
            <h1>Hi</h1>
          </div>
          <div>
            <h1>What is up?</h1>
          </div>
          <div>
            <h1>Bye</h1>
          </div>
        </Wizard.Pages>
      </Wizard>
    </main>
  );
};

export default StartPage;
