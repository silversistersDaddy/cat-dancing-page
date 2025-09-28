import catSvg from '../assets/images/cat.svg'
import AnimationControls from './AnimationControls'
import { useAnimation } from '../hooks/useAnimation'
import '../styles/animations.css'

function DancingCat() {
  const {
    isDancing,
    animationSpeed,
    isAutoMode,
    toggleDancing,
    changeSpeed,
    toggleAutoMode
  } = useAnimation()

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isDancing ? 'dancing' : ''}`}
        style={{
          '--animation-speed': animationSpeed
        }}
      >
        <img
          src={catSvg}
          alt="Dancing Cat"
          className="cat-image"
        />
      </div>

      <AnimationControls
        isDancing={isDancing}
        animationSpeed={animationSpeed}
        isAutoMode={isAutoMode}
        onToggleDancing={toggleDancing}
        onSpeedChange={changeSpeed}
        onToggleAutoMode={toggleAutoMode}
      />

      <div className="dance-status">
        {isDancing ? (
          <p className="status-text dancing">
            🎵 고양이가 신나게 춤추고 있어요! 🎵
            {isAutoMode && <span className="auto-indicator"> (자동모드)</span>}
          </p>
        ) : (
          <p className="status-text idle">
            😴 고양이가 휴식 중이에요
            {isAutoMode && <span className="auto-indicator"> (자동모드)</span>}
          </p>
        )}
      </div>
    </div>
  )
}

export default DancingCat