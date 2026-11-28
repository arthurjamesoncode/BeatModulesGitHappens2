import "./ProgressHud.css";

interface ProgressHudProps {
	totalXp: number;
}

export default function ProgressHud({ totalXp }: ProgressHudProps) {
	const level = Math.floor(totalXp / 100) + 1;
	const levelProgress = totalXp % 100;

	return (
		<aside className="progress-hud" aria-label={`Level ${level}, ${totalXp} total XP`}>
			<div className="progress-hud-heading">
				<span className="level-badge">Level {level}</span>
				<span className="xp-total">{totalXp} XP</span>
			</div>
			<div
				className="xp-track"
				role="progressbar"
				aria-label="Progress to next level"
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={levelProgress}
			>
				<span style={{ width: `${levelProgress}%` }} />
			</div>
			<span className="xp-next-level">{levelProgress}/100 XP to next level</span>
		</aside>
	);
}
