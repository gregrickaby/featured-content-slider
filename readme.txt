=== Featured Content Slider ===
Contributors:      gregrickaby
Tags:              block, carousel, slider, swiper, gutenberg, scheduling
Requires at least: 6.7
Tested up to:      6.8
Requires PHP:      8.0
Stable tag:        0.1.0
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html

A Gutenberg block for creating responsive carousels with date-based scheduling and auto-play.

== Description ==

Featured Content Slider is a professional carousel block perfect for showcasing featured content, promotions, and marketing campaigns.

= Features =

* **Carousel** - Powered by Swiper.js with smooth animations
* **Image Upload** - WordPress Media Library integration
* **Optional Links** - Make slides clickable with custom URLs
* **Smart Scheduling** - Set start and end dates for each slide
* **Auto-Play** - Slides advance automatically every 5 seconds
* **Manual Controls** - Previous/Next buttons and pagination dots
* **Pause on Hover** - User-friendly interaction
* **Fully Responsive** - Works perfectly on all devices
* **Touch Support** - Swipe gestures on mobile and tablets
* **SEO Friendly** - Server-side rendering for better performance

= How It Works =

The plugin automatically filters slides based on the current date/time. Slides outside their date range won't display. If no slides are active, the slider won't render at all. Filtering happens server-side for better performance.

= Auto-Play Behavior =

* Slides advance every 5 seconds
* Pauses when user hovers over the slider
* Resumes when mouse leaves
* Manual navigation resets the auto-play timer

= Navigation Options =

Users can control the slider with:

* **Arrow Buttons** - Previous/Next on sides
* **Pagination Dots** - Click any dot to jump to that slide
* **Swipe Gestures** - Touch and drag on mobile devices
* **Keyboard** - Arrow keys for accessibility

== Installation ==

= Option 1: Download and Install (Recommended for Users) =

1. Download the latest release from GitHub or click Code → Download ZIP
2. In WordPress admin, go to Plugins → Add New → Upload Plugin
3. Choose the downloaded ZIP file and click Install Now
4. Click Activate Plugin

= Option 2: Clone Repository (For Developers) =

1. Navigate to your WordPress plugins directory: `cd wp-content/plugins/`
2. Clone the repository: `git clone https://github.com/gregrickaby/featured-content-slider.git`
3. Navigate to the plugin folder: `cd featured-content-slider`
4. Activate the plugin through the Plugins menu in WordPress

Note: The `build/` folder is included in the repository, so you don't need to run build commands unless you're modifying the source code.

== Frequently Asked Questions ==

= How do I add a slide? =

1. Insert the Featured Content Slider block in the editor
2. Use the "Add Slide" button in the block settings sidebar
3. Upload an image from the Media Library
4. Optionally add a link URL and schedule dates

= How does scheduling work? =

Each slide can have optional start and end dates. The plugin automatically shows/hides slides based on the current date:

* Leave both dates empty to always show a slide
* Set both dates to show only during a specific period
* Set only start date to show from that date forward
* Set only end date to show until that date

= Can I change the auto-play speed? =

Yes! Edit `src/featured-content-slider/view.js` and change the `delay` value (in milliseconds), then run `npm run build`.

= How do I customize the styling? =

Edit the SCSS files in `src/featured-content-slider/`:
* `style.scss` - Frontend and editor styles
* `editor.scss` - Editor-only styles

After editing, run `npm run build`.

= What are the minimum requirements? =

* WordPress 6.7 or higher
* PHP 8.0 or higher
* Node.js 18+ (for development only)

== Screenshots ==

1. Block editor with sidebar controls for managing slides
2. Frontend carousel with navigation arrows and pagination dots
3. Date scheduling interface for slide visibility control

== Changelog ==

= 0.1.0 =
* Initial release
* Swiper.js 12.0.3 integration
* Date-based scheduling
* Auto-play with pause on hover
* Responsive design (16:9 aspect ratio)
* Touch/swipe support
* Accessibility features (keyboard navigation, focus states)
* Server-side rendering for SEO

== Upgrade Notice ==

= 0.1.0 =
Initial release of Featured Content Slider.
