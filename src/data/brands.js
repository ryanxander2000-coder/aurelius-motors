export const brands = [
  {
    name: 'Porsche',
    slug: 'porsche',
    logoUrl: '/brand-logos/porsche.png',
    logoAlt: 'Porsche crest mark',
    descriptor: 'Precision, with a pulse.',
    introduction:
      'A marque shaped by a singular belief in performance. Explore five fictional examples, from everyday sports cars to purposeful grand tourers.',
  },
  {
    name: 'BMW',
    slug: 'bmw',
    logoUrl: '/brand-logos/bmw.png',
    logoAlt: 'BMW roundel',
    descriptor: 'The pleasure is the point.',
    introduction:
      'Performance and poise, thoughtfully brought together. This sample collection spans BMW saloons, coupes and SUVs.',
  },
  {
    name: 'Mercedes-Benz',
    slug: 'mercedes-benz',
    logoUrl: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Mercedes-Benz_Star_2022.svg',
    logoSource: 'https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Star_2022.svg',
    logoAlt: 'Mercedes-Benz three-pointed star',
    descriptor: 'An enduring sense of occasion.',
    introduction:
      'A study in confident design and considered comfort. The fictional selection includes Mercedes-Benz and Mercedes-AMG models.',
  },
  {
    name: 'Range Rover',
    slug: 'range-rover',
    logoUrl: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Range_Rover.svg',
    logoSource: 'https://commons.wikimedia.org/wiki/File:Range_Rover.svg',
    logoAlt: 'Range Rover wordmark',
    descriptor: 'Capability, composed.',
    introduction:
      'A distinctive blend of considered design and all-terrain character, represented here by five fictional model examples.',
  },
  {
    name: 'Lamborghini',
    slug: 'lamborghini',
    logoUrl: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Lamborghini_-_logo_wordmark%2Bpayoff_%28Italy%2C_1963-%29.svg',
    logoSource: 'https://commons.wikimedia.org/wiki/File:Lamborghini_logo.svg',
    logoAlt: 'Lamborghini wordmark',
    descriptor: 'Made to move the senses.',
    introduction:
      'Unmistakable form and vivid performance define this Italian marque. Explore five fictional examples across its V10, V12 and SUV lines.',
  },
  {
    name: 'Audi',
    slug: 'audi',
    logoUrl: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Audi-Logo_2016.svg',
    logoSource: 'https://commons.wikimedia.org/wiki/File:Audi-Logo_2016.svg',
    logoAlt: 'Audi four rings',
    descriptor: 'Progress, in every detail.',
    introduction:
      'A distinctive approach to modern performance, design and technology, expressed across five fictional Audi examples.',
  },
  {
    name: 'Lexus',
    slug: 'lexus',
    logoUrl: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Lexus_Logo.svg',
    logoSource: 'https://commons.wikimedia.org/wiki/File:Lexus_Logo.svg',
    logoAlt: 'Lexus L emblem',
    descriptor: 'Craft, quietly confident.',
    introduction:
      'A thoughtful expression of craftsmanship, contemporary grand touring and hybrid engineering across five fictional models.',
  },
  {
    name: 'Chevrolet',
    slug: 'chevrolet',
    logoUrl: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Chevrolet.svg',
    logoSource: 'https://commons.wikimedia.org/wiki/File:Chevrolet.svg',
    logoAlt: 'Chevrolet bowtie',
    descriptor: 'A spirit that stays with you.',
    introduction:
      'An American performance lineage with an unmistakable character, from classic coupes to modern sports cars and utility vehicles.',
  },
  {
    name: 'Jaguar',
    slug: 'jaguar',
    logoUrl: '/brand-logos/jaguar.png',
    logoAlt: 'Jaguar leaper and wordmark',
    descriptor: 'Performance, with presence.',
    introduction:
      'A distinctive marque with a long relationship to performance and design, represented by five fictional examples.',
  },
  {
    name: 'Toyota',
    slug: 'toyota',
    logoUrl: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Toyota_Logo.svg',
    logoSource: 'https://commons.wikimedia.org/wiki/File:Toyota_Logo.svg',
    logoAlt: 'Toyota emblem',
    descriptor: 'Engineering, enduring.',
    introduction:
      'A globally recognised approach to thoughtful engineering, from hybrid saloons to focused GR performance models.',
  },
]

export function getBrandBySlug(slug) {
  return brands.find((brand) => brand.slug === slug)
}
