export type Memory = {
  image: string
  caption: string
  date?: string
  description?: string
}

export const memories: Memory[] = [
  {
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85',
    caption: 'A little moment worth remembering.',
    date: 'A soft little memory',
  },
  {
    image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=85',
    caption: 'One of my favorite little memories.',
    date: 'A day to keep',
  },
  {
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=85',
    caption: 'Some moments deserve to stay forever.',
    date: 'Close to the heart',
  },
  {
    image: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=900&q=85',
    caption: 'And hopefully, many more to come.',
    date: 'The next little chapter',
  },
]
