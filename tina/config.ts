import { defineConfig } from "tinacms";

const text = (name: string, label: string) => ({ type: "string" as const, name, label });
const long = (name: string, label: string) => ({ ...text(name, label), ui: { component: "textarea" } });
const color = (name: string, label: string) => ({ ...text(name, label), ui: { component: "color" } });
const media = (name: string, label: string) => ({ type: "image" as const, name, label });
const font = (name: string, label: string) => ({ ...text(name, label),
  options: ["Poppins", "Space Grotesk", "Playfair Display", "Cormorant Garamond", "DM Sans", "Caveat", "Courier Prime"] });
const single = (name: string, label: string, fields: any[]) => ({
  name, label, path: "content", format: "json" as const, match: { include: name },
  ui: { global: true, allowedActions: { create: false, delete: false } }, fields });

export default defineConfig({
  branch: process.env.VERCEL_GIT_COMMIT_REF || "main",
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "",
  token: process.env.TINA_TOKEN || "",
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public" }, accept: ["image/*", "video/mp4", "video/webm"] },
  schema: { collections: [
    single("style", "Colors and fonts", [
      text("siteName", "Site name"),
      color("textColor", "Text color"), color("nameColor", "Name color"),
      color("linkColor", "Active link color"), color("pageColor", "Page color"),
      font("headingFont", "Heading font"), font("bodyFont", "Body font"),
      { type: "number", name: "textSize", label: "Text size (px)" },
      { type: "boolean", name: "italic", label: "Italic body text" },
      { ...text("align", "Text alignment"), options: ["left", "center", "right", "justify"] },
    ]),
    single("about", "About page", [
      media("background", "Background (picture, GIF or video)"),
      long("bio", "Bio"), long("details", "Small details"),
      { type: "object", name: "links", label: "Contact links", list: true,
        ui: { itemProps: (i: any) => ({ label: i?.label }) },
        fields: [text("label", "Text"), text("url", "Link (https:// or mailto:)")] },
    ]),
    single("portfolio", "Portfolio posts", [
      { type: "object", name: "projects", label: "Posts (drag to reorder)", list: true,
        ui: { itemProps: (i: any) => ({ label: i?.title || "New post" }) },
        fields: [
          text("title", "Title"), long("description", "Short description"),
          media("cover", "Cover (picture, GIF or video)"),
          text("projectType", "Project type"), text("location", "Location"), text("date", "Date"),
          { type: "object", name: "extra", label: "Extra fields", list: true,
            ui: { itemProps: (i: any) => ({ label: i?.label }) },
            fields: [text("label", "Field name"), long("value", "Text")] },
          long("more", "Longer description"),
          { type: "object", name: "gallery", label: "Gallery (drag to reorder)", list: true,
            ui: { itemProps: (i: any) => ({ label: i?.title || "Item" }) },
            fields: [media("file", "Picture, GIF or video"), text("title", "Title"), long("description", "Description")] },
        ] },
    ]),
  ] },
});
