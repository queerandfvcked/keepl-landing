import React, { useState } from 'react'
import Checkbox from '../../Checkbox/Checkbox'
import Button from '../../Button/Button'
import Progress from '../../Progress/Progress'
import Icon from '../../Icon/Icon'
import './LandingSubgoalCard.css'

function LandingSubgoalCard() {
  const [isAlternative, setIsAlternative] = useState(false)
  const [completedTasks, setCompletedTasks] = useState(new Set())
  const [isButtonClicked, setIsButtonClicked] = useState(false)
  
  // Исходные задачи (3 таска)
  const regularTasks = [
    { id: 1, label: 'Stop procrastinating' },
    { id: 2, label: 'Do the full daily plan' },
    { id: 3, label: 'Build discipline' }
  ]
  
  // Альтернативная задача (1 таск)
  const alternativeTask = { id: 'alt', label: 'Start using Keepl' }
  
  const currentTasks = isAlternative ? [alternativeTask] : regularTasks
  
  const handleAlternativeClick = () => {
    setIsAlternative(!isAlternative)
    setCompletedTasks(new Set()) // Сбрасываем прогресс при переключении
    setIsButtonClicked(true) // Останавливаем пульсацию после клика
  }
  
  const handleTaskToggle = (taskId) => {
    setCompletedTasks(prev => {
      const newSet = new Set(prev)
      if (newSet.has(taskId)) {
        newSet.delete(taskId)
      } else {
        newSet.add(taskId)
      }
      return newSet
    })
  }
  
  const handleMainCheckboxToggle = () => {
    if (completedCount === currentTasks.length) {
      // Если все выполнены, сбрасываем все
      setCompletedTasks(new Set())
    } else {
      // Если не все выполнены, отмечаем все
      setCompletedTasks(new Set(currentTasks.map(task => task.id)))
    }
  }
  
  const completedCount = currentTasks.filter(task => completedTasks.has(task.id)).length
  const progressPercent = (completedCount / currentTasks.length) * 100
  
  return (
    <div className="landing-subgoal-card">
      {/* Header */}
      <header className="landing-subgoal-card__header">
        <div className="landing-subgoal-card__top-left">
          <div className="landing-subgoal-card__leading">
            <Checkbox 
              size="md" 
              checked={completedCount === currentTasks.length} 
              onChange={handleMainCheckboxToggle}
            />
          </div>
          <div className="landing-subgoal-card__title-group">
            <div className="landing-subgoal-card__title-row">
              <h3 className="landing-subgoal-card__title">Change my life</h3>
            </div>
          </div>
        </div>
        <div className="landing-subgoal-card__meta">
          <Button
            label={isAlternative ? "Revert to original" : "Do lighter alternative"}
            size="sm"
            color={isAlternative ? "blue" : "green"}
            onClick={handleAlternativeClick}
            className={`landing-subgoal-card__alternative-button ${isButtonClicked ? 'clicked' : ''}`}
          />
        </div>
      </header>

      {/* Body */}
      <div className="landing-subgoal-card__body">
        <div className="landing-subgoal-card__tasks">
          {currentTasks.map((task, index) => (
            <div 
              key={task.id} 
              className="landing-subgoal-card__task"
              style={{
                animation: `slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s both`
              }}
            >
              {!isAlternative && (
                <Checkbox
                  size="sm"
                  checked={completedTasks.has(task.id)}
                  onChange={() => handleTaskToggle(task.id)}
                  className="landing-subgoal-card__task-checkbox"
                />
              )}
              <div className="landing-subgoal-card__task-content">
                <span className="landing-subgoal-card__task-label">{task.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="landing-subgoal-card__progress">
          <Progress value={progressPercent} size="md" color="green" />
          <div className="landing-subgoal-card__progress-footer">
            <span className="landing-subgoal-card__motivation">
              {isAlternative ? 'Light version active - keep the streak alive!' : 'Stay consistent with your routine'}
            </span>
            <span className="landing-subgoal-card__percent">{Math.round(progressPercent)}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingSubgoalCard
