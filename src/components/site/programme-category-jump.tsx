"use client";

import { useId } from "react";
import { Select } from "@/components/ui/select";
import { logError, logInfo } from "@/lib/logger";
import {
  programmeCategories,
  programmeDirectoryCopy,
} from "@/lib/programmes";

/**
 * Compact mobile jump control — supports the directory without replacing visible sections.
 */
export function ProgrammeCategoryJump() {
  const selectId = useId();

  return (
    <div className="mb-8 lg:hidden">
      <label
        htmlFor={selectId}
        className="mb-2 block text-sm font-medium text-foreground"
      >
        {programmeDirectoryCopy.jumpLabel}
      </label>
      <Select
        id={selectId}
        defaultValue=""
        aria-label={programmeDirectoryCopy.jumpLabel}
        onChange={(event) => {
          const categoryId = event.target.value;
          if (!categoryId) return;

          try {
            const target = document.getElementById(categoryId);
            if (!target) {
              logError("ProgrammeCategoryJump.missingTarget", new Error("Category section not found"), {
                categoryId,
              });
              return;
            }
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            logInfo("ProgrammeCategoryJump.select", { categoryId });
            event.target.value = "";
          } catch (error) {
            logError("ProgrammeCategoryJump.select", error, { categoryId });
          }
        }}
      >
        <option value="" disabled>
          Choose a category
        </option>
        {programmeCategories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.title}
          </option>
        ))}
      </Select>
    </div>
  );
}
