"use client";

import { useEffect } from "react";
import { getTestDefinition } from "@/app/_actions/learning";

// Temporary: the real learning path id will come from the signed-in user's profile.
const PLACEHOLDER_LEARNING_PATH_ID = "01a22774-e823-7417-ad6c-da3e815601b7";

/**
 * The test definition is fetched through a Server Action because the API lives behind
 * the HttpOnly auth cookie and cannot be called from the browser.
 */
export function AssessmentTestLoader() {
  useEffect(() => {
    const loadTestDefinition = async () => {
      const { data, error } = await getTestDefinition(PLACEHOLDER_LEARNING_PATH_ID);

      if (error) {
        console.error("Failed to load the test definition:", error);
        return;
      }

    };

    void loadTestDefinition();
  }, []);

  return null;
}
