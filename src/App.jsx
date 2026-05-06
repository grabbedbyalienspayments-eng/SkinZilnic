import React, { useState, useEffect } from 'react'
import { ROUTINES, DAYS, DAYS_SHORT } from './routines.js'
import { getDateKey, getDayLog, toggleStep, getStreak } from './storage.js'
import StepList from './StepList.jsx'
import History from './History.jsx'

function getTodayIndex() {
  return new Date().getDay() // 0=Sun...6=Sat
}

function getWeekDates() {
  const today = new Date()
  const dow = today.getDay()
  // week starts Monday
  const monday = new Date(today)
  monday.setDate(today.getDate() - ((dow + 6) % 7))
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return d
  })
}

export default function App() {
  const todayDow = getTodayIndex()
  const todayKey = getDateKey(new Date())

  const [selectedDow, setSelectedDow] = useState(todayDow)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [dayLog, setDayLog] = useState(getDayLog(getDateKey(new Date())))
  const [streak, setStreak] = useState(getStreak())
  const [showHistory, setShowHistory] = useState(false)
  const [period, setPeriod] = useState(() => new Date().getHours() < 14 ? 'am' : 'pm')

  const weekDates = getWeekDates()
  const routine = ROUTINES[selectedDow]
  const selectedDateKey = getDateKey(selectedDate)

  const steps = period === 'am' ? routine.am : routine.pm
  const done = dayLog[period] || {}

  function handleDayClick(i, date) {
    const dow = date.getDay()
    setSelectedDow(dow)
    setSelectedDate(date)
    setDayLog(getDayLog(getDateKey(date)))
  }

  function handleToggle(stepId) {
    const updated = toggleStep(selectedDateKey, period, stepId)
    setDayLog({ ...updated })
    setStreak(getStreak())
  }

  const amSteps = routine.am
  const pmSteps = routine.pm
  const amDone = Object.values(dayLog.am || {}).filter(Boolean).length
  const pmDone = Object.values(dayLog.pm || {}).filter(Boolean).length
  const amPct = amSteps.length ? Math.round((amDone / amSteps.length) * 100) : 0
  const pmPct = pmSteps.length ? Math.round((pmDone / pmSteps.length) * 100) : 0

  const tagColors = {
    am: { bg: '#fdf0e8', color: '#a8451a' },
    pm: { bg: '#e8eff8', color: '#2d5a8a' },
    success: { bg: '#e8f4ec', color: '#2d6b42' },
    derma: { bg: '#f5e8f0', color: '#7a3060' },
  }
  const tagStyle = tagColors[routine.tagColor] || tagColors.am

  const isToday = selectedDateKey === todayKey

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <div style={{
        padding: '20px 20px 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'
      }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 400, letterSpacing: '-0.5px' }}>
            Skincare
          </h1>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
            {new Date().toLocaleDateString('ro-RO', { weekday: 'long', day: 'numeric', month: 'long' })}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {streak > 0 && (
            <div style={{
              fontSize: 13, fontWeight: 500,
              color: 'var(--warm-dark)',
              display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <span style={{ fontSize: 16 }}>🔥</span> {streak}z
            </div>
          )}
          <button
            onClick={() => setShowHistory(true)}
            style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--surface-alt)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 17,
            }}
          >
            📋
          </button>
        </div>
      </div>

      {/* Week strip */}
      <div style={{
        display: 'flex', gap: 4, padding: '16px 20px 0',
        overflowX: 'auto',
      }}>
        {weekDates.map((date, i) => {
          const dow = date.getDay()
          const isSelected = getDateKey(date) === selectedDateKey
          const isT = getDateKey(date) === todayKey
          const dayLog_ = getDayLog(getDateKey(date))
          const amD = Object.values(dayLog_.am || {}).filter(Boolean).length
          const pmD = Object.values(dayLog_.pm || {}).filter(Boolean).length
          const hasActivity = amD + pmD > 0

          // show Mon-Sun order: Mon=index 0
          const dayLabels = ['Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm', 'Dum']
          const label = dayLabels[i]

          return (
            <button
              key={i}
              onClick={() => handleDayClick(i, date)}
              style={{
                flex: '0 0 auto',
                width: 44, height: 64,
                borderRadius: 10,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 4,
                background: isSelected ? 'var(--warm)' : isT ? 'var(--surface-alt)' : 'transparent',
                border: isT && !isSelected ? '1.5px solid var(--warm)' : '1.5px solid transparent',
                cursor: 'pointer',
              }}
            >
              <div style={{
                fontSize: 10, fontWeight: 500,
                color: isSelected ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)',
                textTransform: 'uppercase', letterSpacing: '0.05em'
              }}>{label}</div>
              <div style={{
                fontSize: 15, fontWeight: 500,
                color: isSelected ? 'white' : isT ? 'var(--warm-dark)' : 'var(--text)',
              }}>{date.getDate()}</div>
              {hasActivity && (
                <div style={{
                  width: 5, height: 5, borderRadius: '50%',
                  background: isSelected ? 'rgba(255,255,255,0.7)' : 'var(--warm)',
                }} />
              )}
            </button>
          )
        })}
      </div>

      {/* Day tag + note */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '5px 12px', borderRadius: 20,
          background: tagStyle.bg, color: tagStyle.color,
          fontSize: 12, fontWeight: 500,
        }}>
          <span>{routine.label}</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span>{routine.tag}</span>
        </div>
        {routine.note && (
          <div style={{
            fontSize: 12, color: 'var(--text-muted)',
            marginTop: 8, lineHeight: 1.5,
            background: 'var(--surface-alt)',
            borderRadius: 8, padding: '8px 12px',
          }}>
            {routine.note}
          </div>
        )}
      </div>

      {/* AM/PM toggle */}
      <div style={{ padding: '16px 20px 0', display: 'flex', gap: 8 }}>
        <button
          onClick={() => setPeriod('am')}
          style={{
            flex: 1, padding: '10px 0', borderRadius: 10,
            background: period === 'am' ? 'var(--am)' : 'var(--surface-alt)',
            color: period === 'am' ? 'white' : 'var(--text-muted)',
            fontSize: 13, fontWeight: 500,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
          }}
        >
          <span>☀️ Dimineață</span>
          <span style={{ fontSize: 11, opacity: 0.8 }}>{amDone}/{amSteps.length} pași</span>
        </button>
        <button
          onClick={() => setPeriod('pm')}
          style={{
            flex: 1, padding: '10px 0', borderRadius: 10,
            background: period === 'pm' ? 'var(--pm)' : 'var(--surface-alt)',
            color: period === 'pm' ? 'white' : 'var(--text-muted)',
            fontSize: 13, fontWeight: 500,
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
          }}
        >
          <span>🌙 Seară</span>
          <span style={{ fontSize: 11, opacity: 0.8 }}>{pmDone}/{pmSteps.length} pași</span>
        </button>
      </div>

      {/* Progress bar */}
      <div style={{ padding: '12px 20px 0' }}>
        <div style={{ height: 4, borderRadius: 4, background: 'var(--surface-alt)', overflow: 'hidden' }}>
          <div style={{
            width: `${period === 'am' ? amPct : pmPct}%`,
            height: '100%',
            background: period === 'am' ? 'var(--am)' : 'var(--pm)',
            borderRadius: 4,
            transition: 'width 0.3s ease',
          }} />
        </div>
      </div>

      {/* Steps */}
      <div style={{
        flex: 1,
        margin: '12px 20px 20px',
        background: 'var(--surface)',
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border)',
        padding: '4px 16px',
      }}>
        <StepList
          steps={steps}
          done={done}
          onToggle={handleToggle}
          period={period}
        />
      </div>

      {/* Completion message */}
      {(period === 'am' ? amPct : pmPct) === 100 && (
        <div style={{
          margin: '-8px 20px 16px',
          padding: '12px 16px',
          background: '#e8f4ec',
          borderRadius: 10,
          fontSize: 13,
          color: 'var(--success)',
          fontWeight: 500,
          textAlign: 'center',
        }}>
          ✓ {period === 'am' ? 'Rutina de dimineață' : 'Rutina de seară'} completă!
        </div>
      )}

      {showHistory && <History onClose={() => setShowHistory(false)} />}
    </div>
  )
}
