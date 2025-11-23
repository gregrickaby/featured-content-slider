<?php
// This file is generated. Do not modify it manually.
return array(
	'featured-content-slider' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'gregrickaby/featured-content-slider',
		'version' => '1.0.0',
		'title' => 'Featured Content Slider',
		'category' => 'media',
		'icon' => 'images-alt2',
		'description' => 'A Gutenberg block for creating responsive carousels with date-based scheduling and auto-play.',
		'keywords' => array(
			'slider',
			'carousel',
			'featured',
			'promotion',
			'schedule',
			'banner',
			'hero',
			'image',
			'slideshow'
		),
		'example' => array(
			'attributes' => array(
				'slides' => array(
					array(
						'id' => 1,
						'imageUrl' => 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280&h=720&fit=crop',
						'imageAlt' => 'Mountain landscape at sunrise',
						'link' => '',
						'startDate' => '',
						'endDate' => ''
					),
					array(
						'id' => 2,
						'imageUrl' => 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1280&h=720&fit=crop',
						'imageAlt' => 'Forest path in autumn',
						'link' => '',
						'startDate' => '',
						'endDate' => ''
					),
					array(
						'id' => 3,
						'imageUrl' => 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1280&h=720&fit=crop',
						'imageAlt' => 'Ocean sunset view',
						'link' => '',
						'startDate' => '',
						'endDate' => ''
					)
				)
			)
		),
		'attributes' => array(
			'slides' => array(
				'type' => 'array',
				'default' => array(
					
				),
				'items' => array(
					'type' => 'object',
					'properties' => array(
						'id' => array(
							'type' => 'number'
						),
						'imageUrl' => array(
							'type' => 'string'
						),
						'imageId' => array(
							'type' => 'number'
						),
						'imageAlt' => array(
							'type' => 'string'
						),
						'link' => array(
							'type' => 'string'
						),
						'startDate' => array(
							'type' => 'string'
						),
						'endDate' => array(
							'type' => 'string'
						)
					)
				)
			),
			'align' => array(
				'type' => 'string'
			)
		),
		'supports' => array(
			'html' => false,
			'align' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => false
			)
		),
		'textdomain' => 'featured-content-slider',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScript' => 'file:./view.js',
		'viewStyle' => 'file:./view.css'
	)
);
