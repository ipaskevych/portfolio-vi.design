export type CaseType = "video" | "photo";

export interface CaseItem {
  id: string;
  type: CaseType;
  before?: string; // позже: public_id из Cloudinary
  after?: string;
}

export const cases: CaseItem[] = [
  { id: "botox", type: "video" },
  { id: "radiesse", type: "video" },
  { id: "hands", type: "video" },
  { id: "later", type: "video" },
  {
    id: "salon",
    type: "photo",
    before: "/cases/photo-1-before.webp",
    after: "/cases/photo-1-after.webp",
  },
  {
    id: "products",
    type: "photo",
    before: "/cases/photo-2-before.webp",
    after: "/cases/photo-2-after.webp",
  },
  
  { id: "stories", type: "photo" },
];