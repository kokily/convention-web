export type Note = { text: string; highlight?: boolean };
export type GalleryImage = { src: string; alt: string; caption?: string };

export type MemberItem = { text: string; sub?: string[] };
export type Membership = { grade: string; en: string; items: MemberItem[] };

export type Prices = { member: string; associate: string; general: string };
