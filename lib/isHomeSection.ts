export default function isHomeSection(pathname: string) {
  return pathname === '/' || pathname.startsWith('/recipes/filter/');
}
