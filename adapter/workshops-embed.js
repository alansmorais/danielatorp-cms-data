/**
 * Drop-in adapter for static HTML websites (e.g., danielatorp.com)
 * Fetches workshops directly from the central GitHub CMS data repository.
 */
(function (global) {
  const DEFAULT_JSON_URL =
    'https://raw.githubusercontent.com/alansmorais/danielatorp-cms-data/main/data/workshops.json';

  async function fetchBrandData(brand, jsonUrl) {
    const url = `${jsonUrl || DEFAULT_JSON_URL}?t=${Math.floor(Date.now() / 60000)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to load GitHub CMS feed: ' + res.status);
    const data = await res.json();
    const key = String(brand || 'EN').toUpperCase();
    return {
      dates: Array.isArray(data[key]) ? data[key] : [],
      workshops: (data.workshops && Array.isArray(data.workshops[key]) ? data.workshops[key] : [])
        .filter(function (w) { return (w.status || 'published') === 'published'; }),
      updatedAt: data.updatedAt || ''
    };
  }

  global.DanielaGithubCms = { fetchBrandData: fetchBrandData };
})(window);
