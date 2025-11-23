/**
 * Frontend JavaScript for the Featured Content Slider.
 * Initializes Swiper carousel with auto-play and navigation.
 */

import Swiper from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

/**
 * Initialize all sliders on the page
 */
function initializeSliders() {
	const sliders = document.querySelectorAll(".featured-content-slider");

	sliders.forEach((sliderElement) => {
		const slideCount = sliderElement.querySelectorAll(".swiper-slide").length;

		// Only initialize Swiper if there are slides
		if (slideCount === 0) {
			return;
		}

		// Configuration for Swiper
		const config = {
			modules: [Navigation, Pagination, Autoplay],
			loop: slideCount > 1,
			slidesPerView: 1,
			autoplay:
				slideCount > 1
					? {
							delay: 5000,
							disableOnInteraction: false,
							pauseOnMouseEnter: true,
					  }
					: false,
			speed: 800,
			effect: "slide",
			navigation:
				slideCount > 1
					? {
							nextEl: sliderElement.querySelector(".swiper-button-next"),
							prevEl: sliderElement.querySelector(".swiper-button-prev"),
					  }
					: false,
			pagination:
				slideCount > 1
					? {
							el: sliderElement.querySelector(".swiper-pagination"),
							clickable: true,
							dynamicBullets: true,
					  }
					: false,
		};

		// Initialize Swiper with error handling
		try {
			new Swiper(sliderElement, config);
		} catch (error) {
			console.error("Failed to initialize Featured Content Slider:", error);
		}
	});
}

// Initialize on DOM ready
if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initializeSliders);
} else {
	initializeSliders();
}
