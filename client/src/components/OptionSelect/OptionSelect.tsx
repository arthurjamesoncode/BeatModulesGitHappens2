import { useState } from "react";
import { PixelButton } from "@pxlkit/ui-kit";
import "./OptionSelect.css";

type OptionDetails = { animation_path?: string; label: string };
type OptionChoice = string | OptionDetails;

export interface OptionSelectProps {
	prompt: string;
	idle_animation_path?: string;
	options?: OptionChoice[];
	onSelect?: (option: string, index: number) => void;
}

export default function OptionSelect({
	prompt,
	idle_animation_path,
	options = [],
	onSelect,
}: OptionSelectProps) {
	const buttons: OptionDetails[] = Array.from({ length: 4 }, (_, index) => {
		const option = options[index];
		if (typeof option === "string") {
			return { label: option };
		}
		return option ?? { label: `Option ${index + 1}` };
	});
	const [hoveredOptionIndex, setHoveredOptionIndex] = useState<number | null>(
		null,
	);
	const animationPath =
		hoveredOptionIndex === null
			? idle_animation_path
			: buttons[hoveredOptionIndex]?.animation_path ?? idle_animation_path;

	return (
		<section className="option-select" aria-label="Choose an option">
			<div className="option-select-card">
				<header className="option-select-header">
					{animationPath && (
						<img className="option-animation" src={animationPath} alt="" />
					)}
					<div>
						<span className="option-select-kicker">Choose a feeling</span>
						<h1 className="prompt-text">{prompt}</h1>
					</div>
				</header>
				<div
					className="options-container"
					onMouseLeave={() => setHoveredOptionIndex(null)}
					onBlur={(event) => {
						if (
							!(event.relatedTarget instanceof Node) ||
							!event.currentTarget.contains(event.relatedTarget)
						) {
							setHoveredOptionIndex(null);
						}
					}}
				>
					{buttons.map((option, index) => (
						<PixelButton
							key={index}
							type="button"
							onClick={() => onSelect?.(option.label, index)}
							onMouseEnter={() => setHoveredOptionIndex(index)}
							onFocus={() => setHoveredOptionIndex(index)}
							tone="gold"
							variant="soft"
						>
							{option.label}
						</PixelButton>
					))}
				</div>
			</div>
		</section>
	);
}
