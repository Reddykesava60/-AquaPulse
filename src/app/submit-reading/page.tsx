import { redirect } from 'next/navigation';

export default function SubmitReadingPage() {
  // This page is no longer used directly. Redirect to the community page by default.
  redirect('/submit-reading/community');
}
