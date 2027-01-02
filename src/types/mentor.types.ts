export interface Mentor {
  id: string;
  fullName: string;
  firstName: string;
  lastName: string;
  title: string;
  companyLogoUrl: string | null;
  shortDescription: string;
  longDescription: string;
  avatarUrl: string | null;
  expertises: string[];
}
