"use client";

import { useState } from "react";
import {
  MEMBERSHIP_OPTIONS,
  PROGRAM_OPTIONS,
  type MembershipOption,
  type ProgramOption,
} from "@/lib/validation";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Programs } from "./Programs";
import { Trainer } from "./Trainer";
import { Membership } from "./Membership";
import { Gallery } from "./Gallery";
import { WhyChooseUs } from "./WhyChooseUs";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

export function ClubExperience() {
  const [selectedMembership, setSelectedMembership] =
    useState<MembershipOption>(MEMBERSHIP_OPTIONS[0]);
  const [selectedProgram, setSelectedProgram] = useState<ProgramOption>(
    PROGRAM_OPTIONS[0]
  );

  return (
    <div className="relative flex min-h-screen flex-col bg-[#080808] text-white">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Programs onSelectProgram={setSelectedProgram} />
        <Trainer onSelectPersonalTraining={setSelectedProgram} />
        <Membership onSelectMembership={setSelectedMembership} />
        <Gallery />
        <WhyChooseUs />
        <Contact
          selectedMembership={selectedMembership}
          onMembershipChange={setSelectedMembership}
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
        />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
