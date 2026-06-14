/**
 * Default resume data with sample content.
 */
export const defaultResume = {
  personalInfo: {
    name: '',
    title: '',
    phone: '',
    email: '',
    address: '',
    website: '',
  },
  summary: '',
  experience: [
    {
      id: 'exp_1',
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    },
  ],
  education: [
    {
      id: 'edu_1',
      school: '',
      major: '',
      startDate: '',
      endDate: '',
      description: '',
    },
  ],
  skills: [],
};

/**
 * Generate a unique ID for new entries.
 * @returns {string} A unique identifier string.
 */
export function generateId() {
  return `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}
