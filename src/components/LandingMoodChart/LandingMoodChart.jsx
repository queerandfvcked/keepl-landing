import React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts'
import StatusEmoji from '../../../components/StatusEmoji/StatusEmoji'
import './LandingMoodChart.css'

const SCORE_TO_EMOJI = {
  5: 'smiling-face-with-sunglasses',
  4: 'relieved-face',
  3: 'neutral-face',
  2: 'disappointed-face',
  1: 'tired-face',
}

const EMOJI_BY_VALUE = Object.entries(SCORE_TO_EMOJI).reduce((acc, [score, emoji]) => {
  acc[Number(score)] = emoji
  return acc
}, {})

const MOOD_TICK_VALUES = [1, 2, 3, 4, 5]

// Demo data for the landing page chart
const DEMO_DATA = [
  { weekday: 'Mo', value: 3, emoji: 'neutral-face' },
  { weekday: 'Tu', value: 4, emoji: 'relieved-face' },
  { weekday: 'We', value: 2, emoji: 'disappointed-face' },
  { weekday: 'Th', value: 5, emoji: 'smiling-face-with-sunglasses' },
  { weekday: 'Fr', value: 4, emoji: 'relieved-face' },
  { weekday: 'Sa', value: 3, emoji: 'neutral-face' },
  { weekday: 'Su', value: 4, emoji: 'relieved-face' },
]

function LandingMoodChart() {
  const renderMoodDot = ({ cx, cy, index }) => {
    if (cx == null || cy == null) return null
    const outerRadius = 6
    const innerRadius = 4

    return (
      <g key={index} className="landing-mood-chart__dot" pointerEvents="none">
        <circle cx={cx} cy={cy} r={outerRadius} fill="#2FAF7A" />
        <circle cx={cx} cy={cy} r={innerRadius} fill="#E8FDF5" />
      </g>
    )
  }

  return (
    <div className="landing-mood-chart">
      <div className="landing-mood-chart__container">
        <ResponsiveContainer width="100%" height="100%" minWidth={200} minHeight={200}>
          <AreaChart data={DEMO_DATA} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
            <defs>
              <linearGradient id="landingMoodGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(47, 175, 122, 0.4)" />
                <stop offset="100%" stopColor="rgba(47, 175, 122, 0.02)" />
              </linearGradient>
            </defs>

            <CartesianGrid 
              vertical={true} 
              horizontal={true} 
              stroke="#25262A" 
              strokeWidth={1}
              strokeDasharray="2 2"
            />

            <XAxis
              dataKey="weekday"
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              ticks={['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']}
              interval={0}
              tick={{ fill: '#6E768D', fontSize: 14, fontFamily: 'Inter', fontWeight: 400 }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              domain={[1, 5]}
              ticks={MOOD_TICK_VALUES}
              width={64}
              tick={({ x, y, payload }) => {
                const emoji = EMOJI_BY_VALUE[payload.value]
                if (!emoji) return null
                const width = 32
                const height = 24
                const offsetX = x - width - 12
                const offsetY = y - height / 2
                return (
                  <foreignObject
                    x={offsetX}
                    y={offsetY}
                    width={width}
                    height={height}
                    className="landing-mood-chart__emoji-tick"
                    aria-hidden="true"
                  >
                    <StatusEmoji type={emoji} size="xs" />
                  </foreignObject>
                )
              }}
            />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#2FAF7A"
              strokeWidth={2}
              fill="url(#landingMoodGradient)"
              dot={renderMoodDot}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default LandingMoodChart
