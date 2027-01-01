// Splits a line of maths into parts. Text inside [ ] is "boxed" (the yellow box):
//   "2x + 3 [− 3] = 11 [− 3]" -> 2x + 3 | [− 3] | = 11 | [− 3]
export function toParts(line: string): { text: string; boxed: boolean }[] {
  return line
    .split(/(\[[^\]]*\])/)
    .filter((part) => part.trim() !== '')
    .map((part) =>
      part.startsWith('[') ? { text: part.slice(1, -1), boxed: true } : { text: part.trim(), boxed: false },
    )
}
