"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAtomValue } from "jotai";

import HeadingCentered from "~/components/centered-header";
import Wizard from "~/components/wizard/wizard";
import TitleForm from "./_components/title-form";
import CategoryForm from "./_components/category-form";
import LocationForm from "./_components/location-form";
import ClientOnly from "~/components/client-only";

import { startStoreAtom } from "~/state/atoms";
import { type StartStore } from "./types";
import PageContainer from "~/components/page-container";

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

export default function StartPage() {
  const router = useRouter();
  const startStore = useAtomValue(startStoreAtom);

  const handleCancel = () => {
    router.push("/");
  };

  return (
    <PageContainer>
      <HeadingCentered
        line1="Let's get started!"
        line2="We just need to collect some basic information first"
      />
      <ClientOnly>
        <Wizard<StartStore>
          steps={steps}
          defaultStore={startStore as StartStore}
          onCancel={handleCancel}
        >
          <Wizard.Pages>
            <TitleForm />
            <CategoryForm />
            <LocationForm />
          </Wizard.Pages>
        </Wizard>
      </ClientOnly>
    </PageContainer>
  );
}
