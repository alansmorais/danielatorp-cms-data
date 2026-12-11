# Daniela Torp & SHE Academy – Central GitHub Workshop CMS

Zero-backend, zero-Apps-Script unified CMS powering all 4 websites (**NO**, **CZ**, **EN**, **SHE**) from one central repository.

- **Live Dashboard:** https://alansmorais.github.io/danielatorp-cms-data/
- **Public JSON Feed (fast):** https://raw.githubusercontent.com/alansmorais/danielatorp-cms-data/main/data/workshops.json
- **Public JSON Feed (GitHub Pages CDN):** https://alansmorais.github.io/danielatorp-cms-data/data/workshops.json
- **Live Sandbox Test Website:** https://alansmorais.github.io/danielatorp-cms-test/

## How Publishing Works
1. Open the **Live Dashboard**.
2. Click **Connect GitHub to Save** and paste a Fine-Grained Personal Access Token scoped **only** to `alansmorais/danielatorp-cms-data` (`Contents: Read and write`).
3. Add or edit any workshop (including uploading card & hero images directly into `data/uploads/`) and click **Save Workshop**.
4. The dashboard commits the updated `data/workshops.json` straight to GitHub, and every connected website updates automatically.
