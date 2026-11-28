import { useCallback, useEffect, useRef, useState } from "react";
import { PixelButton } from "@pxlkit/ui-kit";
import "./Scenario.css";

export type ScenarioKey = "Anxious" | "Overwhelmed" | "Angry" | "Embarrassed";

type ScenarioStep = {
	title: string;
	body: string;
	prompt?: string;
};

interface ScenarioProps {
	scenario: ScenarioKey;
	animationPath: string;
	isScenarioComplete: boolean;
	onEarnXp: (amount: number) => void;
	onComplete: (scenario: ScenarioKey) => void;
	onBack: () => void;
}

const steps: Record<Exclude<ScenarioKey, "Anxious">, ScenarioStep[]> = {
	Overwhelmed: [
		{
			title: "Listen to how you're feeling",
			body: "Take a moment to recognise that you are not feeling good. Resist the urge to fix everything right away.",
		},
		{
			title: "Notice and name the emotion",
			body: "Try saying it out loud: \"I'm sad\", \"I'm angry\", or whatever feels closest. Naming what you feel can make it easier to understand.",
		},
		{
			title: "Find what makes sense",
			body: "Look for the understandable part. Anyone might feel sad if their friends forgot an important birthday.",
		},
		{
			title: "Check, don't assume",
			body: "Ask yourself: \"Am I getting that right?\" It is possible the situation is not as serious as it first appeared.",
		},
		{
			title: "Talk to somebody you trust",
			body: "Discuss how you feel with a trusted friend or adult. They can help you find answers and remind you that you do not have to deal with this alone.",
		},
	],
	Angry: [
		{
			title: "Pause before reacting",
			body: "Give yourself a few calm moments. Write down exactly what happened without trying to solve it yet.",
			prompt: "What happened?",
		},
		{
			title: "Name the need underneath",
			body: "Anger often protects something that matters, such as respect, fairness, safety, or being heard.",
			prompt: "What felt unfair or threatened?",
		},
		{
			title: "Choose a regulation step",
			body: "Choose one safe next step: slow breathing, taking a short walk, or writing a message you can revisit before sending.",
			prompt: "What will help me respond safely?",
		},
	],
	Embarrassed: [
		{
			title: "Place the moment in perspective",
			body: "Embarrassment can feel huge right now. Take one slow breath and remind yourself that this moment is temporary.",
		},
		{
			title: "Think one week ahead",
			body: "Ask: \"Will this still feel important in a week?\" It may already be getting smaller when you look ahead.",
		},
		{
			title: "Try a kind reminder",
			body: "You are allowed to make mistakes. Most people are more focused on their own experience than on any one awkward moment.",
		},
	],
};

function BreathingExercise({
	onBreathComplete,
	onComplete,
}: {
	onBreathComplete: () => void;
	onComplete: () => void;
}) {
	const [running, setRunning] = useState(false);
	const [phase, setPhase] = useState<"Breathe in" | "Breathe out">("Breathe in");
	const [seconds, setSeconds] = useState(5);
	const [breaths, setBreaths] = useState(0);
	const audioContext = useRef<AudioContext | null>(null);

	const playCatPurr = useCallback(() => {
		const AudioContextClass = window.AudioContext;
		const context = audioContext.current ?? new AudioContextClass();
		audioContext.current = context;
		void context.resume();

		const oscillator = context.createOscillator();
		const gain = context.createGain();
		oscillator.type = "sine";
		oscillator.frequency.setValueAtTime(62, context.currentTime);
		gain.gain.setValueAtTime(0.0001, context.currentTime);
		gain.gain.exponentialRampToValueAtTime(0.025, context.currentTime + 0.08);
		gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.9);
		oscillator.connect(gain);
		gain.connect(context.destination);
		oscillator.start();
		oscillator.stop(context.currentTime + 0.95);
	}, []);

	useEffect(() => {
		if (!running) return;

		const timer = window.setTimeout(() => {
			if (seconds > 1) {
				setSeconds(seconds - 1);
				return;
			}

			playCatPurr();
			setSeconds(5);
			if (phase === "Breathe in") {
				setPhase("Breathe out");
				return;
			}

			setPhase("Breathe in");
			const nextBreaths = breaths + 1;
			setBreaths(nextBreaths);
			onBreathComplete();
			if (nextBreaths >= 4) {
				setRunning(false);
				onComplete();
			}
		}, 1000);

		return () => window.clearTimeout(timer);
	}, [running, seconds, phase, breaths, onBreathComplete, onComplete, playCatPurr]);

	useEffect(
		() => () => {
			void audioContext.current?.close();
		},
		[],
	);

	return (
		<div className="breathing-exercise">
			<div className={`breathing-orb ${running ? "is-running" : ""} ${phase === "Breathe out" ? "is-out" : ""}`}>
				<span>{running ? seconds : breaths >= 4 ? "Done" : "Ready"}</span>
			</div>
			<h2 aria-live="polite">{running ? phase : breaths >= 4 ? "Well done" : "Breathe with the cat"}</h2>
			<p>{running ? "Follow the circle and the 5-second rhythm." : "Four slow breaths. In for 5 seconds, out for 5 seconds."}</p>
			<PixelButton
				type="button"
				tone="gold"
				variant="soft"
				onClick={() => {
					if (!running && breaths < 4) {
						setPhase(phase);
						setSeconds(5);
						setRunning(true);
						playCatPurr();
					}
				}}
			>
				{breaths >= 4 ? "Completed" : running ? phase : "Start breathing"}
			</PixelButton>
		</div>
	);
}

export default function Scenario({
	scenario,
	animationPath,
	isScenarioComplete,
	onEarnXp,
	onComplete,
	onBack,
}: ScenarioProps) {
	const [stepIndex, setStepIndex] = useState(0);
	const [journal, setJournal] = useState<Record<number, string>>({});
	const [breathingComplete, setBreathingComplete] = useState(false);
	const earnedSteps = useRef(new Set<number>());
	const isAnxious = scenario === "Anxious";
	const currentSteps = isAnxious ? [] : steps[scenario];
	const isLastStep = isAnxious ? breathingComplete : stepIndex === currentSteps.length - 1;
	const completionLabel = isScenarioComplete
		? "Finish"
		: `Complete (+${isAnxious ? 20 : 30} XP)`;
	const handleBreathingComplete = useCallback(() => setBreathingComplete(true), []);
	const handleBreathComplete = useCallback(() => {
		if (!isScenarioComplete) onEarnXp(10);
	}, [isScenarioComplete, onEarnXp]);
	const finishScenario = () => {
		if (!isAnxious && !isScenarioComplete && !earnedSteps.current.has(stepIndex)) {
			earnedSteps.current.add(stepIndex);
			onEarnXp(10);
		}
		onComplete(scenario);
		onBack();
	};
	const advanceStep = () => {
		if (!isScenarioComplete && !earnedSteps.current.has(stepIndex)) {
			earnedSteps.current.add(stepIndex);
			onEarnXp(10);
		}
		setStepIndex((index) => index + 1);
	};

	return (
		<section className="scenario" aria-live="polite">
			<div className="scenario-card">
				<header className="scenario-header">
					<img src={animationPath} alt="" className="scenario-animation" />
					<div>
						<span className="scenario-kicker">Guided scenario</span>
						<h1>{scenario}</h1>
					</div>
				</header>

				<div className="scenario-content">
					{isAnxious ? (
						<BreathingExercise
							onBreathComplete={handleBreathComplete}
							onComplete={handleBreathingComplete}
						/>
					) : (
						<>
							<div className="scenario-progress" aria-label={`Step ${stepIndex + 1} of ${currentSteps.length}`}>
								{currentSteps.map((_, index) => (
									<span key={index} className={index <= stepIndex ? "is-active" : ""} />
								))}
							</div>
							<h2>{currentSteps[stepIndex].title}</h2>
							<p className="scenario-body">{currentSteps[stepIndex].body}</p>
							{currentSteps[stepIndex].prompt && (
								<label className="journal-field">
									<span>{currentSteps[stepIndex].prompt}</span>
									<textarea
										rows={4}
										value={journal[stepIndex] ?? ""}
										onChange={(event) =>
											setJournal((values) => ({ ...values, [stepIndex]: event.target.value }))
										}
										placeholder="Write only what feels helpful..."
									/>
								</label>
							)}
						</>
					)}
				</div>

				<footer className="scenario-actions">
					<PixelButton type="button" tone="gold" variant="soft" onClick={onBack}>
						Main options
					</PixelButton>
					{!isAnxious && stepIndex > 0 && (
						<PixelButton type="button" tone="gold" variant="soft" onClick={() => setStepIndex((index) => index - 1)}>
							Previous
						</PixelButton>
					)}
					{!isAnxious && (
						isLastStep ? (
							<PixelButton type="button" tone="gold" variant="soft" onClick={finishScenario}>
								{completionLabel}
							</PixelButton>
						) : (
							<PixelButton type="button" tone="gold" variant="soft" onClick={advanceStep}>
								{isScenarioComplete ? "Next" : "Next (+10 XP)"}
							</PixelButton>
						)
					)}
					{isAnxious && breathingComplete && (
						<PixelButton type="button" tone="gold" variant="soft" onClick={finishScenario}>
							{completionLabel}
						</PixelButton>
					)}
				</footer>
			</div>
		</section>
	);
}
