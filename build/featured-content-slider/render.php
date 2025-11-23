<?php
/**
 * PHP file to use when rendering the block type on the server to show on the front end.
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */

$slides = isset( $attributes['slides'] ) ? $attributes['slides'] : array();

if ( empty( $slides ) ) {
	return '';
}

// Filter slides by schedule using consistent timezone
$current_time = strtotime( current_time( 'mysql' ) );
$active_slides = array_filter(
	$slides,
	function ( $slide ) use ( $current_time ) {
		$start_date = ! empty( $slide['startDate'] ) ? strtotime( $slide['startDate'] ) : 0;
		$end_date = ! empty( $slide['endDate'] ) ? strtotime( $slide['endDate'] ) : PHP_INT_MAX;

		return $current_time >= $start_date && $current_time <= $end_date;
	}
);

// Re-index array after filtering
$active_slides = array_values( $active_slides );

if ( empty( $active_slides ) ) {
	return '';
}

$slider_id = 'slider-' . wp_unique_id();
?>

<div <?php echo get_block_wrapper_attributes( array( 'class' => 'featured-content-slider-wrapper' ) ); ?>>
	<div class="swiper featured-content-slider" id="<?php echo esc_attr( $slider_id ); ?>">
		<div class="swiper-wrapper">
			<?php foreach ( $active_slides as $slide ) : ?>
				<div class="swiper-slide">
					<?php if ( ! empty( $slide['link'] ) ) : ?>
						<a href="<?php echo esc_url( $slide['link'] ); ?>" class="slide-link">
					<?php endif; ?>

					<?php if ( ! empty( $slide['imageUrl'] ) ) : ?>
						<img
							src="<?php echo esc_url( $slide['imageUrl'] ); ?>"
							alt="<?php echo esc_attr( $slide['imageAlt'] ?? '' ); ?>"
							class="slide-image"
							loading="lazy"
						/>
					<?php endif; ?>

					<?php if ( ! empty( $slide['link'] ) ) : ?>
						</a>
					<?php endif; ?>
				</div>
			<?php endforeach; ?>
		</div>

		<?php if ( count( $active_slides ) > 1 ) : ?>
			<!-- Navigation buttons -->
			<div class="swiper-button-prev"></div>
			<div class="swiper-button-next"></div>

			<!-- Pagination -->
			<div class="swiper-pagination"></div>
		<?php endif; ?>
	</div>
</div>
