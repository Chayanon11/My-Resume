import type { Metadata } from "next";
import { PrintResume } from "@/components/print/PrintResume";

export const metadata: Metadata = {
  title: "Chayanon Bharasarn — Resume (Print)",
  robots: { index: false },
};

export default function PrintPage() {
  return <PrintResume />;
}
