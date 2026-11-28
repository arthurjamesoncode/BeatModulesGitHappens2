import { PixelButton } from "@pxlkit/ui-kit";
import promptBoxImg from "../../assets/prompt-box.png";
import "./OptionSelect.css";

export interface OptionSelectProps {
	prompt: string;
	options?: string[];
	onSelect?: (option: string, index: number) => void;
}

export default function OptionSelect({
	prompt,
	options = [],
	onSelect,
}: OptionSelectProps) {
	const buttons = Array.from({ length: 4 }, (_, index) =>
		options[index] ?? `Option ${index + 1}`,
	);

	return (
		<section className="option-select" aria-label="Choose an option">
			<div className="prompt-box">
				<img src={promptBoxImg} alt="Prompt Box" />
				<span className="prompt-text">{prompt}</span>
			</div>
			<div className="options-container">
				{buttons.map((option, index) => (
					<PixelButton
						key={index}
						type="button"
						onClick={() => onSelect?.(option, index)}
					>
						{option}
					</PixelButton>
				))}
			</div>
		</section>
	);
}
