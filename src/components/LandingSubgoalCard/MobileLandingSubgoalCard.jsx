import React, { useState } from 'react'

import Checkbox from '../Checkbox/Checkbox'

import Button from '../Button/Button'

import Progress from '../Progress/Progress'

import Icon from '../Icon/Icon'

import './MobileLandingSubgoalCard.css'



function MobileLandingSubgoalCard() {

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

  

  const completedCount = currentTasks.filter(task => completedTasks.has(task.id)).length

  const progressPercent = (completedCount / currentTasks.length) * 100

  

  return (

    <div className="mobile-landing-subgoal-card">

      {/* Header */}

      <header className="mobile-landing-subgoal-card__header">

        <div className="mobile-landing-subgoal-card__top-left">

          <div className="mobile-landing-subgoal-card__leading">

            <Checkbox 

              size="md" 

              checked={completedCount === currentTasks.length} 

              onChange={() => {}} 

            />

          </div>

          <div className="mobile-landing-subgoal-card__title-group">

            <div className="mobile-landing-subgoal-card__title-row">

              <h3 className="mobile-landing-subgoal-card__title">Change my life</h3>

            </div>

          </div>

        </div>

        <div className="mobile-landing-subgoal-card__meta">

          <button

            type="button"

            className={`mobile-landing-subgoal-card__alternative ${isAlternative ? 'mobile-landing-subgoal-card__alternative--revert' : ''} ${isButtonClicked ? 'clicked' : ''}`}

            onClick={handleAlternativeClick}

          >

            {/* Иконка из assets */}

            {isAlternative ? (

              <svg 

                width="20" 

                height="20" 

                viewBox="0 0 24 24" 

                fill="none" 

                xmlns="http://www.w3.org/2000/svg"

              >

                <path d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81V16.18C2 19.83 4.17 22 7.81 22H16.18C19.82 22 21.99 19.83 21.99 16.19V7.81C22 4.17 19.83 2 16.19 2ZM13.92 16.63H9C8.59 16.63 8.25 16.29 8.25 15.88C8.25 15.47 8.59 15.13 9 15.13H13.92C15.2 15.13 16.25 14.09 16.25 12.8C16.25 11.51 15.21 10.47 13.92 10.47H8.85L9.11 10.73C9.4 11.02 9.4 11.5 9.11 11.79C8.96 11.94 8.77 12.01 8.58 12.01C8.39 12.01 8.2 11.94 8.05 11.79L6.48 10.22C6.19 9.93 6.19 9.45 6.48 9.16L8.05 7.59C8.34 7.3 8.82 7.3 9.11 7.59C9.4 7.88 9.4 8.36 9.11 8.65L8.77 8.98H13.92C16.03 8.98 17.75 10.7 17.75 12.81C17.75 14.92 16.03 16.63 13.92 16.63Z" fill="#9CA3AF"/>

              </svg>

            ) : (

              // Иконка альтернативы с bold эффектом во время пульсации

              <Icon 

                name="convertshape-2" 

                size={20} 

                color="var(--color-green-500)"

                defaultVariant={isButtonClicked ? "linear" : "bold"}

                hoverVariant={isButtonClicked ? "bold" : "linear"}

              />

            )}

          </button>

        </div>

      </header>



      {/* Body */}

      <div className="mobile-landing-subgoal-card__body">

        <div className="mobile-landing-subgoal-card__tasks">

          {currentTasks.map((task, index) => (

            <div 

              key={task.id} 

              className="mobile-landing-subgoal-card__task"

              style={{

                animation: `slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s both`

              }}

            >

              {!isAlternative && (

                <Checkbox

                  size="sm"

                  checked={completedTasks.has(task.id)}

                  onChange={() => handleTaskToggle(task.id)}

                  className="mobile-landing-subgoal-card__task-checkbox"

                />

              )}

              <div className="mobile-landing-subgoal-card__task-content">

                <span className="mobile-landing-subgoal-card__task-label">{task.label}</span>

              </div>

            </div>

          ))}

        </div>



        <div className="mobile-landing-subgoal-card__progress">

          <Progress value={progressPercent} size="md" color="green" />

          <div className="mobile-landing-subgoal-card__progress-footer">

            <span className="mobile-landing-subgoal-card__motivation">

              {isAlternative ? 'Light version active - keep the streak alive!' : 'Stay consistent with your routine'}

            </span>

            <span className="mobile-landing-subgoal-card__percent">{Math.round(progressPercent)}%</span>

          </div>

        </div>

      </div>

    </div>

  )

}



export default MobileLandingSubgoalCard

