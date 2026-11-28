import backgroundImg from './assets/background.png';
import angryAnimation from './assets/animations/angry.gif';
import anxiousAnimation from './assets/animations/anixious.gif';
import embarrassedAnimation from './assets/animations/embarrassed.gif';
import overwhelmedAnimation from './assets/animations/overwhelmed.gif';
import idleAnimation from './assets/animations/idle.gif';
import OptionSelect from './components/OptionSelect/OptionSelect';
import './App.css';

function App() {
  return (
    <div id='viewport'>
      <img className={'background'} src={backgroundImg} alt='Background' />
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
      />
    </div>
  );
}

export default App;
