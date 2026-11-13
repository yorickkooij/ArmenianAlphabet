export type Letter = {
  lowercase: string
  uppercase: string
  name: string
  latin: string
  explanation?: string
}
export type Alphabet = Letter[];

export const armenianAlphabet: Alphabet = [
  { lowercase: 'ա', uppercase: 'Ա', name: 'Ayb', latin: 'a' },
  { lowercase: 'բ', uppercase: 'Բ', name: 'Ben', latin: 'b' },
  { lowercase: 'գ', uppercase: 'Գ', name: 'Gim', latin: 'g', explanation: 'Als in goal.'},
  { lowercase: 'դ', uppercase: 'Դ', name: 'Da', latin: 'd'},
  { lowercase: 'ե', uppercase: 'Ե', name: 'Yech', latin: 'e', explanation: 'Als in bed.'},
  { lowercase: 'զ', uppercase: 'Զ', name: 'Za', latin: 'z' },
  { lowercase: 'է', uppercase: 'Է', name: 'E', latin: 'ē', explanation: 'Als in zee.'},
  { lowercase: 'ը', uppercase: 'Ը', name: 'Et', latin: 'ə', explanation: 'Als in bus.' },
  { lowercase: 'թ', uppercase: 'Թ', name: 'To', latin: 'th' },
  { lowercase: 'ժ', uppercase: 'Ժ', name: 'Že', latin: 'zh' },
  { lowercase: 'ի', uppercase: 'Ի', name: 'Ini', latin: 'i' },
  { lowercase: 'լ', uppercase: 'Լ', name: 'Lyun', latin: 'l' },
  { lowercase: 'խ', uppercase: 'Խ', name: 'Xe', latin: 'x', explanation: 'Denk aan de Griekse Chi.' },
  { lowercase: 'ծ', uppercase: 'Ծ', name: 'Tsa', latin: 'ts' },
  { lowercase: 'կ', uppercase: 'Կ', name: 'Ken', latin: 'k' },
  { lowercase: 'հ', uppercase: 'Հ', name: 'Ho', latin: 'h' },
  { lowercase: 'ձ', uppercase: 'Ձ', name: 'Ja', latin: 'dz', explanation: 'Ja wordt uitgesproken als Dza' },
  { lowercase: 'ղ', uppercase: 'Ղ', name: 'Ghat', latin: 'gh', explanation: 'Tussen een r en een zachte g.'},
  { lowercase: 'ճ', uppercase: 'Ճ', name: 'Che', latin: 'tsj' },
  { lowercase: 'մ', uppercase: 'Մ', name: 'Men', latin: 'm' },
  { lowercase: 'յ', uppercase: 'Յ', name: 'Hi', latin: 'y' },
  { lowercase: 'ն', uppercase: 'Ն', name: 'Nu', latin: 'n' },
  { lowercase: 'շ', uppercase: 'Շ', name: 'Sha', latin: 'sh' },
  { lowercase: 'ո', uppercase: 'Ո', name: 'Vo', latin: 'o' },
  { lowercase: 'չ', uppercase: 'Չ', name: 'Cha', latin: 'č' },
  { lowercase: 'պ', uppercase: 'Պ', name: 'Pe', latin: 'p' },
  { lowercase: 'ջ', uppercase: 'Ջ', name: 'Je', latin: 'jh' },
  { lowercase: 'ռ', uppercase: 'Ռ', name: 'Ra', latin: 'rr', explanation: 'Gerolde r.' },
  { lowercase: 'ս', uppercase: 'Ս', name: 'Seh', latin: 's' },
  { lowercase: 'վ', uppercase: 'Վ', name: 'Vev', latin: 'v' },
  { lowercase: 'տ', uppercase: 'Տ', name: 'Tyun', latin: 't' },
  { lowercase: 'ր', uppercase: 'Ր', name: 'Re', latin: 'r' },
  { lowercase: 'ց', uppercase: 'Ց', name: 'Ts\'o', latin: 'tsh' },
  { lowercase: 'ւ', uppercase: 'Ւ', name: 'Hyun', latin: 'w' },
  { lowercase: 'ու', uppercase: 'Ու', name: 'U', latin: 'u', explanation: 'Letterlijk "Vo" + "Hyun"' },
  { lowercase: 'փ', uppercase: 'Փ', name: 'Piwr', latin: 'ph' },
  { lowercase: 'ք', uppercase: 'Ք', name: 'Keh', latin: 'kh' },
  { lowercase: 'օ', uppercase: 'Օ', name: 'O', latin: 'ō' },
  { lowercase: 'ֆ', uppercase: 'Ֆ', name: 'Fe', latin: 'f' },
  { lowercase: 'և', uppercase: 'և', name: 'Yew', latin: 'ew' },
]
// Fisher-Yates on a copy: every order is equally likely and the input is untouched.
export function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
