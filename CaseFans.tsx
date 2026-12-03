import { Part } from '../Part'
import { Fan } from './Fan'

/** Lian Li UNI FAN SL Wireless LCD 120 mm — 3 front intake + 1 rear exhaust. */
export function CaseFans() {
  return (
    <>
      <Part id="fans" name="fans-front" offset={[0, 0, 2.6]}>
        {[2.15, 3.45, 4.75].map((y, i) => (
          <Fan key={i} position={[0, y, 2.45]} lcd slot={i * 2} speed={9 + i} />
        ))}
      </Part>
      <Part id="fans" name="fans-rear" offset={[0, 0, -2.6]}>
        <Fan position={[0.1, 5.3, -2.55]} lcd slot={5} speed={9} />
      </Part>
    </>
  )
}
