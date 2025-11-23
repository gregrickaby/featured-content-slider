# Featured Content Slider

A Gutenberg block for creating responsive carousels with date-based scheduling and auto-play. Perfect for featured content, promotions, and marketing campaigns.

## Installation

### Option 1: Download and Install (Recommended for Users)

1. Download the [latest release](../../releases) or click **Code → Download ZIP**
2. In WordPress admin, go to **Plugins → Add New → Upload Plugin**
3. Choose the downloaded ZIP file and click **Install Now**
4. Click **Activate Plugin**

### Option 2: Clone Repository (For Developers)

```bash
cd wp-content/plugins/
git clone https://github.com/gregrickaby/featured-content-slider.git
cd featured-content-slider
```

Then activate the plugin through the **Plugins** menu in WordPress.

> **Note:** The `build/` folder is included in the repository, so you don't need to run build commands unless you're modifying the source code.

## Features

- ✅ **Carousel** - Powered by Swiper.js with smooth animations
- ✅ **Image Upload** - WordPress Media Library integration
- ✅ **Optional Links** - Make slides clickable with custom URLs
- ✅ **Smart Scheduling** - Set start and end dates for each slide
- ✅ **Auto-Play** - Slides advance automatically every 5 seconds
- ✅ **Manual Controls** - Previous/Next buttons and pagination dots
- ✅ **Pause on Hover** - User-friendly interaction
- ✅ **Fully Responsive** - Works perfectly on all devices
- ✅ **Touch Support** - Swipe gestures on mobile and tablets
- ✅ **SEO Friendly** - Server-side rendering for better performance

## Development Setup

If you want to modify the plugin source code:

```bash
npm install
npm run build
npx wp-env start
```

Then access WordPress at http://localhost:8888 (admin/password)

See [DEVELOPMENT.md](DEVELOPMENT.md) for complete documentation.

## Usage

### Adding the Block

1. Edit any post or page
2. Click the **+** button to add a block
3. Search for **"Featured Content Slider"**
4. Click to insert the block

### Configuring Slides

For each slide you can set:

- **Image** - Upload from WordPress Media Library
- **Link (Optional)** - URL where the slide should link
- **Start Date (Optional)** - When the slide should start showing
- **End Date (Optional)** - When the slide should stop showing

### Scheduling Examples

**Always show a slide:**

- Leave both start and end dates empty

**Show only during a campaign:**

- Start Date: `2025-12-01 00:00`
- End Date: `2025-12-31 23:59`

**Show from a specific date forward:**

- Start Date: `2025-12-01 00:00`
- End Date: (leave empty)

**Show until a specific date:**

- Start Date: (leave empty)
- End Date: `2025-12-31 23:59`

## How It Works

### Automatic Filtering

The plugin automatically filters slides based on the current date/time:

- Slides outside their date range won't display
- If no slides are active, the slider won't render at all
- Filtering happens server-side for better performance

### Auto-Play Behavior

- Slides advance every **5 seconds**
- Pauses when user hovers over the slider
- Resumes when mouse leaves
- Manual navigation resets the auto-play timer

### Navigation

Users can control the slider with:

- **Arrow Buttons** - Previous/Next on sides
- **Pagination Dots** - Click any dot to jump to that slide
- **Swipe Gestures** - Touch and drag on mobile devices
- **Keyboard** - Arrow keys for accessibility

## Customization

### Change Auto-Play Delay

Edit `src/featured-content-slider/view.js`:

```javascript
autoplay: {
  delay: 5000, // Change to desired milliseconds
}
```

### Change Transition Speed

```javascript
speed: 800, // Change to desired milliseconds
```

### Styling

- **Frontend styles:** `src/featured-content-slider/style.scss`
- **Editor styles:** `src/featured-content-slider/editor.scss`

After editing, run `npm run build`.

## Requirements

- WordPress 6.3 or higher
- PHP 8.0 or higher
- Node.js 18+ (for development)
- Docker Desktop (for wp-env local development)

## Development

See [DEVELOPMENT.md](DEVELOPMENT.md) for:

- Local environment setup
- Available commands
- File structure
- Architecture details
- Debugging tips

## Built With

- [WordPress Block Editor](https://developer.wordpress.org/block-editor/)
- [@wordpress/scripts](https://www.npmjs.com/package/@wordpress/scripts) - Official build tooling
- [Swiper.js](https://swiperjs.com/) - Professional carousel library
- React (via @wordpress/element)
- SCSS for styling

## License

GPL-2.0-or-later

## Support

For issues, questions, or contributions:

1. Check the [DEVELOPMENT.md](DEVELOPMENT.md) guide
2. Review WordPress Block Editor documentation
3. Check Swiper.js documentation

## Credits

Created with [@wordpress/create-block](https://www.npmjs.com/package/@wordpress/create-block)
