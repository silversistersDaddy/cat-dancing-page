function AnimationControls({
  isDancing,
  animationSpeed,
  isAutoMode,
  onToggleDancing,
  onSpeedChange,
  onToggleAutoMode
}) {
  const speedOptions = [
    { value: 0.5, label: '🐌 느리게' },
    { value: 1, label: '🐱 보통' },
    { value: 1.5, label: '🚀 빠르게' },
    { value: 2, label: '⚡ 매우 빠르게' }
  ]

  return (
    <div className="animation-controls">
      <div className="main-control">
        <button
          className={`main-dance-button ${isDancing ? 'stop' : 'start'}`}
          onClick={onToggleDancing}
          aria-label={isDancing ? 'Stop dancing' : 'Start dancing'}
        >
          {isDancing ? '🛑 멈추기' : '💃 춤추기'}
        </button>
      </div>

      <div className="speed-controls">
        <label className="speed-label">애니메이션 속도:</label>
        <div className="speed-buttons">
          {speedOptions.map((option) => (
            <button
              key={option.value}
              className={`speed-button ${animationSpeed === option.value ? 'active' : ''}`}
              onClick={() => onSpeedChange(option.value)}
              aria-label={`Set speed to ${option.label}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="auto-mode-control">
        <button
          className={`auto-button ${isAutoMode ? 'active' : ''}`}
          onClick={onToggleAutoMode}
          aria-label={isAutoMode ? 'Disable auto mode' : 'Enable auto mode'}
        >
          {isAutoMode ? '🔄 자동모드 켜짐' : '⏯️ 자동모드 끄기'}
        </button>
      </div>

      <div className="keyboard-hints">
        <p className="hint">💡 키보드 단축키:</p>
        <p className="hint-detail">스페이스바: 춤추기/멈추기 | A: 자동모드</p>
      </div>
    </div>
  )
}

export default AnimationControls