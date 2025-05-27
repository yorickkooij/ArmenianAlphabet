export type Word = {
  word: string;
  meaning: string;
}
export type WordList = {
  theme: string;
  list: Word[];
}

export const themes: WordList[] = [
  { theme: 'Animals',
    list: [
      {word: 'անձնական', meaning: 'dog'},
      {word: 'ձի', meaning: 'bird'},
      {word: 'թութակ', meaning: 'cat'},
      {word: 'առի', meaning: 'bear'},
      {word: 'լոռ', meaning: 'wolf'},
    ]
  },
  { theme: 'Colors',
    list: [
      {word: 'կարմիր', meaning: 'red'},
      {word: 'սպիտակ', meaning: 'white'},
      {word: 'կապույտ', meaning: 'blue'},
      {word: 'դեղին', meaning: 'green'},
      {word: 'դարչնագույն', meaning: 'yellow'},
    ]
  },
  { theme: 'Food',
    list: [
      {word: 'բագի', meaning: 'bread'},
      {word: 'թանաքար', meaning: 'cheese'},
      {word: 'բագիջան', meaning: 'cake'},
      {word: 'կարկանդակ', meaning: 'apple'},
      {word: 'մուրակ', meaning: 'cucumber'},
    ]
  }
]
