/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from "@wordpress/i18n";

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	useBlockProps,
	MediaUpload,
	MediaUploadCheck,
	InspectorControls,
} from "@wordpress/block-editor";
import {
	Button,
	PanelBody,
	TextControl,
	DateTimePicker,
} from "@wordpress/components";

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import "./editor.scss";

/**
 * Edit component for Featured Content Slider block.
 * Displays a frontend-like preview with sidebar controls.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @param {Object} props - Component props.
 * @param {Object} props.attributes - Block attributes.
 * @param {Array} props.attributes.slides - Array of slide objects.
 * @param {Function} props.setAttributes - Function to update block attributes.
 * @return {JSX.Element} The edit component.
 */
export default function Edit({ attributes, setAttributes }) {
	const { slides = [] } = attributes;

	/**
	 * Adds a new slide to the slider.
	 */
	const addSlide = () => {
		const newSlides = [
			...slides,
			{
				id: Date.now() + Math.random(),
				imageUrl: "",
				imageId: null,
				imageAlt: "",
				link: "",
				startDate: "",
				endDate: "",
			},
		];
		setAttributes({ slides: newSlides });
	};

	/**
	 * Removes a slide at the specified index.
	 *
	 * @param {number} index - Index of slide to remove.
	 */
	const removeSlide = (index) => {
		const newSlides = slides.filter((_, i) => i !== index);
		setAttributes({ slides: newSlides });
	};

	/**
	 * Updates a specific field of a slide.
	 *
	 * @param {number} index - Index of slide to update.
	 * @param {string} field - Field name to update.
	 * @param {*} value - New value for the field.
	 */
	const updateSlide = (index, field, value) => {
		const newSlides = [...slides];
		newSlides[index][field] = value;
		setAttributes({ slides: newSlides });
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={__("Featured Content Slider", "featured-content-slider")}
					initialOpen={true}
				>
					<p className="sidebar-description">
						{__(
							"Configure your featured content slides. Each slide can have an image, link, and scheduling dates.",
							"featured-content-slider",
						)}
					</p>

					<Button isPrimary onClick={addSlide} className="full-width-button">
						{__("+Add Slide", "featured-content-slider")}
					</Button>

					{slides.map((slide, index) => (
						<PanelBody
							key={slide.id || index}
							title={`${__("Slide", "featured-content-slider")} ${index + 1}`}
							initialOpen={false}
						>
							<MediaUploadCheck>
								<MediaUpload
									onSelect={(media) => {
										updateSlide(index, "imageUrl", media.url);
										updateSlide(index, "imageId", media.id);
										updateSlide(index, "imageAlt", media.alt || "");
									}}
									allowedTypes={["image"]}
									value={slide.imageId}
									render={({ open }) => (
										<div className="sidebar-image-upload">
											{slide.imageUrl ? (
												<>
													<img
														src={slide.imageUrl}
														alt={slide.imageAlt}
														className="sidebar-image-preview"
													/>
													<Button
														isSecondary
														onClick={open}
														className="full-width-button-secondary"
													>
														{__("Change Image", "featured-content-slider")}
													</Button>
												</>
											) : (
												<Button
													isPrimary
													onClick={open}
													className="full-width-button"
												>
													{__("Select Image", "featured-content-slider")}
												</Button>
											)}
										</div>
									)}
								/>
							</MediaUploadCheck>

							{slide.imageUrl && (
								<TextControl
									label={__("Image Alt Text", "featured-content-slider")}
									value={slide.imageAlt}
									onChange={(value) => updateSlide(index, "imageAlt", value)}
									help={__(
										"Describe the image for accessibility and SEO.",
										"featured-content-slider",
									)}
								/>
							)}

							<TextControl
								label={__("Link URL (optional)", "featured-content-slider")}
								value={slide.link}
								onChange={(value) => updateSlide(index, "link", value)}
								type="url"
								placeholder="https://example.com"
								help={__(
									"Enter a valid URL starting with http:// or https://",
									"featured-content-slider",
								)}
							/>

							<div className="sidebar-date-field">
								<label className="sidebar-date-label">
									{__("Start Date (optional)", "featured-content-slider")}
								</label>
								<DateTimePicker
									currentDate={slide.startDate}
									onChange={(value) => {
										updateSlide(index, "startDate", value);
										// Validate: if end date exists and is before new start date, show warning
										if (
											slide.endDate &&
											value &&
											new Date(value) > new Date(slide.endDate)
										) {
											// Clear end date if it's before start date
											updateSlide(index, "endDate", "");
										}
									}}
								/>
							</div>

							<div className="sidebar-date-field">
								<label className="sidebar-date-label">
									{__("End Date (optional)", "featured-content-slider")}
								</label>
								<DateTimePicker
									currentDate={slide.endDate}
									onChange={(value) => updateSlide(index, "endDate", value)}
									is12Hour={false}
								/>
								{slide.startDate &&
									slide.endDate &&
									new Date(slide.endDate) < new Date(slide.startDate) && (
										<p className="date-validation-warning">
											{__(
												"⚠️ End date should be after start date",
												"featured-content-slider",
											)}
										</p>
									)}
							</div>

							<Button
								isDestructive
								onClick={() => removeSlide(index)}
								className="full-width-button-destructive"
							>
								{__("Remove Slide", "featured-content-slider")}
							</Button>
						</PanelBody>
					))}
				</PanelBody>
			</InspectorControls>

			<div {...useBlockProps()}>
				{slides.length === 0 ? (
					<div className="featured-content-slider-editor-empty">
						<div className="empty-state">
							<p className="empty-message">
								{__(
									"No slides yet. Use the sidebar to add your first slide.",
									"featured-content-slider",
								)}
							</p>
							<Button isPrimary onClick={addSlide}>
								{__("+Add Slide", "featured-content-slider")}
							</Button>
						</div>
					</div>
				) : (
					<div className="featured-content-slider-wrapper editor-preview">
						<div className="featured-content-slider-editor-preview">
							{slides.map((slide, index) => (
								<div
									key={slide.id || index}
									className={`slide-preview ${index === 0 ? "active" : ""}`}
								>
									{slide.imageUrl ? (
										<img
											src={slide.imageUrl}
											alt={slide.imageAlt || ""}
											className="slide-image"
										/>
									) : (
										<div className="slide-placeholder">
											<p>
												{__("No image selected", "featured-content-slider")}
											</p>
										</div>
									)}
								</div>
							))}
							<div className="editor-navigation-hint">
								<span>
									{__(
										"Preview: Navigation controls will appear on the frontend",
										"featured-content-slider",
									)}
								</span>
								<span className="slide-count">
									{slides.length}{" "}
									{slides.length === 1
										? __("slide", "featured-content-slider")
										: __("slides", "featured-content-slider")}
								</span>
							</div>
						</div>
					</div>
				)}
			</div>
		</>
	);
}
