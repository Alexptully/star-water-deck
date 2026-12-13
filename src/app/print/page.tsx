import type { Metadata } from "next";
import { PrintDeck } from "@/components/deck/PrintDeck";
import { config } from "@/content/config";

export const metadata: Metadata = { title: `${config.productName}: print version` };

export default function PrintPage() {
  return <PrintDeck />;
}
