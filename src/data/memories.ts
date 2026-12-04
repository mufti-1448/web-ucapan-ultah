export type Memory = {
  image: string
  caption?: string
  date?: string
  description?: string
}

export const memories: Memory[] = [
  {
    image: '/memories/foto1.jpeg',
    caption: 'PKKMB Moment',
    date: '5/10/26',
    description:
      'Momen di mana semuanya mulai terasa berbeda—dan aku sadar aku ingin mengenalmu lebih jauh lagi.',
  },
  {
    image: '/memories/foto2.jpeg',
    caption: 'Tiny Audrey, Maximum Cuteness',
    description:
      'Salah satu foto sederhana yang selalu berhasil bikin aku senyum tiap kali melihat foto ini lagi.',
  },
  {
    image: '/memories/foto3.jpeg',
    caption: 'KIW KIW!!!',
    description: 'Kecantikan mu selalu terpampang digedung TULT',
  },
  {
    image: '/memories/foto4.jpeg',
    caption: 'Happy birthday pretty!!',
  },
]
