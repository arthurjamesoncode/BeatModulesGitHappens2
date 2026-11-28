import { useCallback, useEffect, useState } from 'react';
import backgroundImg from './assets/background.png';
import angryAnimation from './assets/animations/angry.gif';
import anxiousAnimation from './assets/animations/anixious.gif';
import embarrassedAnimation from './assets/animations/embarrassed.gif';
import overwhelmedAnimation from './assets/animations/overwhelmed.gif';
import idleAnimation from './assets/animations/idle.gif';
import OptionSelect from './components/OptionSelect/OptionSelect';
import ProgressHud from './components/ProgressHud/ProgressHud';
import Scenario, { type ScenarioKey } from './components/Scenario/Scenario';
import './App.css';

const animations: Record<ScenarioKey, string> = {
  Anxious: anxiousAnimation,
  Overwhelmed: overwhelmedAnimation,
  Angry: angryAnimation,
  Embarrassed: embarrassedAnimation,
};

function isScenarioKey(value: string): value is ScenarioKey {
  return value === 'Anxious'
    || value === 'Overwhelmed'
    || value === 'Angry'
    || value === 'Embarrassed';
}

function App() {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioKey | null>(null);
  const [totalXp, setTotalXp] = useState(() => {
    const storedXp = Number(window.localStorage.getItem('wellbeing-xp'));
    return Number.isSafeInteger(storedXp) && storedXp >= 0 ? storedXp : 0;
  });
  const [completedScenarios, setCompletedScenarios] = useState<ScenarioKey[]>(() => {
    const storedScenarios = window.localStorage.getItem('wellbeing-completed') ?? '';
    return storedScenarios.split(',').filter(isScenarioKey);
  });

  useEffect(() => {
    window.localStorage.setItem('wellbeing-xp', String(totalXp));
  }, [totalXp]);

  useEffect(() => {
    window.localStorage.setItem('wellbeing-completed', completedScenarios.join(','));
  }, [completedScenarios]);

  const awardXp = useCallback((amount: number) => {
    setTotalXp((currentXp) => currentXp + amount);
  }, []);

  const completeScenario = useCallback((scenario: ScenarioKey) => {
    if (completedScenarios.includes(scenario)) return;
    setCompletedScenarios((completed) => [...completed, scenario]);
    awardXp(20);
  }, [awardXp, completedScenarios]);

  return (
    <div id='viewport'>
      <img className={'background'} src={backgroundImg} alt='Background' />
      <ProgressHud totalXp={totalXp} />
      {selectedScenario ? (
        <Scenario
          scenario={selectedScenario}
          animationPath={animations[selectedScenario]}
          isScenarioComplete={completedScenarios.includes(selectedScenario)}
          onEarnXp={awardXp}
          onComplete={completeScenario}
          onBack={() => setSelectedScenario(null)}
        />
      ) : (
        <OptionSelect
          prompt={'How are we feeling today?'}
          options={[
            { animation_path: anxiousAnimation, label: 'Anxious' },
            {
              animation_path: overwhelmedAnimation,
              label: 'Overwhelmed',
            },
            { animation_path: angryAnimation, label: 'Angry' },
            {
              animation_path: embarrassedAnimation,
              label: 'Embarrassed',
            },
          ]}
          idle_animation_path={idleAnimation}
          onSelect={(option) => setSelectedScenario(option as ScenarioKey)}
        />
      )}
    </div>
  );
}

export default App;
