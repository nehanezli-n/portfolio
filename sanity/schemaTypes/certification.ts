import { defineField, defineType } from "sanity";

export const certificationType = defineType({
  name: "certification",
  title: "Certification",
  type: "document",
  fields: [
    defineField({
      name: "issuer",
      title: "Issuer",
      type: "string",
      description: "The organisation that issued this certificate (e.g. Meta, HubSpot, Google).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "name",
      title: "Certificate name",
      type: "string",
      description: "The exact title of the certification shown on the card (max 2 lines).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Brand logo",
      type: "image",
      description: "Official SVG or transparent PNG brand mark shown inside the light tile.",
      options: { accept: "image/svg+xml,image/png,image/webp" },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Accessible description of the logo (e.g. 'Meta logo').",
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "year",
      title: "Year (optional)",
      type: "number",
      description: "Year earned. Leave empty if you prefer not to show a year.",
      validation: (rule) => rule.integer().min(2015).max(2035),
    }),
    defineField({
      name: "credentialUrl",
      title: "Credential URL (optional)",
      type: "url",
      description: "Optional verification link. Only shown as 'View credential' when filled.",
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Lower numbers appear first when listing all certifications.",
      initialValue: 1,
    }),
  ],
  preview: {
    select: {
      title: "issuer",
      subtitle: "name",
      media: "logo",
    },
  },
});
