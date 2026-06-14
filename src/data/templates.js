/**
 * Template definitions for ResumeForge.
 * Each template has a unique id, display name key (i18n), and pro flag.
 */
export const templates = [
  {
    id: 'classic',
    nameKey: 'classic',
    isPro: false,
    description: 'Classic single-column layout',
    color: '#1a365d',
  },
  {
    id: 'modern',
    nameKey: 'modern',
    isPro: false,
    description: 'Modern two-column layout',
    color: '#4299e1',
  },
  {
    id: 'minimal',
    nameKey: 'minimal',
    isPro: false,
    description: 'Minimalist clean design',
    color: '#718096',
  },
  {
    id: 'creative',
    nameKey: 'creative',
    isPro: true,
    description: 'Creative sidebar design',
    color: '#e53e3e',
  },
  {
    id: 'executive',
    nameKey: 'executive',
    isPro: true,
    description: 'Executive dark header design',
    color: '#2d3748',
  },
  {
    id: 'techpro',
    nameKey: 'techpro',
    isPro: true,
    description: 'Tech code-style design',
    color: '#38b2ac',
  },
];

/**
 * Get a template by its id.
 * @param {string} id - The template id.
 * @returns {object|undefined} The template object.
 */
export function getTemplateById(id) {
  return templates.find((t) => t.id === id);
}
