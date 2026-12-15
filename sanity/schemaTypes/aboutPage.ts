import { defineArrayMember, defineField, defineType } from "sanity";

export const aboutPageType = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    defineField({
      name: "certificates",
      title: "Certificates",
      type: "array",
      description: "References to certification documents displayed on the About page.",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "certification" }],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "About Page" };
    },
  },
});
