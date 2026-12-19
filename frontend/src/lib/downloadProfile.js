import { apiUrl } from '../config/api';

export async function downloadDevoteeProfile(profileId, fallbackName = 'devotee-profile') {
  const token = localStorage.getItem('bace_token');
  const res = await fetch(apiUrl(`/api/export/devotees/${profileId}/profile`), {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!res.ok) {
    const json = await res.json().catch(() => ({}));
    throw new Error(json.message || 'Failed to download profile');
  }

  const blob = await res.blob();
  const disposition = res.headers.get('Content-Disposition') || '';
  const match = disposition.match(/filename="([^"]+)"/);
  const filename = match?.[1] || `${fallbackName}.html`;
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}
