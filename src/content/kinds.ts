/**
 * Project kinds and their labels, in their own file so client components (the
 * project grid) can use them without bundling the project pages' content.
 */
export type ProjectKind = "work" | "personal";

export const kindLabel: Record<ProjectKind, string> = {
  work: "Work",
  personal: "Personal / fun project",
};
