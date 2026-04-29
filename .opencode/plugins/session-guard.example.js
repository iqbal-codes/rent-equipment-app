export const SessionGuardPlugin = async () => {
  return {
    event: async ({ event }) => {
      if (event.type !== "file.edited") return;

      const file = event.properties?.file || event.file?.path || "";
      const docsRelevant =
        file.startsWith("AGENTS.md") ||
        file.startsWith("README.md") ||
        file.startsWith("docs/") ||
        file.startsWith(".github/workflows/") ||
        file.startsWith(".opencode/");

      if (docsRelevant) {
        console.log(
          `[software-factory] Review documentation and agent guidance after editing ${file}`,
        );
      }
    },
  };
};
