export interface ContactFormPrefill {
  name?: string;
  email?: string;
  subject?: string;
  affiliation?: 'Parent' | 'Teacher' | 'Student' | 'Community';
}
