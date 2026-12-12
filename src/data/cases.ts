export type CaseType = "video" | "photo";

export interface CaseItem {
  id: string;
  type: CaseType;
  // позже добавим: publicId из Cloudinary
}

export const cases: CaseItem[] = [
  { id: "botox", type: "video" },
  { id: "radiesse", type: "video" },
  { id: "hands", type: "video" },
  { id: "later", type: "video" },
  { id: "salon", type: "photo" },
  { id: "products", type: "photo" },
  { id: "portrait", type: "photo" },
  { id: "stories", type: "photo" },
];