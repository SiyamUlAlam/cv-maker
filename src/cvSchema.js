export const PERSONAL = [
  ['name', 'Full name'], ['email', 'Email'], ['phone', 'Phone'], ['address', 'Address'],
  ['links', 'Links (ORCID, LinkedIn, GitHub)'], ['objective', 'Career objective / summary', true],
  ['dob', 'Date of birth'], ['nationality', 'Nationality'], ['marital', 'Marital status'],
  ['father', 'Father’s name'], ['mother', 'Mother’s name'],
]
export const SECTIONS = [
  ['education', 'Education', [['degree', 'Degree / program'], ['school', 'Institution'], ['year', 'Years'], ['detail', 'Details (CGPA, thesis)', true]]],
  ['experience', 'Experience', [['role', 'Role'], ['org', 'Organization'], ['year', 'Years'], ['detail', 'What you did', true]]],
  ['teaching', 'Teaching and mentoring', [['role', 'Course / role'], ['org', 'Institution'], ['year', 'Years'], ['detail', 'Details', true]]],
  ['publications', 'Publications and research', [['citation', 'Full citation', true]]],
  ['projects', 'Projects', [['name', 'Project'], ['year', 'Year'], ['detail', 'Description', true]]],
  ['skills', 'Skills', [['group', 'Category'], ['items', 'Items (comma separated)']]],
  ['awards', 'Honours and awards', [['title', 'Award'], ['year', 'Year']]],
  ['training', 'Training and certifications', [['title', 'Course'], ['org', 'Provider']]],
  ['leadership', 'Leadership and activities', [['role', 'Role'], ['org', 'Organization'], ['year', 'Years']]],
  ['references', 'References', [['name', 'Name'], ['title', 'Position and institution'], ['contact', 'Phone / email']]],
]
// To add a format: add an entry here (and CSS in styles.css for .t-<id>).
// order = main sections; side = sidebar sections (two-column formats only).
export const TEMPLATES = {
  academic: { name: 'Academic CV (LaTeX style)', personal: false, objective: 'Career objective',
    order: ['objective', 'education', 'publications', 'experience', 'projects', 'skills', 'awards', 'training', 'leadership', 'references'] },
  ats: { name: 'One-page ATS resume', personal: false, objective: 'Summary',
    order: ['objective', 'skills', 'experience', 'projects', 'education', 'awards', 'training', 'leadership', 'publications'] },
  europass: { name: 'Europass style', personal: false, objective: 'About me',
    order: ['objective', 'experience', 'education', 'skills', 'projects', 'publications', 'awards', 'training', 'leadership', 'references'] },
  bd: { name: 'Bangladesh traditional', personal: true, objective: 'Career objective',
    order: ['objective', 'education', 'experience', 'publications', 'projects', 'skills', 'awards', 'training', 'leadership', 'personal', 'references'] },
  us: { name: 'US-style resume', personal: false, objective: 'Professional summary',
    order: ['objective', 'education', 'experience', 'projects', 'skills', 'awards', 'leadership', 'publications'] },
  scholarship: { name: 'Scholarship / research CV', personal: false, objective: 'Profile',
    order: ['objective', 'education', 'publications', 'awards', 'experience', 'projects', 'leadership', 'training', 'skills', 'references'] },
  dev: { name: 'Software developer CV', personal: false, objective: 'About',
    order: ['objective', 'skills', 'projects', 'experience', 'education', 'awards', 'training', 'publications', 'leadership'] },
  modern: { name: 'Modern two-column', personal: false, objective: 'Profile',
    side: ['contact', 'skills', 'awards', 'training'],
    order: ['objective', 'experience', 'education', 'projects', 'publications', 'leadership'] },
  minimal: { name: 'Minimal classic', personal: false, objective: 'Summary',
    order: ['objective', 'experience', 'education', 'projects', 'skills', 'awards', 'training', 'leadership', 'publications', 'references'] },
  faculty: { name: 'Teaching / faculty CV', personal: false, objective: 'Teaching and research statement',
    order: ['objective', 'education', 'experience', 'teaching', 'publications', 'projects', 'awards', 'training', 'leadership', 'references'] },
}
export const SAMPLE = {
  name: 'Your Full Name', email: 'you@example.com', phone: '+880 1XXXXXXXXX', address: 'Dhaka, Bangladesh',
  links: 'linkedin.com/in/your-name',
  objective: 'Recent graduate seeking opportunities in teaching, research and technology.',
  dob: '', nationality: 'Bangladeshi', marital: '', father: '', mother: '',
  education: [{ degree: 'B.Sc. (Engg.) in Educational Technology and Engineering', school: 'University of Frontier Technology, Bangladesh', year: '2026', detail: 'CGPA: 0.00 / 4.00' }],
  experience: [], teaching: [], publications: [], projects: [], skills: [{ group: 'Programming', items: 'Python, Java' }],
  awards: [], training: [], leadership: [], references: [],
}
