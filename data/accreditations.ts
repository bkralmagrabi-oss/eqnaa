export interface BadgeItem {
  id: string;
  nameAr: string;
  nameEn: string;
}

// No official logo image files were provided for these third-party bodies,
// so they are represented as text badges rather than recreated logo graphics.
export const accreditations: BadgeItem[] = [
  { id: "mowathiq", nameAr: "موثق", nameEn: "Mowathiq" },
  { id: "khibrah", nameAr: "منصة خبرة", nameEn: "Khibrah Platform" },
  { id: "bar-association", nameAr: "الهيئة السعودية للمحامين", nameEn: "Saudi Bar Association" },
  {
    id: "hrsd",
    nameAr: "وزارة الموارد البشرية والتنمية الاجتماعية",
    nameEn: "Ministry of Human Resources & Social Development",
  },
  { id: "moj", nameAr: "وزارة العدل", nameEn: "Ministry of Justice" },
  {
    id: "saip",
    nameAr: "الهيئة السعودية للملكية الفكرية",
    nameEn: "Saudi Authority for Intellectual Property",
  },
];
