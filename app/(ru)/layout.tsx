import "@/app/globals.css";

import type { ReactNode } from "react";

import { RootShell } from "@/components/root-shell";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("ru");

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="ru">{children}</RootShell>;
}
