const normalizeUrl = (url: string) => {
  const value = url.trim().replace(/\/$/, '');

  return /^https?:\/\//.test(value) ? value : `https://${value}`;
};

const deploymentUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL;

const baseUrl = deploymentUrl
  ? normalizeUrl(deploymentUrl)
  : 'http://localhost:5173';

export default baseUrl;
