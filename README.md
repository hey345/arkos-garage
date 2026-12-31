# ARKO'S GARAGE
Your Gateway to the World of Automobiles. React 19 · TypeScript · Vite · Tailwind CSS. No server or database.

## Run locally
    npm install
    npm run dev

## Put it online (about 10 minutes, free)
1. Create an account at https://github.com, then https://github.com/new → name it `arkos-garage` → Create repository.
2. On the new repository page choose "uploading an existing file". Unzip the download, open the `arkos-garage` folder,
   select everything inside it (including the `src` folder) and drag it in. Commit changes.
3. Go to https://vercel.com/signup and sign up with "Continue with GitHub".
4. Add New → Project → Import `arkos-garage`. Project name: `arkos-garage`. Preset: Vite (auto-detected). Deploy.
5. Vercel shows your public address. If `arkos-garage.vercel.app` is taken you get a variant; try `arkosgarage` or
   `arkos-garage-siliguri` under Settings → Domains.
6. Open the address in a private window to confirm it loads without signing in.

## Optional settings (Vercel → Settings → Environment Variables, then Redeploy)
See `.env.example`. Without one of these the enquiry form does not send anything and says so.
- VITE_WHATSAPP_NUMBER: country code + number, digits only. Adds the WhatsApp button.
- VITE_FORM_ENDPOINT: a form service URL (for example Formspree) to receive enquiries by email.
- VITE_CONTACT_EMAIL: fallback that opens the visitor's email app.
These values are visible to visitors, so use business contacts only.

## Updating prices
Edit the table in `src/data/cars.ts` (prices in ₹ lakh) and the date in the source list. Push to GitHub; Vercel redeploys.

## Known limits
- Entry and top price per model, not every variant. No live price feed.
- Fuel, transmission, seats and engine size are indicative, not brochure-checked.
- Torque, ground clearance, wheelbase, airbags, colours, warranty, charging time: not collected.
- Photos load from Wikipedia at view time; coverage and model generation vary. Replace with licensed dealer or
  manufacturer photos for commercial use.
- Road tax is from a secondary source for West Bengal; other states are placeholders.
