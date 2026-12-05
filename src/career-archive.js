import { careerRoles } from './community-content.js';
import { careerDetails } from './career-details.js';

export const archivedCareerRoles = careerRoles.map(({ slug, title, department, location, type }) => ({
  slug,
  title,
  department,
  location,
  type,
  ...careerDetails[slug],
}));
