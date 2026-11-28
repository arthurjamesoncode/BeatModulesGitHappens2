import backgroundImg from './assets/background.png';
import angryAnimation from './assets/animations/angry.gif';
import anxiousAnimation from './assets/animations/anixious.gif';
import embarrassedAnimation from './assets/animations/embarrassed.gif';
import overwhelmedAnimation from './assets/animations/overwhelmed.gif';
import idleAnimation from './assets/animations/idle.gif';
import OptionSelect from './components/OptionSelect/OptionSelect';
import Scenario, { type ScenarioKey } from './components/Scenario/Scenario';
import { useState } from 'react';
import './App.css';

function App() {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioKey | null>(null);
  const animations: Record<ScenarioKey, string> = {
    Anxious: anxiousAnimation,
    Overwhelmed: overwhelmedAnimation,
    Angry: angryAnimation,
    Embarrassed: embarrassedAnimation,
  };

  return (
    <div id='viewport'>
      <img className={'background'} src={backgroundImg} alt='Background' />
      {selectedScenario ? (
        <Scenario
          scenario={selectedScenario}
          animationPath={animations[selectedScenario]}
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
