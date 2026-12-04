/* An Amazing Walk — CHAMPS-ÉLYSÉES, PARIS */
registerWalk({
  id:'paris',
  askExample:'Why was the Eiffel Tower almost torn down?',
  scene:{kind:'city', style:'paris', landmark:'eiffel', palette:['#e8dcc3','#dfd2b6','#efe6d2','#d8cbb0'], farColor:'#b6bfc9', sidewalk:'#cfc6b4', trees:true, treeColor:'#5f8f45'},
  briefing:`<b>Bonjour!</b> (bohn-ZHOOR, "hello") Welcome to Paris, France! We're strolling the <b>Avenue des Champs-Élysées</b> (shahn-zay-lee-ZAY), one of the most famous streets in the world. It runs about 1.2 miles from the Arc de Triomphe to a giant square called Place de la Concorde. Keep your eyes open, and keep your bag close!`,
  weather:['Sunny and mild, 70°F','Cloudy and cool, 59°F','Light drizzle, 55°F'],
  events:[
  { id:'arc', type:'find', short:true, dir:'ahead', cat:'Landmark · History', emoji:'🏛️', name:'Arc de Triomphe',
    wiki:'Arc_de_Triomphe', q:'arc de triomphe paris', sound:'wind',
    call:'Look ahead! A giant stone arch, right in the middle of the traffic!',
    senses:{
      see:'A huge carved stone arch covered in sculptures of soldiers and battles, with cars circling all around it.',
      smell:'City air and, nearby, fresh bread from the bakeries.',
      hear:'Honking and the roar of cars swirling around the arch.',
      touch:'Under the arch, cool, smooth stone carved with hundreds of names.',
      taste:'Not for tasting!'
    },
    learn:[
      ['History','The French emperor **Napoleon** ordered it built in 1806 to honor his army. It was finished in **1836**.'],
      ['How big?','It\'s about **164 feet** tall, about as tall as a 16-story building.'],
      ['The eternal flame','Under the arch is the **Tomb of the Unknown Soldier** from World War I. A flame there is relit every evening.'],
      ['The star','Twelve big avenues spread out from the arch like the points of a star. The circle is called **Place Charles de Gaulle**, once known as l\'Étoile ("the star").'],
      ['Climb it','You can climb **284 steps** to the top for an amazing view down the Champs-Élysées.'],
      ['Say it','Arc de Triomphe: "ark duh tree-OHMF." It means "Arch of Triumph."']
    ],
    wow:'Wow...Who Knew? In 1919, a pilot flew a small airplane right through the Arc de Triomphe to celebrate the end of World War I.'
  },
  { id:'eiffel', type:'find', short:true, dir:'up', cat:'Landmark · Engineering', emoji:'🗼', name:'The Eiffel Tower',
    wiki:'Eiffel_Tower', q:'eiffel tower from champs elysees', sound:'wind',
    call:'Look up and to the right, over the rooftops. Is that what I think it is?',
    senses:{
      see:'The famous iron tower poking up above the rooftops. At night, it sparkles with thousands of lights.',
      smell:'From here, Paris air. At the tower, crêpes from the food stands nearby.',
      hear:'Up top, the wind whistles through the iron beams.',
      touch:'Thousands of iron beams held together by millions of rivets.',
      taste:'Grab a warm Nutella crêpe near the base!'
    },
    learn:[
      ['A temporary tower','It was built for the **1889 World\'s Fair** and was only supposed to stand for 20 years.'],
      ['Why it stayed','Engineer **Gustave Eiffel** showed it was useful for radio signals, which helped save it.'],
      ['Height','It stands about **1,083 feet** tall, including its antennas.'],
      ['Grows in summer','Iron expands in heat, so the tower can grow about **6 inches** taller on hot days.'],
      ['Paint job','It gets repainted about every **7 years**, using around 60 tons of paint.'],
      ['Sparkle time','At night, it sparkles for 5 minutes at the start of every hour.']
    ],
    wow:'Wow...Who Knew? When it was built, many famous artists signed a letter calling the Eiffel Tower ugly. Now it\'s the symbol of France.'
  },
  { id:'fa1', type:'false', short:true, dir:'left', call:'Look left! Did someone just call your name?', reveal:'No, just a waiter calling "Bonjour!" to his customers. Parisians say hello when they walk into any shop.' },
  { id:'croissant', type:'find', short:true, dir:'right', cat:'Food', emoji:'🥐', name:'Café & Croissants',
    wiki:'Croissant', q:'paris cafe croissant terrace', sound:'snap',
    call:'Look right, at that café with chairs facing the street. Mmm, croissants!',
    senses:{
      see:'Little round tables and wicker chairs all facing the street, so people can watch the world go by.',
      smell:'Buttery pastries and strong coffee.',
      hear:'Clinking cups, chatting in French and the "crunch" of flaky pastry.',
      touch:'Flaky, crispy outside, soft and airy inside.',
      taste:'Rich, buttery and light. A real French croissant melts in your mouth.'
    },
    learn:[
      ['Not originally French!','The croissant grew from an Austrian bread called the **kipferl**. Paris bakers made it famous in the 1800s.'],
      ['The secret','Bakers fold butter into dough again and again, making dozens of thin layers. This is called **lamination**.'],
      ['Café culture','In Paris, cafés are like outdoor living rooms. Chairs face the street for "people-watching."'],
      ['Breakfast','Many French people have a croissant or bread with butter and jam for breakfast.'],
      ['Say it','"Un croissant, s\'il vous plaît": "uhn kwah-SAHN, seel voo PLAY." It means "One croissant, please."'],
      ['Shape clue','"Croissant" means "crescent," like the shape of the moon.']
    ],
    wow:'Wow...Who Knew? In France, a croissant made with all butter is often shaped straight, and a cheaper one curved, so you can tell them apart.'
  },
  { id:'baguette', type:'find', short:true, dir:'left', cat:'Food · Culture', emoji:'🥖', name:'The Baguette',
    wiki:'Baguette', q:'french baguettes bakery paris', sound:'snap',
    call:'Look left! That person is carrying bread under their arm like a sword!',
    senses:{
      see:'Long, thin golden loaves of bread poking out of shopping bags and tucked under people\'s arms.',
      smell:'Warm, toasty bread drifting out of the bakery, called a **boulangerie**.',
      hear:'Crackle! A fresh baguette crackles when you squeeze it.',
      touch:'Crunchy crust outside, soft and chewy inside.',
      taste:'Simple, crusty and delicious, especially still warm.'
    },
    learn:[
      ['Just four ingredients','A traditional French baguette is made with only **flour, water, salt and yeast**, and French rules say so.'],
      ['World treasure','In 2022, UNESCO added the craft of making baguettes to its list of the world\'s important traditions.'],
      ['Billions a year','The French buy billions of baguettes every year.'],
      ['Daily bread','Many families buy fresh bread every single day.'],
      ['The heel','Many people can\'t resist eating the end, called the **quignon**, on the walk home!'],
      ['Say it','"Une baguette, s\'il vous plaît": "oon bah-GET, seel voo PLAY."']
    ],
    wow:'Wow...Who Knew? Paris holds a contest every year for the best baguette, and the winning baker supplies bread to the French president for a year.'
  },
  { id:'pickpocket', type:'surprise', short:true, dir:'behind', cat:'Street Smarts · Safety', emoji:'👜', name:'Watch Your Bag!',
    wiki:'Pickpocketing', q:'tourist crowd champs elysees', prefer:'serper', sound:'snap',
    call:'Look behind you! Someone just bumped into you and said "Pardon!"…',
    easyCall:'Look behind you at the busy crowd. Let\'s learn how travelers keep their things safe.',
    choice:{
      q:'In a busy crowd, a stranger asks you to sign a petition while someone else bumps you. What do you do?',
      options:[
        {t:'Stop and help them. They seem nice', ok:false, why:'This is a classic distraction trick. While you\'re busy, a partner can slip a hand into your bag or pocket.'},
        {t:'Say "Non, merci" (no, thank you), keep walking and hold my bag zipped in front of me', ok:true, why:'Exactly! Keep bags zipped and in front, phones out of back pockets, and politely walk away.'},
        {t:'Put my phone in my back pocket so my hands are free', ok:false, why:'A back pocket is the easiest spot for a pickpocket to grab from.'}
      ]
    },
    senses:{
      see:'Big crowds of tourists looking up at sights, and not paying attention to their bags.',
      smell:'Perfume from the fancy shops.',
      hear:'Many languages being spoken at once.',
      touch:'A bump or tug might be an accident, or a trick.',
      taste:'Not for tasting!'
    },
    learn:[
      ['What is pickpocketing?','Stealing things from someone\'s pocket or bag without them noticing.'],
      ['Distraction tricks','Thieves often work in teams: one distracts you, another takes your stuff.'],
      ['Smart carrying','Wear bags across your body and in front, and keep zippers closed.'],
      ['Phones','Don\'t leave your phone on café tables, where it can be grabbed fast.'],
      ['Not just Paris','This happens in busy tourist spots all over the world, including big U.S. cities.'],
      ['Say it','"Non, merci": "nohn, mehr-SEE." It means "No, thank you."']
    ],
    wow:'Wow...Who Knew? The Louvre museum in Paris once closed for a day because staff walked out to protest pickpockets targeting visitors.'
  },
  { id:'macaron', type:'find', dir:'right', cat:'Food', emoji:'🍬', name:'Macarons',
    wiki:'Macaron', q:'ladurée macarons champs elysees', sound:'snap',
    call:'Look right, in that shop window. Rows of little cookies in every color of the rainbow!',
    senses:{
      see:'Little round sandwich cookies in pastel pink, green, purple and yellow, lined up like jewels.',
      smell:'Sweet almond, vanilla and fruit.',
      hear:'A tiny "crack" as you bite through the shell.',
      touch:'Smooth and crisp outside, soft and chewy inside.',
      taste:'Sweet and nutty, with fillings like chocolate, raspberry, pistachio or salted caramel.'
    },
    learn:[
      ['Made of','Almond flour, egg whites and sugar, with a creamy filling in the middle.'],
      ['The double-decker','The famous Paris shop **Ladurée**, which has a store on the Champs-Élysées, helped make the sandwich macaron popular in the early 1900s.'],
      ['Frilly feet','The ruffled edge at the bottom of each cookie is called its **"feet."** Bakers work hard to get them just right.'],
      ['Macaron vs. macaroon','A macaron is this French almond cookie. A macaroon is a chewy coconut cookie.'],
      ['Tricky to make','Even skilled bakers say macarons are some of the hardest cookies to get right.'],
      ['Say it','Macaron: "mah-kah-ROHN."']
    ],
    wow:'Wow...Who Knew? Macarons are often better the day after they\'re made, once the filling softens the shells.'
  },
  { id:'etoile', type:'surprise', dir:'ahead', cat:'Street Smarts · Safety', emoji:'🚗', name:'The Crazy Roundabout!',
    wiki:'Place_Charles_de_Gaulle', q:'arc de triomphe roundabout traffic', sound:'snap',
    call:'Look ahead! Cars are swirling around the arch in every direction, with no lanes at all!',
    easyCall:'Look ahead at the famous traffic circle around the arch. Let\'s learn how people get there safely.',
    choice:{
      q:'You want to get to the Arc de Triomphe, but 12 streets of traffic swirl around it. What do you do?',
      options:[
        {t:'Dash across the circle between cars', ok:false, why:'This is one of the busiest, most chaotic traffic circles in the world. Never try to cross it on foot.'},
        {t:'Use the underground tunnel that goes under the traffic to the arch', ok:true, why:'Yes! A pedestrian tunnel from the Champs-Élysées leads safely under the traffic right up to the arch.'},
        {t:'Wait for the cars to stop', ok:false, why:'They don\'t! The traffic keeps swirling all day long.'}
      ]
    },
    senses:{
      see:'Cars, buses, taxis and scooters circling the arch, weaving around each other with no painted lanes.',
      smell:'Car exhaust.',
      hear:'Horns honking from every direction.',
      touch:'Down in the tunnel, cooler, quieter air.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Twelve avenues','Twelve roads all pour into the circle around the arch.'],
      ['No lanes','Drivers have to find their own way through. Traffic coming into the circle has the right of way.'],
      ['The tunnel','Pedestrians reach the arch through an underground passage, safely under all the traffic.'],
      ['Designed long ago','The star-shaped plan was laid out in the 1850s and \'60s when Paris was redesigned by **Baron Haussmann**.'],
      ['Paris redesign','Haussmann created many of Paris\'s wide avenues and matching cream-colored buildings.'],
      ['Safety tip','In any city, the safest way across is a crosswalk, a signal, a bridge or a tunnel.']
    ],
    wow:'Wow...Who Knew? The cream-colored buildings lining Paris streets were built to match, with balconies on the same floors, all part of Haussmann\'s plan.'
  },
  { id:'metro', type:'find', dir:'down', cat:'Design · Transit', emoji:'🚇', name:'The Paris Métro',
    wiki:'Paris_Métro', q:'paris metro guimard art nouveau entrance', sound:'thunder',
    call:'Look down at those stairs with the curly green railings. Where do they go?',
    senses:{
      see:'A fancy green iron entrance with curly, plant-like designs and a glowing sign that says "Métropolitain."',
      smell:'Warm underground air.',
      hear:'Trains rumbling below and a soft chime before announcements.',
      touch:'Cool, curvy iron railings shaped like plant stems.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Opened 1900','The Paris Métro opened in **1900**, just in time for a World\'s Fair.'],
      ['Art you can walk through','Designer **Hector Guimard** created the curvy entrances in a style called **Art Nouveau**, inspired by plants and flowers.'],
      ['Line 1','Métro Line 1, the oldest line, runs right under the Champs-Élysées and now runs without a driver!'],
      ['So many stations','The Métro has more than 300 stations, and most of Paris is close to one.'],
      ['Short for','"Métro" is short for "Métropolitain," and many cities now use the word for their subways.'],
      ['Say it','"Où est le métro?": "oo ay luh may-TROH?" It means "Where is the subway?"']
    ],
    wow:'Wow...Who Knew? Some Paris Métro stations are decorated like museums, with statues and artwork on display.'
  },
  { id:'obelisk', type:'find', dir:'ahead', cat:'History', emoji:'🗿', name:'The Luxor Obelisk',
    wiki:'Luxor_Obelisk', q:'luxor obelisk place de la concorde', sound:'wind',
    call:'Look ahead, at the end of the avenue. Is that an ancient Egyptian monument?!',
    senses:{
      see:'A tall, pointed stone pillar covered in Egyptian picture-writing, with a shiny gold cap on top.',
      smell:'Flowers from the nearby gardens.',
      hear:'Splashing fountains all around the square.',
      touch:'Hard pink granite carved with hieroglyphs. Look, but don\'t climb!',
      taste:'Not for tasting!'
    },
    learn:[
      ['Super old','The obelisk is more than **3,000 years old**, carved in ancient Egypt.'],
      ['From Egypt','It once stood at the entrance of the Luxor Temple in Egypt. Egypt gave it to France in the 1800s.'],
      ['Hieroglyphs','Its picture-writing honors Pharaoh **Ramesses II**.'],
      ['The trip','Moving it took years and a specially built ship. It was raised in Paris in **1836**.'],
      ['Golden cap','A gold-leaf cap was added to the top in 1998.'],
      ['History','The square, **Place de la Concorde**, is where French royals were executed during the French Revolution.']
    ],
    wow:'Wow...Who Knew? The obelisk weighs about 250 tons, heavier than a blue whale.'
  },
  { id:'trees', type:'find', dir:'left', cat:'Nature in the City', emoji:'🌳', name:'Plane Trees',
    wiki:'Platanus_×_hispanica', q:'plane trees paris avenue', sound:'leaves',
    call:'Look left at those trees lining the avenue. Why does their bark look like camouflage?',
    senses:{
      see:'Rows of tall trees with patchy bark in cream, green and brown, like an army camouflage pattern.',
      smell:'Fresh leaves after the rain.',
      hear:'Leaves rustling over the noise of traffic.',
      touch:'Smooth bark that peels off in flat, puzzle-like flakes.',
      taste:'Not for tasting!'
    },
    learn:[
      ['City champion','The **London plane tree** handles pollution, heat and cramped roots, perfect for big-city streets.'],
      ['Peeling bark','It sheds its bark in patches, which may help it get rid of city grime.'],
      ['Shady avenue','Rows of trees line the Champs-Élysées, giving shade to walkers.'],
      ['Spiky balls','In fall, look for its fuzzy, round seed balls hanging from the branches.'],
      ['Paris favorite','Plane trees are among the most common street trees in Paris.'],
      ['Say it','"Un arbre": "uhn AR-bruh." It means "a tree."']
    ],
    wow:'Wow...Who Knew? Despite its name, the London plane tree may have first been grown in Spain or France, not London.'
  },
  { id:'fountain', type:'find', dir:'right', cat:'History · City Life', emoji:'⛲', name:'Wallace Fountain',
    wiki:'Wallace_fountain', q:'wallace fountain paris green', sound:'water',
    call:'Look right. A little dark green fountain with four statues holding up a dome!',
    senses:{
      see:'A green iron fountain with four graceful statues of women holding up a little roof. Water trickles down from the top.',
      smell:'Fresh, cool water.',
      hear:'A gentle, steady trickle.',
      touch:'Cold, clean water. Hold your bottle under the stream to fill it!',
      taste:'It\'s safe drinking water, and it\'s free!'
    },
    learn:[
      ['A gift','An Englishman named **Richard Wallace** gave these fountains to Paris in the **1870s**.'],
      ['Why?','After war and hard times, many Parisians couldn\'t get clean drinking water. Wallace wanted everyone to have it for free.'],
      ['The four statues','The women stand for **Kindness, Simplicity, Charity and Sobriety**.'],
      ['Still working','About 100 Wallace fountains still give free drinking water around Paris today.'],
      ['Copies worldwide','Cities around the world have copies, from Montreal to Macau.'],
      ['Say it','"De l\'eau": "duh LOH." It means "some water."']
    ],
    wow:'Wow...Who Knew? Most Wallace fountains are painted dark green, the same color as many park benches and newsstands in Paris.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('paris', {
 "arc": "Why build a giant arch? The ancient Romans built **triumphal arches** to celebrate victories, and Napoleon copied the idea to honor his army.",
 "eiffel": "Why is it made of iron crisscrosses? The open **lattice** is light but strong, and it lets wind blow through instead of pushing against the tower.",
 "croissant": "Why is a croissant so flaky? In the oven, the thin layers of butter melt and make steam, puffing the dough into dozens of crispy layers.",
 "baguette": "Why is it so long and thin? More crust! The skinny shape bakes quickly and gives you crunch in every bite.",
 "pickpocket": "Why do pickpockets go after tourists? Visitors are often distracted, carry cash and phones, and don't know the area.",
 "macaron": "Why do macarons have \"feet\"? As they bake, the tops dry and harden first, so rising air escapes out the bottom and makes the frilly edge.",
 "etoile": "Why lay out streets like a star? A star shape connects many neighborhoods to one center and shows off the monument in the middle.",
 "metro": "Why do the entrances look like plants? **Art Nouveau** designers believed everyday things should be beautiful and borrowed curves from nature.",
 "obelisk": "Why did the Egyptians build obelisks? To honor the sun god and celebrate pharaohs. The pointed tip was often covered in gold to catch the sunlight.",
 "trees": "Why does the bark peel off? As the trunk grows wider, the stiff outer bark can't stretch, so it flakes off in patches, showing fresh bark underneath.",
 "fountain": "Why give away free water? Clean drinking water keeps people healthy and helps stop the spread of disease."
});
