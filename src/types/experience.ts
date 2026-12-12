import type { Links, Images, DateRange } from "./common";

interface Role extends DateRange {
  title: string;
  fullTime?: boolean;
  location?: string;
  description: string;
  details?: (string | { id: string; text: string })[];
}

export interface Experience {
  name: string;
  about: string;
  images?: Images;
  links?: Links;
  roles: Role[];
}
