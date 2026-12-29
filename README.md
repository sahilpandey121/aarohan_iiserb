# Aarohan · IISER Bhopal

The public festival site runs entirely in React and Vite. It needs no API or database. The older account code is archived separately in `backend` and `backend/legacy-ui`. Leave that service offline.

## Run the website

From the workspace in PowerShell, with Node.js 22.12+ or 24 installed, run

```powershell
Set-Location frontend
npm.cmd ci
npm.cmd run dev -- --host 127.0.0.1
```

Open [the festival](http://127.0.0.1:5173/). The install step is only needed for a fresh copy or after dependency changes.

## Content

- Edit the event list, schedule preview, Instagram links and artist names in `frontend/src/programme.js`. The nine tentative schedule entries come from the previous heritage site. The other seven events come from the original project and proposal. Saved events use the current browser’s local storage.
- The history, statistics and past artist list come from the earlier HTML. The contacts in Footer.jsx are from the supplied 2026–27 committee list.
- The photo archive and Instagram links are in the gallery. The original HTML referenced image filenames without including the files. The site uses optimised photos from the linked festival archive. See the photo sources below.
- [ARTWORK.md](ARTWORK.md) records the original ImageGen prompts and WebP paths. Retired assets are stored outside the build in private-assets.
- [Original heritage site](Aarohan-Heritage-Original.html) and [festival proposal](Aarohan-Proposal.html) are local reference files outside the public build.

## Test and publish

From `frontend`, run `npm.cmd test` with Chrome installed. Playwright starts a temporary server on port 5192. Run `npm.cmd run build` to generate `frontend/dist`.

On Vercel, set the root directory to `frontend`, the framework preset to Vite, the build command to `npm run build`, and the output directory to `dist`. Open the deployment at `/`. The rewrite in `frontend/vercel.json` serves the app for direct visits to client-side routes. Keep the backend, proposal and local reference files outside the public web root.

## Photo sources

From the [Aarohan 2025 archive](https://drive.google.com/drive/folders/17QkPbBDn3QdXfspKZkoeG5xT1WqJHGlD?usp=drive_link), linked in the previous website.

- [crowd.webp](https://drive.google.com/file/d/1_P7QI43XEaWmkBk4lG_1fLhAIGV1MncJ/view?usp=drivesdk)
- [kabir.webp](https://drive.google.com/file/d/1yjv78HoHLSvKJXTbyUkU1pCjQijVFNmK/view?usp=drivesdk)
- [vibhor.webp](https://drive.google.com/file/d/1AmerEkAQN14VzzmTXPaUspQPzEUW8I9T/view?usp=drivesdk)
- [view.webp](https://drive.google.com/file/d/1MavcuGls98h7tWit5oKep1jyQlVmXZS2/view?usp=drivesdk)
- [stage.webp](https://drive.google.com/file/d/1-bWj_18QmaNR9H7R3RorIc6kMvmPUKhR/view?usp=drivesdk)
- [drums.webp](https://drive.google.com/file/d/1lnlm0c2DvwmxCfwtXS6MNkYppe-56rVW/view?usp=drivesdk)
- [lights.webp](https://drive.google.com/file/d/1e6syd-8VppZb-SmRawqBZf-cQFeHGiCr/view?usp=drivesdk)
- [dj.webp](https://drive.google.com/file/d/1SzOanf-clMX8J3rm2D-sWeKYv8mdP_m0/view?usp=drivesdk)
