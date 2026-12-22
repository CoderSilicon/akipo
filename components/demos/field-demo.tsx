'use client'

import type { DemoSpec } from '@/lib/fields'

import { Beat } from './beat'
import { Builder } from './builder'
import { Cards } from './cards'
import { Debate } from './debate'
import { Draw } from './draw'
import { Game } from './game'
import { Gates } from './gates'
import { Haiku } from './haiku'
import { LineLab } from './line-lab'
import { MoodMap } from './mood-map'
import { Orrery } from './orrery'
import { Piano } from './piano'
import { Plot } from './plot'
import { Pendulum } from './pendulum'
import { Quiz } from './quiz'
import { Thought } from './thought'
import { Timeline } from './timeline'
import { Vitals } from './vitals'
import { Voice } from './voice'

export function FieldDemo({ spec }: { spec: DemoSpec }) {
  switch (spec.kind) {
    case 'mood':
      return <MoodMap />
    case 'orrery':
      return <Orrery />
    case 'timeline':
      return <Timeline eras={spec.eras} />
    case 'line':
      return <LineLab />
    case 'draw':
      return <Draw />
    case 'beat':
      return <Beat />
    case 'pendulum':
      return <Pendulum />
    case 'gates':
      return <Gates />
    case 'quiz':
      return <Quiz questions={spec.questions} />
    case 'haiku':
      return <Haiku />
    case 'builder':
      return <Builder mode={spec.mode} sets={spec.sets} />
    case 'debate':
      return <Debate motion={spec.motion} sides={spec.sides} />
    case 'plot':
      return <Plot />
    case 'voice':
      return <Voice />
    case 'piano':
      return <Piano />
    case 'vitals':
      return <Vitals />
    case 'thought':
      return <Thought scenario={spec.scenario} options={spec.options} />
    case 'game':
      return <Game />
    case 'cards':
      return <Cards label={spec.label} cards={spec.cards} />
  }
}