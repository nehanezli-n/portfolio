import { defineArrayMember, defineField, defineType } from "sanity";

export const homePageType = defineType({
  name: "homePage",
  title: "Home Page",
  type: "document",
  fields: [
    defineField({
      name: "certificationsEyebrow",
      title: "Certifications eyebrow",
      type: "string",
      description: "Small uppercase label above the certifications heading.",
      initialValue: "Certifications",
    }),
    defineField({
      name: "certificationsHeading",
      title: "Certifications heading",
      type: "string",
      description: "Main heading for the Certifications section.",
      initialValue: "Where I've trained",
    }),
    defineField({
      name: "certifications",
      title: "Certifications",
      type: "array",
      description: "Select and drag to reorder the certifications shown on the Home page.",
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
      return { title: "Home Page" };
    },
  },
});
