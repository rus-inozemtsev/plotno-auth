/**
 * @see https://nextjs.org/docs/app/api-reference/functions/use-selected-layout-segment
 */
import { useSelectedLayoutSegment } from "next/navigation";
import type { IconName } from "@/components/Icon";

/** Section of the account. */
export type Section = "general" | "security";

/** Sections of the account in the order of the navigation, with their paths and icons. */
export const sections: { name: Section; path: string; icon: IconName }[] = [
  { name: "general", path: "/", icon: "general" },
  { name: "security", path: "/security", icon: "security" },
];

/** Returns the open section. */
export function useSection(): Section {
  return useSelectedLayoutSegment() === "security" ? "security" : "general";
}
