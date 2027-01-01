import { toParts } from '../utils/mathParts'

// Shows a line of maths. Text inside [ ] gets the yellow box, as in the design:
//   "2x + 3 [− 3] = 11 [− 3]"  or  "2 × [4] + 3 = 11"
function MathLine({ line }: { line: string }) {
  return (
    <div className="maths-line">
      {toParts(line).map((part, i) =>
        part.boxed ? (
          <span key={i} className="maths-line__box">{part.text}</span>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </div>
  )
}

export default MathLine
