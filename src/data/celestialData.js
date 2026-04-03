export const AU = 10;

export const celestialData = {
  sun: {
    name: 'Sun',
    type: 'Star',
    radius: 2,
    color: 0xffcc00,
    emissive: 0xffaa00,
    description: 'The star at the center of our Solar System. It is a nearly perfect ball of hot plasma, heated to incandescence by nuclear fusion reactions in its core.',
    facts: {
      'Diameter': '1,392,700 km',
      'Surface Temp': '5,500°C',
      'Age': '4.6 billion yrs',
      'Mass': '99.86% of system'
    }
  },
  planets: [
    {
      name: 'Mercury',
      type: 'Terrestrial Planet',
      radius: 0.3,
      orbitRadius: AU * 0.39,
      orbitSpeed: 4.15,
      color: 0xaaaaaa,
      tilt: 0.034,
      description: 'The smallest planet in our solar system and closest to the Sun. Mercury is only slightly larger than Earth\'s Moon.',
      facts: {
        'Diameter': '4,879 km',
        'Distance': '57.9M km',
        'Day Length': '59 Earth days',
        'Year Length': '88 Earth days'
      },
      moons: []
    },
    {
      name: 'Venus',
      type: 'Terrestrial Planet',
      radius: 0.5,
      orbitRadius: AU * 0.72,
      orbitSpeed: 1.62,
      color: 0xe8cda0,
      tilt: 177.4 * Math.PI / 180,
      description: 'Often called Earth\'s twin because of their similar size. Venus has a thick, toxic atmosphere that traps heat.',
      facts: {
        'Diameter': '12,104 km',
        'Distance': '108.2M km',
        'Day Length': '243 Earth days',
        'Year Length': '225 Earth days'
      },
      moons: []
    },
    {
      name: 'Earth',
      type: 'Terrestrial Planet',
      radius: 0.55,
      orbitRadius: AU * 1.0,
      orbitSpeed: 1.0,
      color: 0x4488ff,
      tilt: 23.4 * Math.PI / 180,
      description: 'Our home planet — the only known place in the universe to harbor life. About 71% of Earth\'s surface is water.',
      facts: {
        'Diameter': '12,742 km',
        'Distance': '149.6M km',
        'Day Length': '24 hours',
        'Year Length': '365.25 days'
      },
      moons: [
        {
          name: 'Moon',
          radius: 0.15,
          orbitRadius: 1.2,
          orbitSpeed: 13.37,
          color: 0xcccccc
        }
      ]
    },
    {
      name: 'Mars',
      type: 'Terrestrial Planet',
      radius: 0.4,
      orbitRadius: AU * 1.52,
      orbitSpeed: 0.53,
      color: 0xcc4422,
      tilt: 25.2 * Math.PI / 180,
      description: 'The Red Planet — dust, iron oxide, and other minerals give it a reddish appearance. Home to Olympus Mons, the largest volcano.',
      facts: {
        'Diameter': '6,779 km',
        'Distance': '227.9M km',
        'Day Length': '24.6 hours',
        'Year Length': '687 Earth days'
      },
      moons: [
        {
          name: 'Phobos',
          radius: 0.06,
          orbitRadius: 0.7,
          orbitSpeed: 20,
          color: 0x998877
        },
        {
          name: 'Deimos',
          radius: 0.04,
          orbitRadius: 1.0,
          orbitSpeed: 12,
          color: 0x887766
        }
      ]
    },
    {
      name: 'Jupiter',
      type: 'Gas Giant',
      radius: 1.4,
      orbitRadius: AU * 5.2,
      orbitSpeed: 0.084,
      color: 0xd4a574,
      tilt: 3.1 * Math.PI / 180,
      description: 'The largest planet in our solar system. Jupiter\'s Great Red Spot is a storm bigger than Earth that has raged for centuries.',
      facts: {
        'Diameter': '139,820 km',
        'Distance': '778.5M km',
        'Day Length': '9.9 hours',
        'Year Length': '11.9 Earth yrs'
      },
      moons: [
        {
          name: 'Io',
          radius: 0.12,
          orbitRadius: 2.2,
          orbitSpeed: 17.3,
          color: 0xddcc44
        },
        {
          name: 'Europa',
          radius: 0.11,
          orbitRadius: 2.7,
          orbitSpeed: 8.65,
          color: 0xaabbcc
        },
        {
          name: 'Ganymede',
          radius: 0.14,
          orbitRadius: 3.3,
          orbitSpeed: 3.55,
          color: 0x998877
        },
        {
          name: 'Callisto',
          radius: 0.13,
          orbitRadius: 4.0,
          orbitSpeed: 1.47,
          color: 0x665544
        }
      ]
    },
    {
      name: 'Saturn',
      type: 'Gas Giant',
      radius: 1.2,
      orbitRadius: AU * 9.54,
      orbitSpeed: 0.034,
      color: 0xe8d5a3,
      tilt: 26.7 * Math.PI / 180,
      hasRings: true,
      ringInner: 1.6,
      ringOuter: 2.5,
      ringColor: 0xc8b080,
      description: 'Famous for its stunning ring system made of ice and rock particles. Saturn is the least dense planet — it would float in water.',
      facts: {
        'Diameter': '116,460 km',
        'Distance': '1.43B km',
        'Day Length': '10.7 hours',
        'Year Length': '29.5 Earth yrs'
      },
      moons: [
        {
          name: 'Titan',
          radius: 0.14,
          orbitRadius: 3.0,
          orbitSpeed: 3.06,
          color: 0xddaa55
        },
        {
          name: 'Enceladus',
          radius: 0.06,
          orbitRadius: 2.0,
          orbitSpeed: 12,
          color: 0xeeeeff
        }
      ]
    },
    {
      name: 'Uranus',
      type: 'Ice Giant',
      radius: 0.8,
      orbitRadius: AU * 19.2,
      orbitSpeed: 0.012,
      color: 0x88ccdd,
      tilt: 97.8 * Math.PI / 180,
      description: 'An ice giant that rotates on its side. Uranus has a blue-green color from methane in its atmosphere.',
      facts: {
        'Diameter': '50,724 km',
        'Distance': '2.87B km',
        'Day Length': '17.2 hours',
        'Year Length': '84 Earth yrs'
      },
      moons: [
        {
          name: 'Titania',
          radius: 0.07,
          orbitRadius: 1.5,
          orbitSpeed: 6.5,
          color: 0xbbbbbb
        },
        {
          name: 'Oberon',
          radius: 0.07,
          orbitRadius: 1.9,
          orbitSpeed: 4.2,
          color: 0x999999
        }
      ]
    },
    {
      name: 'Neptune',
      type: 'Ice Giant',
      radius: 0.75,
      orbitRadius: AU * 30.1,
      orbitSpeed: 0.006,
      color: 0x3355ff,
      tilt: 28.3 * Math.PI / 180,
      description: 'The most distant planet from the Sun. Neptune has the strongest winds in the solar system, reaching 2,100 km/h.',
      facts: {
        'Diameter': '49,244 km',
        'Distance': '4.5B km',
        'Day Length': '16.1 hours',
        'Year Length': '165 Earth yrs'
      },
      moons: [
        {
          name: 'Triton',
          radius: 0.09,
          orbitRadius: 1.5,
          orbitSpeed: -5.88,
          color: 0xaabbdd
        }
      ]
    }
  ],
  dwarfPlanets: [
    {
      name: 'Pluto',
      type: 'Dwarf Planet',
      radius: 0.35,
      orbitRadius: AU * 39.5,
      orbitSpeed: 0.004,
      color: 0xc4a882,
      inclination: 17.16,
      eccentricity: 0.2488,
      description: 'The largest known dwarf planet in the solar system. Pluto has a heart-shaped glacier of nitrogen ice and a thin atmosphere that freezes and falls as snow when it moves farther from the Sun.',
      facts: {
        'Diameter': '2,377 km',
        'Distance': '5.9B km',
        'Day Length': '6.4 Earth days',
        'Year Length': '248 Earth yrs',
        'Moons': '5'
      },
      moons: [
        {
          name: 'Charon',
          radius: 0.12,
          orbitRadius: 0.8,
          orbitSpeed: 5.5,
          color: 0x999999
        },
        {
          name: 'Nix',
          radius: 0.04,
          orbitRadius: 1.2,
          orbitSpeed: 3.0,
          color: 0xbbbbbb
        },
        {
          name: 'Hydra',
          radius: 0.04,
          orbitRadius: 1.5,
          orbitSpeed: 2.0,
          color: 0xaaaaaa
        }
      ]
    },
    {
      name: 'Haumea',
      type: 'Dwarf Planet',
      radius: 0.25,
      orbitRadius: AU * 43.1,
      orbitSpeed: 0.003,
      color: 0xd4c4b4,
      inclination: 28.19,
      description: 'An egg-shaped dwarf planet that rotates once every 4 hours — one of the fastest-spinning objects in the solar system. It has a ring system and two known moons.',
      facts: {
        'Diameter': '~1,600 km',
        'Distance': '6.45B km',
        'Day Length': '3.9 hours',
        'Year Length': '284 Earth yrs',
        'Moons': '2'
      },
      moons: [
        {
          name: "Hi'iaka",
          radius: 0.05,
          orbitRadius: 0.8,
          orbitSpeed: 4.0,
          color: 0xcccccc
        },
        {
          name: 'Namaka',
          radius: 0.03,
          orbitRadius: 0.5,
          orbitSpeed: 7.0,
          color: 0xbbbbbb
        }
      ]
    },
    {
      name: 'Makemake',
      type: 'Dwarf Planet',
      radius: 0.22,
      orbitRadius: AU * 45.8,
      orbitSpeed: 0.0025,
      color: 0xcc8866,
      inclination: 28.96,
      description: 'One of the largest Kuiper Belt objects with a reddish-brown surface covered in methane and ethane ice. It has no significant atmosphere despite being close to Pluto in size.',
      facts: {
        'Diameter': '~1,430 km',
        'Distance': '6.85B km',
        'Day Length': '22.8 hours',
        'Year Length': '306 Earth yrs',
        'Moons': '1'
      },
      moons: [
        {
          name: 'MK2',
          radius: 0.03,
          orbitRadius: 0.5,
          orbitSpeed: 5.0,
          color: 0x888888
        }
      ]
    },
    {
      name: 'Eris',
      type: 'Dwarf Planet',
      radius: 0.32,
      orbitRadius: AU * 68.0,
      orbitSpeed: 0.0015,
      color: 0xeeeeee,
      inclination: 44.04,
      description: 'The most massive known dwarf planet, 27% more massive than Pluto. Its discovery in 2005 led to the reclassification of Pluto and the creation of the "dwarf planet" category.',
      facts: {
        'Diameter': '2,326 km',
        'Distance': '10.1B km',
        'Day Length': '25.9 hours',
        'Year Length': '558 Earth yrs',
        'Moons': '1'
      },
      moons: [
        {
          name: 'Dysnomia',
          radius: 0.04,
          orbitRadius: 0.6,
          orbitSpeed: 3.5,
          color: 0x999999
        }
      ]
    }
  ]
};
