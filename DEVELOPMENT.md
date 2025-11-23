# Featured Content Slider - Development Guide

## Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Build and start WordPress:**

   ```bash
   npm run build && npx wp-env start
   ```

3. **Access WordPress:**

   - **Site:** http://localhost:8888
   - **Admin:** http://localhost:8888/wp-admin
   - **Login:** `admin` / `password`

4. **Activate the plugin** in WordPress admin

5. **Start development mode:**
   ```bash
   npm start
   ```

## Features

✅ Professional Swiper.js carousel
✅ Image upload via WordPress Media Library
✅ Optional links for each slide
✅ Start/end date scheduling
✅ Auto-play with pause on hover (5 seconds)
✅ Manual navigation (prev/next, pagination)
✅ Fully responsive
✅ Server-side rendering (SEO-friendly)
✅ Touch/swipe support on mobile

## Available Commands

| Command                   | Description                    |
| ------------------------- | ------------------------------ |
| `npm start`               | Development build (watch mode) |
| `npm run build`           | Production build               |
| `npm run format`          | Format code with Prettier      |
| `npm run lint:js`         | Lint JavaScript                |
| `npm run lint:css`        | Lint SCSS                      |
| `npm run plugin-zip`      | Create installable .zip        |
| `npm run packages-update` | Update WordPress packages      |

## WordPress Environment

| Command                     | Description                 |
| --------------------------- | --------------------------- |
| `npx wp-env start`          | Start WordPress             |
| `npx wp-env stop`           | Stop WordPress (keeps data) |
| `npx wp-env destroy`        | Delete everything           |
| `npx wp-env run cli wp ...` | Run WP-CLI commands         |

## File Structure

```
featured-content-slider/
├── src/
│   └── featured-content-slider/
│       ├── block.json          # Block configuration
│       ├── edit.js             # Editor UI (React)
│       ├── view.js             # Frontend JS (Swiper)
│       ├── render.php          # Server-side rendering
│       ├── editor.scss         # Editor styles
│       ├── style.scss          # Frontend styles
│       └── index.js            # Block registration
├── build/                      # Compiled files (auto-generated)
├── featured-content-slider.php # Main plugin file
├── .wp-env.json               # WordPress environment config
└── package.json               # Dependencies and scripts
```

## Development Workflow

1. **Make changes** in `src/featured-content-slider/`
2. **Run** `npm start` for auto-rebuild
3. **Test** in WordPress editor and frontend
4. **Run** `npm run format` before committing
5. **Build** with `npm run build` for production

## Debugging

**View PHP errors:**

```bash
npx wp-env run cli tail -f /var/www/html/wp-content/debug.log
```

**Check plugin status:**

```bash
npx wp-env run cli wp plugin list
```

**Clear cache:**

```bash
npx wp-env clean all
```

## Architecture

**Editor (edit.js):**

- React component with WordPress hooks
- MediaUpload for images
- DateTimePicker for scheduling
- Saves slide data to block attributes

**Frontend (view.js):**

- Initializes Swiper.js carousel
- Auto-play with 5-second delay
- Pause on hover/interaction
- Navigation and pagination

**Rendering (render.php):**

- Filters slides by current date/time
- Only shows active slides
- Server-side for better SEO
- Outputs Swiper-compatible HTML

## Customization

**Change auto-play delay:**
Edit `src/featured-content-slider/view.js`:

```javascript
autoplay: {
  delay: 5000, // Change this value (milliseconds)
}
```

**Change transition speed:**

```javascript
speed: 800, // Change this value (milliseconds)
```

**Add more Swiper effects:**
Import additional modules and configure in `view.js`

## Built With

- **WordPress:** 6.7+
- **@wordpress/scripts:** Official build tooling
- **Swiper.js:** Professional carousel library
- **React:** Via @wordpress/element
- **SCSS:** Styling with nesting support

## Support

For issues or questions, check:

- WordPress Block Editor Handbook
- Swiper.js Documentation
- @wordpress/create-block documentation
