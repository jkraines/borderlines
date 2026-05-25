import { useEffect, useRef, useState } from 'react'

const WORLD_MAP = [
  '                                                                                ',
  '        .......    ...      ......   .       ...    ..    ......                ',
  '      ........... .....   ........  ..    ......  .....  .......  ..           ',
  '     ............. .....  ......... ...  ....... ....... ........ ...          ',
  '    .............. ......  ........ ..............  .............. ...  .....   ',
  '    .............. .......  .................... .  .............. ...  ......  ',
  '    ...............  ............. ............. .. ...............  .. ......  ',
  '     ..............  ............ ............  .. ...............  .  ......  ',
  '      .............  ...........  ...........   .  ..............      .....   ',
  '       ............   ..........  .........        .............       ....    ',
  '        ...........    .........   .......         ............         ...    ',
  '          .........    ........     ......          ..........           ..    ',
  '           ........     .......      .....           .........                 ',
  '            .......      ......       ....           .........                 ',
  '             ......       .....        ...            .......                  ',
  '              .....        ....         ..             ......                  ',
  '               ....         ...          .              .....                  ',
  '                ...          ..                          ....                  ',
  '                 ..           .                           ...                  ',
  '                  .                                        ..                  ',
  '                                                            .                  ',
  '                                                                               ',
]

const LAND_CHARS = ['.', '#', '@', '%', '&', '*', '+', 'o', 'x', 'O']
const OCEAN_CHARS = [' ', '~', '`', ' ', ' ', ' ', ' ']

const COLS = 80
const ROWS = 22

// Rough lat/lon to ASCII map: land = true if that cell is land
// Built from the map above
function buildLandMap() {
  const land = []
  for (let r = 0; r < ROWS; r++) {
    land.push([])
    const row = WORLD_MAP[r] || ''
    for (let c = 0; c < COLS; c++) {
      land[r].push(row[c] !== ' ' && row[c] !== undefined)
    }
  }
  return land
}

const LAND_MAP = buildLandMap()

function randomChar(isLand, tick, r, c) {
  const phase = (tick + r * 3 + c * 7) % 60
  if (isLand) {
    const idx = Math.floor((Math.sin((tick + r + c) * 0.15) + 1) * 2.5) % LAND_CHARS.length
    return LAND_CHARS[idx]
  } else {
    if (phase < 4) return '~'
    if (phase < 6) return '`'
    return ' '
  }
}

function buildFrame(tick) {
  return LAND_MAP.map((row, r) =>
    row.map((isLand, c) => randomChar(isLand, tick, r, c)).join('')
  )
}

export default function App() {
  const [frame, setFrame] = useState(() => buildFrame(0))
  const tickRef = useRef(0)

  useEffect(() => {
    const id = setInterval(() => {
      tickRef.current += 1
      setFrame(buildFrame(tickRef.current))
    }, 120)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{
      background: '#0a0a0f',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'monospace',
    }}>
      <h1 style={{
        color: '#4af',
        letterSpacing: '0.3em',
        marginBottom: '1.5rem',
        fontSize: '1.4rem',
        textTransform: 'uppercase',
        textShadow: '0 0 12px #4af',
      }}>
        borderlines
      </h1>
      <pre style={{
        color: '#3d9',
        fontSize: '0.72rem',
        lineHeight: '1.3',
        textShadow: '0 0 6px #3d9',
        background: '#050510',
        padding: '1.5rem 2rem',
        borderRadius: '6px',
        border: '1px solid #1a3a2a',
        userSelect: 'none',
      }}>
        {frame.join('\n')}
      </pre>
      <p style={{ color: '#335', marginTop: '1rem', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
        EARTH · LIVE VIEW
      </p>
    </div>
  )
}
