# Nahida YouTube Overlay 🍃

A high-performance Chrome/Opera extension that overlays a custom Nahida sticker on all YouTube thumbnails. Built with TypeScript and optimized for YouTube's dynamic SPA (Single Page Application) layout.

## ✨ Features

- **Hyper-Stable Styling**: Uses CSS Pseudo-elements and CSS Variables to bypass YouTube's Shadow DOM encapsulation.
- **SPA Aware**: Automatically detects YouTube page navigations (Home → Search → Subscriptions) without page reloads.
- **Performance Optimized**: Uses a combination of `MutationObserver` and `setInterval` heartbeats to ensure stickers are applied instantly with zero flicker.
- **Clean Blend**: Optimized for transparent PNGs with a subtle hover drop-shadow effect.

## 🚀 Getting Started

### Prerequisites
- Node.js & npm
- TypeScript (`npm install -g typescript`)

### Installation & Build
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the project:
   ```bash
   npm run build
   ```

### Load into Browser
1. Open Chrome/Opera and go to the extensions page (`chrome://extensions` or `opera://extensions`).
2. Enable **Developer Mode**.
3. Click **Load unpacked** and select the root directory of this project.
4. Refresh YouTube and enjoy! 🍃

## 🛠️ Project Structure
- `content.ts`: Main logic handling DOM scanning and SPA navigation.
- `styles.css`: CSS for the pseudo-element overlay and animations.
- `manifest.json`: Extension configuration (Manifest V3).
- `hq720-removebg-preview.png`: The transparent sticker asset.

---
Built with 💚 for the Nahida mains.
