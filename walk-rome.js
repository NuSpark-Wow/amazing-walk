/* An Amazing Walk — ROME, ITALY */
registerWalk({
  id:'rome',
  askExample:'How did the ancient Romans build things that still stand today?',
  scene:{kind:'city', style:'rome', landmark:'colosseum', palette:['#d9a35b','#c9784a','#e3b878','#b8653f','#e8c48f'], farColor:'#c7b79d', sidewalk:'#a69a8a', trees:true, treeColor:'#4f7a3a'},
  briefing:`<b>Ciao!</b> (CHOW, "hello") Welcome to <b>Rome</b>, Italy, the "Eternal City." People have lived here for nearly 3,000 years, and ancient ruins sit right next to cafés and apartments. Watch your step on the old stone streets, and keep your eyes open!`,
  weather:['Sunny and warm, 78°F','Hot and bright, 90°F','Partly cloudy, 68°F'],
  events:[
  { id:'colosseum', type:'find', short:true, dir:'ahead', cat:'Landmark · Ancient History', emoji:'🏟️', name:'The Colosseum',
    wiki:'Colosseum', q:'colosseum rome exterior', sound:'wind',
    call:'Look ahead! A giant stone stadium… almost 2,000 years old!',
    senses:{
      see:'A huge oval stadium made of stone arches stacked in levels, with one side partly crumbled away.',
      smell:'Warm stone and dust, plus pizza from the cafés nearby.',
      hear:'Tour guides in every language, and crowds of visitors.',
      touch:'Rough, ancient stone blocks, worn smooth in places by millions of hands.',
      taste:'Not for tasting!'
    },
    learn:[
      ['How old?','It was finished in **80 AD**, almost 2,000 years ago, under Emperor **Titus**.'],
      ['Huge crowds','It held about **50,000** spectators, about as many as a big baseball stadium.'],
      ['What happened here','Crowds watched gladiator fights, animal hunts and shows.'],
      ['Shade from the sun','A giant cloth awning called the **velarium** could be pulled over the seats for shade.'],
      ['Secret underground','Beneath the floor was the **hypogeum**, tunnels and elevators that lifted animals and fighters into the arena.'],
      ['Why is it broken?','Earthquakes damaged it, and for centuries people took its stones to build other buildings.']
    ],
    wow:'Wow...Who Knew? Its real name is the Flavian Amphitheatre. It may have been nicknamed "Colosseum" for a giant statue that stood nearby.'
  },
  { id:'trevi', type:'find', short:true, dir:'right', cat:'Landmark · Culture', emoji:'⛲', name:'Trevi Fountain',
    wiki:'Trevi_Fountain', q:'trevi fountain rome', sound:'water',
    call:'Look right! Hear that rushing water? A HUGE fountain full of statues!',
    senses:{
      see:'A giant marble fountain built into the side of a palace, with a sea god riding a shell pulled by horses.',
      smell:'Cool, wet air, a nice break on a hot day.',
      hear:'Water splashing and crashing over the rocks, plus "plink, plink" as coins hit the water.',
      touch:'The water is cold, but no wading! It\'s against the rules.',
      taste:'Don\'t drink the fountain water. Look for a little drinking fountain nearby instead!'
    },
    learn:[
      ['The coin legend','Toss a coin with your right hand over your left shoulder, and legend says you\'ll return to Rome.'],
      ['Money for good','People throw in so many coins that they add up to over a million euros a year, given to a charity that helps people in need.'],
      ['Finished 1762','The fountain was completed in **1762**.'],
      ['Ancient water','Its water comes from an aqueduct first built by the ancient Romans in **19 BC**.'],
      ['The sea god','The big statue in the middle is **Oceanus**, a god of the sea.'],
      ['Say it','"Fontana di Trevi": "fohn-TAH-nah dee TREH-vee."']
    ],
    wow:'Wow...Who Knew? The Romans built aqueducts that carried water for miles using only gravity, flowing gently downhill the whole way.'
  },
  { id:'fa1', type:'false', short:true, dir:'up', call:'Look up! The sky is moving!', reveal:'It\'s a giant flock of starlings, swirling together like smoke. Rome is famous for them!' },
  { id:'gelato', type:'find', short:true, dir:'left', cat:'Food', emoji:'🍨', name:'Gelato',
    wiki:'Gelato', q:'gelato shop rome display', sound:'snap',
    call:'Look left, at that shop with colorful tubs in the window. Gelato time!',
    senses:{
      see:'Rows of creamy gelato in every color: pistachio green, chocolate brown, lemon yellow and strawberry pink.',
      smell:'Sweet cream, fresh fruit and chocolate.',
      hear:'"Cono o coppetta?" The server asks: cone or cup?',
      touch:'Smooth, silky and cold, softer than ice cream.',
      taste:'Rich and super flavorful. Pistachio is a Roman favorite!'
    },
    learn:[
      ['Gelato vs. ice cream','Gelato has less fat and less air whipped in, so it\'s thicker and denser.'],
      ['Warmer = tastier','Gelato is served a little warmer than ice cream, so you taste the flavor more.'],
      ['Spot the real stuff','Many people say good gelato shops keep it in covered metal tubs, and pistachio should be a dull green, not bright.'],
      ['Flavors','"Stracciatella" is vanilla with chocolate shavings. "Nocciola" is hazelnut.'],
      ['Say it','"Vorrei un gelato, per favore": "vor-RAY oon jeh-LAH-toh, pehr fah-VOH-reh." It means "I\'d like a gelato, please."'],
      ['Thank you','"Grazie!": "GRAHT-see-eh." It means "Thank you!"']
    ],
    wow:'Wow...Who Knew? In Italy, you can often get two or three flavors in even the smallest cup.'
  },
  { id:'cobbles', type:'find', short:true, dir:'down', cat:'City Design', emoji:'🧱', name:'Sampietrini Cobblestones',
    wiki:'Sampietrini', q:'sampietrini cobblestones rome street', sound:'snap',
    call:'Look down! The street is made of thousands of little black stone squares.',
    senses:{
      see:'A street paved with small, square dark stones, fitted together like a giant puzzle.',
      smell:'Warm stone after the sun has baked it all day.',
      hear:'Clack, clack. Scooters rattle loudly over them, and rolling suitcases are noisy too!',
      touch:'Bumpy and uneven. Wear comfy shoes!',
      taste:'Not for tasting!'
    },
    learn:[
      ['The name','"Sampietrini" means "little Saint Peters." They were first used around **St. Peter\'s Square**.'],
      ['Volcanic rock','They\'re cut from **basalt**, a hard rock that forms from cooled lava.'],
      ['Laid by hand','Workers tap each stone into sand, one by one, by hand.'],
      ['Why use them?','They\'re strong, easy to repair one piece at a time, and let rainwater soak into the ground between them.'],
      ['Ancient roads','The ancient Romans built thousands of miles of stone roads across their empire.'],
      ['All roads','The saying "All roads lead to Rome" comes from that giant road network.']
    ],
    wow:'Wow...Who Knew? Some ancient Roman roads built over 2,000 years ago are still used today.'
  },
  { id:'gladiator', type:'surprise', short:true, dir:'right', cat:'Street Smarts', emoji:'⚔️', name:'"Gladiators" Want a Photo!',
    wiki:'Gladiator', q:'costumed gladiators colosseum tourists', prefer:'serper', sound:'snap',
    call:'Look right! Men dressed as Roman gladiators are walking straight toward you…',
    easyCall:'Look right, at the costumed "gladiators" near the Colosseum. Let\'s learn about the real ones!',
    choice:{
      q:'A costumed "gladiator" puts a helmet on your head for a photo, then asks for money. What do you do?',
      options:[
        {t:'Pay whatever he asks so he goes away', ok:false, why:'Some costumed performers demand big money after a "free" photo. You don\'t have to pay for something you didn\'t agree to.'},
        {t:'Politely say "No, grazie," hand back the helmet and keep walking', ok:true, why:'Yes! A polite, firm "No, thank you" works best. If you do want a photo, agree on the price first.'},
        {t:'Argue loudly with him', ok:false, why:'Arguing rarely helps. Stay calm, say no and walk away. If there\'s trouble, find a police officer.'}
      ]
    },
    senses:{
      see:'Shiny plastic helmets, red capes and fake swords, close to real ancient ruins.',
      smell:'Sunscreen and sweat. It\'s hot in those costumes!',
      hear:'"Photo! Photo!"',
      touch:'Plastic armor, nothing like the real metal kind.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Real gladiators','Most real gladiators were enslaved people, prisoners or volunteers who trained at gladiator schools.'],
      ['Not always to the death','Fights didn\'t always end in death. Trained gladiators were valuable, and many survived.'],
      ['Sports stars','Popular gladiators were celebrities, with fans who scratched their names on walls.'],
      ['Types of fighters','Some fought with a net and trident, others with a sword and big shield.'],
      ['Street smarts','In any tourist spot, agree on a price BEFORE taking a photo with a performer.'],
      ['Say it','"No, grazie": "noh, GRAHT-see-eh." It means "No, thank you."']
    ],
    wow:'Wow...Who Knew? Scientists studying gladiator bones found clues that many ate a mostly plant-based diet of grains and beans.'
  },
  { id:'nasone', type:'find', dir:'right', cat:'City Life', emoji:'🚰', name:'Nasone Water Fountain',
    wiki:'Nasone', q:'nasone fountain rome drinking', sound:'water',
    call:'Look right. A little iron pipe that runs water all day long. Who left it on?',
    senses:{
      see:'A short iron column with a curved spout pouring a steady stream of water.',
      smell:'Fresh, cool water.',
      hear:'A constant trickle. These fountains run all the time.',
      touch:'Ice-cold water on a hot day!',
      taste:'Fresh, clean, free drinking water. Fill your bottle!'
    },
    learn:[
      ['The name','"Nasone" means "big nose," because the curved spout looks like a nose.'],
      ['The trick','Block the bottom of the spout with your finger, and water shoots up from a little hole on top, like a drinking fountain!'],
      ['Thousands of them','Rome has thousands of nasoni all over the city.'],
      ['Since the 1870s','The first ones were installed in the **1870s**.'],
      ['Why always on?','Running water stays fresh and clean in the pipes.'],
      ['Say it','"Acqua": "AH-kwah." It means "water."']
    ],
    wow:'Wow...Who Knew? Rome has more fountains than almost any other city in the world, from tiny nasoni to giant ones like Trevi.'
  },
  { id:'spqr', type:'find', dir:'down', cat:'History', emoji:'🔤', name:'SPQR Manhole Cover',
    wiki:'SPQR', q:'SPQR manhole cover rome', sound:'snap',
    call:'Look down at that metal cover in the street. Four mysterious letters: S-P-Q-R!',
    senses:{
      see:'A round iron manhole cover stamped with the letters SPQR.',
      smell:'City street, warm in the sun.',
      hear:'Clunk, as a car drives over it.',
      touch:'Hot metal on a summer day. Careful!',
      taste:'Not for tasting!'
    },
    learn:[
      ['What it means','SPQR stands for **"Senatus Populusque Romanus,"** Latin for "The Senate and People of Rome."'],
      ['Ancient motto','Ancient Roman armies carried SPQR on their banners over 2,000 years ago.'],
      ['Still used','Today Rome puts SPQR on manhole covers, buses, trash cans and city buildings.'],
      ['Latin','**Latin** was the language of ancient Rome. Italian, Spanish and French grew from it.'],
      ['Latin in English','Many English words come from Latin, like "aqua" for water (aquarium!).'],
      ['The Senate','The Roman Senate was a group of leaders who advised the government, and the U.S. Senate is named after it.']
    ],
    wow:'Wow...Who Knew? Some people joke that SPQR stands for "Sono Pazzi Questi Romani," Italian for "These Romans are crazy!"'
  },
  { id:'pantheon', type:'find', dir:'up', cat:'Architecture · Ancient History', emoji:'🏛️', name:'The Pantheon',
    wiki:'Pantheon,_Rome', q:'pantheon rome dome oculus', sound:'wind',
    call:'Look up, inside this ancient temple. There\'s a giant hole in the roof!',
    senses:{
      see:'A huge round dome with a big open circle in the center, called the **oculus**, letting in a beam of sunlight.',
      smell:'Cool, still air and old stone.',
      hear:'Quiet echoes. People whisper in here.',
      touch:'Smooth marble floors with tiny drain holes.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Nearly 1,900 years old','It was finished around **125 AD** under Emperor **Hadrian**.'],
      ['Concrete champion','It\'s still the largest dome in the world made of **unreinforced concrete** (concrete without steel bars inside).'],
      ['The oculus','The hole in the top is about **27 feet** wide and has no glass.'],
      ['When it rains','Rain falls right in! The floor is slightly curved, with drains to carry the water away.'],
      ['Lighter at the top','The Romans mixed lighter volcanic stone into the concrete higher up so the dome wouldn\'t be too heavy.'],
      ['Sun clock','The beam of light from the oculus moves across the walls during the day like a giant sundial.']
    ],
    wow:'Wow...Who Knew? The Pantheon\'s dome is exactly as tall as it is wide, so a perfect giant ball could fit inside.'
  },
  { id:'steps', type:'surprise', dir:'ahead', cat:'Culture · Rules', emoji:'🪜', name:'The Spanish Steps',
    wiki:'Spanish_Steps', q:'spanish steps rome', sound:'snap',
    call:'Look ahead! A huge, beautiful staircase… and you\'re SO tired from walking.',
    easyCall:'Look ahead at the famous Spanish Steps! Let\'s learn the rules for visiting them.',
    choice:{
      q:'Your feet hurt and you\'ve got a dripping gelato. Everyone used to sit on these steps. What do you do?',
      options:[
        {t:'Plop down on the steps and eat my gelato', ok:false, why:'Since 2019, sitting on the Spanish Steps is against the rules, and police can give fines. It protects the old marble.'},
        {t:'Walk up and down and take photos, then find a bench or café to sit and eat', ok:true, why:'Perfect! Enjoy the steps on your feet and rest nearby. Rules like this help protect history.'},
        {t:'Sit on the fountain at the bottom instead', ok:false, why:'Climbing or sitting on historic fountains is also not allowed in Rome.'}
      ]
    },
    senses:{
      see:'A wide staircase of 135 marble steps sweeping up a hill to a church with two bell towers.',
      smell:'Flowers in spring, when the steps are decorated with pink azaleas.',
      hear:'Street musicians and chatter in many languages.',
      touch:'Smooth, worn marble, polished by centuries of footsteps.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Built 1723 to 1725','The steps connect a square at the bottom to the church of **Trinità dei Monti** at the top.'],
      ['Why "Spanish"?','The square at the bottom, **Piazza di Spagna**, is named for the Spanish Embassy there.'],
      ['The boat fountain','At the bottom is the **Barcaccia**, a fountain shaped like a half-sunken boat.'],
      ['Protect the past','Rome has rules against sitting on the steps, eating on monuments and wading in fountains.'],
      ['Spring flowers','Each spring, the steps are decorated with hundreds of pots of azaleas.'],
      ['Say it','"Scalinata": "skah-lee-NAH-tah." It means "staircase."']
    ],
    wow:'Wow...Who Knew? The boat fountain may be based on a story about a boat left at that spot when the Tiber River flooded.'
  },
  { id:'cats', type:'find', dir:'down', cat:'History · Animals', emoji:'🐈', name:'The Cats of Largo Argentina',
    wiki:'Largo_di_Torre_Argentina', q:'cats largo di torre argentina ruins', sound:'leaves',
    call:'Look down into that sunken square of ruins. Are those… cats?!',
    senses:{
      see:'Ancient temple ruins below street level, with cats napping on old columns and stones.',
      smell:'Warm stone and grass growing between the ruins.',
      hear:'Traffic above and the occasional meow below.',
      touch:'Don\'t climb down. You can visit the cat shelter to meet them.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Ancient temples','This square holds the ruins of four temples from the time of the Roman Republic.'],
      ['Julius Caesar','Nearby, in a meeting hall built by Pompey, Julius Caesar was assassinated in **44 BC**.'],
      ['The Ides of March','Caesar was killed on March 15, called the **Ides of March**.'],
      ['Cat sanctuary','Volunteers care for the cats, feeding them and helping them get adopted.'],
      ['Why below the street?','Over centuries, Rome got built on top of older Rome. The ancient ground is now about 20 feet below today\'s streets.'],
      ['Rome loves cats','In Rome, free-roaming cats are considered part of the city\'s heritage.']
    ],
    wow:'Wow...Who Knew? Rome has a law that says stray cats can stay where they were born.'
  },
  { id:'vespa', type:'find', dir:'left', cat:'City Life · Design', emoji:'🛵', name:'The Vespa',
    wiki:'Vespa', q:'vespa scooter rome street', sound:'snap',
    call:'Look left! A little scooter just zipped between two cars!',
    senses:{
      see:'A rounded, shiny little scooter in mint green or cherry red, weaving through traffic.',
      smell:'A whiff of exhaust as it zips past.',
      hear:'A buzzing "bzzzzz," like a big insect.',
      touch:'Smooth, curved metal body.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Since 1946','The Vespa was first made in Italy in **1946**, after World War II.'],
      ['The name','"Vespa" means **"wasp"** in Italian, maybe because of its buzz and its shape.'],
      ['Why scooters?','Rome\'s streets are narrow and crowded, so small scooters are easier to drive and park.'],
      ['Clever design','The engine is hidden under the body to keep riders\' clothes clean.'],
      ['Made from airplane parts','Its maker, **Piaggio**, built airplanes during the war and used that know-how to design the scooter.'],
      ['Say it','"Attenzione!": "ah-ten-tsee-OH-neh." It means "Watch out!"']
    ],
    wow:'Wow...Who Knew? After starring in movies in the 1950s, the Vespa became a worldwide symbol of Italian style.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('rome', {
 "colosseum": "Why is it shaped like an oval? An oval gives everyone a good view of the arena and lets huge crowds come and go quickly through about **80 entrances**.",
 "trevi": "Why do people throw coins? It grew from ancient customs of tossing coins into water for good luck, and movies in the 1950s made the tradition world-famous.",
 "gelato": "Why is gelato so smooth? It's churned slowly so less air gets in, and it's served a little warmer, making it dense and silky.",
 "cobbles": "Why use little stones instead of blacktop? It's a centuries-old tradition, and workers can lift a few stones to fix pipes, then put them right back.",
 "gladiator": "Why did Romans watch gladiator fights? The games were huge public shows, often paid for by emperors and leaders to win the people's support.",
 "nasone": "Why does the water run all the time? Constant flow keeps the water fresh in the pipes and helps balance the pressure in the water system.",
 "spqr": "Why put SPQR on manhole covers? It's the city's official symbol and a proud reminder of Rome's ancient history.",
 "pantheon": "Why is there a hole in the roof? The **oculus** is the only window, letting in light, and it removes weight from the very top of the heavy dome.",
 "steps": "Why are the rules so strict? Millions of visitors a year, plus food spills and wear, can damage the 300-year-old marble.",
 "cats": "Why do so many cats live in the ruins? The old stones give them shelter, and volunteers feed them and care for them.",
 "vespa": "Why are scooters so popular here? They're small and nimble, perfect for Rome's narrow old streets and tight parking spots."
});
