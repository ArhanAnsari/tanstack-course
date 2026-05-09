import { createFileRoute } from "@tanstack/react-router";
import { getSkillByNameFn } from "#/server/getskills";

export const Route = createFileRoute("/skills/$skillId")({
  component: RouteComponent,
  loader: async ({ params }) => {
    // Fetch skill data from server function using the URL parameter
    const skill = await getSkillByNameFn(params.skillId as any);
    return { skill };
  },
  head: ({ loaderData }) => {
    const skill = loaderData?.skill;

    return {
      meta: [
        // Standard SEO
        { title: `${skill?.name} | Agent Skills` },
        {
          name: "description",
          content: skill?.shortSummary || "Explore our skills",
        },
        // Open Graph (for social media sharing)
        { property: "og:title", content: `${skill?.name} | Agent Skills` },
        {
          property: "og:description",
          content: skill?.shortSummary || "Explore our skills",
        },
        {
          property: "og:image",
          content: skill?.imageUrl || "/default-skill.png",
        },
        { property: "og:type", content: "article" },
      ],
    };
  },
});

function RouteComponent() {
  const { skill } = Route.useLoaderData();

  if (!skill) {
    return (
      <main>
        <div className="p-4 text-center">
          <p>Skill not found</p>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="p-4 max-w-2xl mx-auto">
        <div className="mb-4 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
          {skill.category}
        </div>
        <h1 className="text-4xl font-bold mb-4 text-gray-900">{skill.name}</h1>
        {skill.imageUrl && (
          <img
            src={skill.imageUrl}
            alt={skill.name}
            className="mb-6 max-w-sm rounded-lg shadow-lg"
          />
        )}
        <p className="text-lg mb-4 text-gray-700 font-semibold">
          {skill.shortSummary}
        </p>
        <p className="text-base text-gray-600 leading-relaxed">
          {skill.description}
        </p>
      </div>
    </main>
  );
}
