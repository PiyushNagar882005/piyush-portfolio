'use client'

import { useMemo } from 'react'
import Particles from '@tsparticles/react'
import type { ISourceOptions } from '@tsparticles/engine'

export default function ParticlesBg() {
  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: {
        enable: false,
      },

      background: {
        color: {
          value: 'transparent',
        },
      },

      particles: {
        number: {
          value: 45,
          density: {
            enable: true,
            area: 900,
          },
        },

        color: {
          value: ['#a855f7', '#6366f1', '#ec4899'],
        },

        links: {
          enable: true,
          distance: 140,
          color: '#7c3aed',
          opacity: 0.18,
          width: 1,
        },

        move: {
          enable: true,
          speed: 0.6,
          direction: 'none',
          outModes: {
            default: 'out',
          },
        },

        opacity: {
          value: 0.45,
        },

        size: {
          value: {
            min: 1,
            max: 3,
          },
        },
      },

      detectRetina: true,
    }),
    []
  )

  return (
    <div className="absolute inset-0 pointer-events-none">
      <Particles
        id="tsparticles"
        options={options}
        className="w-full h-full"
      />
    </div>
  )
}