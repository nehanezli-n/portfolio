import type { StructureResolver } from "sanity/structure";

const SINGLETONS = new Set(["homePage", "aboutPage"]);
const HIDDEN_TYPES = new Set(["caseStudy"]);

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              S.listItem()
                .title("Home Page")
                .id("homePage")
                .child(
                  S.document().schemaType("homePage").documentId("homePage")
                ),
              S.listItem()
                .title("About Page")
                .id("aboutPage")
                .child(
                  S.document().schemaType("aboutPage").documentId("aboutPage")
                ),
            ])
        ),
      S.listItem()
        .title("Social proof")
        .child(
          S.list()
            .title("Social proof")
            .items([
              S.documentTypeListItem("certification").title("Certifications"),
            ])
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) =>
          !SINGLETONS.has(item.getId() ?? "") &&
          !HIDDEN_TYPES.has(item.getId() ?? "") &&
          item.getId() !== "certification"
      ),
    ]);
