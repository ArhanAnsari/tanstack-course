import { createServerFn } from "@tanstack/react-start";

// Utility function to transform URL parameter to skill object
export function generateSkillFromName(skillName: string) {
  // Convert kebab-case to title case
  const titleName = skillName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    id: skillName,
    name: titleName,
    shortSummary: `Learn about ${titleName}`,
    imageUrl: `/skills/${skillName}.png`,
    description: `Explore the fundamentals and advanced concepts of ${titleName}. This skill covers best practices, patterns, and real-world applications.`,
    category: "Development",
  };
}

export type Skill = ReturnType<typeof generateSkillFromName>;

// Server function to generate skill data from the URL parameter
export const getSkillByNameFn = createServerFn({ method: "POST" })
  .inputValidator((skillName: string) => skillName)
  .handler(async ({ data }) => {
    console.log("=== Server Function Called ===");
    console.log("Received skill name:", data);
    console.log("===============================");

    try {
      if (!data || typeof data !== "string") {
        console.error("Invalid skill name provided");
        return null;
      }

      // Generate skill data from the URL parameter
      const skill = generateSkillFromName(data);

      console.log(`Successfully generated skill: ${skill.name}`);
      return skill;
    } catch (error) {
      console.error("Error generating skill:", error);
      throw new Error("Failed to generate skill data");
    }
  });
