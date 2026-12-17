// Customer reviews shown on the home page. Real ones only, copied word for word from the
// practice's Google profile (read 17.12.2026: 5.0 stars, 27 reviews). Never write one yourself.
// Authors are shortened to first name + initial. Texts stay in the language they were written in.
// Show 3–5, more if there are good ones. Publishing them still needs the practice's OK.
export interface Review { author: string; text: string; rating: number; source?: string }

export const reviews: Review[] = [
  {
    author: 'Leonie V.',
    text: 'Ich gehe regelmässig zu Albina zur Massage und bin jedes Mal sehr zufrieden. Sie ist sehr kompetent und merkt genau, wo Verspannungen sitzen und was der Körper gerade braucht. Man merkt sofort, dass sie viel Erfahrung hat und genau weiss, was sie tut. Dazu ist Albina sehr sympathisch und schafft eine angenehme Atmosphäre, in der man sich direkt wohlfühlt. Absolut empfehlenswert!',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'N. B.',
    text: 'Ich bin absolut begeistert! Eine super Therapeutin mit viel Einfühlungsvermögen und grosser Fachkompetenz. Die Massage war unglaublich wohltuend und genau auf meine Beschwerden abgestimmt. Ich habe mich von Anfang an wohl und bestens aufgehoben gefühlt. Ich kann es nur weiterempfehlen.',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Paulina K.',
    text: 'Albina is an incredibly good specialist. She ensures that every need is met. Her passion for her work is evident in every session. Albina creates a pleasant atmosphere that immediately puts you at ease. She has a great sense of when to engage in conversation and when to allow you to relax in silence, which makes the experience even more enjoyable. I highly recommend Albina to anyone looking for a top-notch massage experience.',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Sandra O.',
    text: 'She is amazing! And the practice space is very calming. I initially went for lymph drainage after hip surgery but I will keep going for preventative effects.',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Nataly H.',
    text: 'she was really nice and make a very good massage',
    rating: 5,
    source: 'Google',
  },
];
