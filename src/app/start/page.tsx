"use client";

import React from "react";
import { useRouter } from "next/navigation";

import HeadingCentered from "~/components/centered-header";
import Wizard from "~/components/wizard/wizard";
import TitleForm from "./_components/title-form";
import CategoryForm from "./_components/category-form";
import LocationForm from "./_components/location-form";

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
      <Wizard steps={steps} defaultStore={{}} onCancel={handleCancel}>
        <Wizard.Pages>
          <TitleForm />
          <CategoryForm />
          <LocationForm />
        </Wizard.Pages>
      </Wizard>
    </main>
  );
};

export default StartPage;
