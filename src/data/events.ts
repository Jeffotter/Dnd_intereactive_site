import type { CampaignEvent } from '../types/campaign';

export const events: CampaignEvent[] = [
  {
    id: 'banquet-of-deceit',
    title: 'The Banquet of Deceit',
    date: '14th of Uktar, 485 DR',
    session: 1,
    type: 'story',
    locationId: 'bhaals-rest',
    characters: ['all'],
    summary: 'The party attended the summons of Lord Faro at the Hallowed Hall. Amidst a tense feast with Drog chieftains, the food and wine were spiked. Despite the adventurers\' resilience, the potent magical toxin took hold, and darkness took them.',
    imageUrl: `${import.meta.env.BASE_URL}events/Thefeast.png`
  },
  {
    id: 'dungeon-awakening',
    title: 'Awakening in the Dark',
    date: '15th of Uktar, 485 DR',
    session: 1,
    type: 'discovery',
    locationId: 'bhaals-rest',
    characters: ['all'],
    summary: 'The party awoke in the damp cells beneath the monastery, stripped of gear. They were contacted by Sorin Blackthorn, a fellow captive and rogue, who picked the locks and proposed a temporary alliance to survive the escape.'
  },
  {
    id: 'rescue-tristan',
    title: 'The Fallen Baron',
    date: '15th of Uktar, 485 DR',
    session: 1,
    type: 'discovery',
    locationId: 'bhaals-rest',
    characters: ['all'],
    summary: 'Deep in the lowest isolation cells, the party discovered Baron Tristan Darksbane. The former lord was emaciated, weak, and barely lucid. They freed him, resolving to carry him to safety.',
    imageUrl: `${import.meta.env.BASE_URL}events/rescue.png`
  },
  {
    id: 'jailbreak-combat',
    title: 'The Jailer and the Blade',
    date: '15th of Uktar, 485 DR',
    session: 1,
    type: 'combat',
    locationId: 'bhaals-rest',
    characters: ['all'],
    summary: 'The escape was blocked by a massive Drog barbarian jailer. A brutal skirmish ensued in which one party member was knocked unconscious. Upon the jailer\'s defeat, Ironbark claimed the "Ruby Blood Dagger," an evil weapon pulsing with a thirst for violence.'
  },
  {
    id: 'cavern-escape',
    title: 'Flight Through the Caverns',
    date: '15th of Uktar, 485 DR',
    session: 1,
    type: 'travel',
    locationId: 'bhaals-rest',
    characters: ['all'],
    summary: 'With the alarm raised above, the party fled through the natural limestone caverns beneath the monastery foundations, navigating the dark tunnels while supporting the weakened Baron.'
  },
  {
    id: 'arrival-safe-house',
    title: 'Sunrise at the Safe House',
    date: '15th of Uktar, 485 DR',
    session: 1,
    type: 'story',
    locationId: 'bhaals-rest',
    characters: ['all'],
    summary: 'Exhausted and battered, the party emerged into a hidden cellar in town just as the sun began to peek over the horizon. Tristan Darksbane is safe but frail. Ironbark has begun to attune to the Ruby Dagger, and the weapon\'s dark influence is already whispering.'
  }
];

