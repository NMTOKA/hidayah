import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemas";
import { projectId, dataset, apiVersion } from "./sanity/env";

/**
 * Studio config. Mounted at /studio by app/studio/[[...tool]]/page.tsx.
 *
 * projectId is asserted here because the Studio route only renders when
 * Sanity is configured — see that route's guard.
 */
export default defineConfig({
  name: "hidayah",
  title: "Hidayah Health Care Australia",
  basePath: "/studio",
  projectId: projectId!,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Pages")
              .child(S.documentTypeList("page").title("Pages")),
            S.listItem()
              .title("Jobs")
              .child(S.documentTypeList("job").title("Jobs")),
            S.listItem()
              .title("Insights")
              .child(S.documentTypeList("post").title("Insights")),
            S.divider(),
            // Singleton — one settings document, not a list.
            S.listItem()
              .title("Site settings")
              .child(
                S.document().schemaType("siteSettings").documentId("siteSettings"),
              ),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
