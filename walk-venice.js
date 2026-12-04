/* An Amazing Walk — VENICE, ITALY */
registerWalk({
  id:'venice',
  askExample:'How do you build a whole city on water?',
  scene:{kind:'city', style:'venice', landmark:'campanile', palette:['#e8b4a0','#f1d3a2','#d98f7a','#efe2c8','#c97b5f'], farColor:'#cdbfae', sidewalk:'#c9bfae'},
  briefing:`<b>Ciao!</b> Welcome to <b>Venice</b>, Italy, a city built on water! Instead of streets, Venice has <b>canals</b>, and instead of cars, it has boats. It sits on more than 100 small islands linked by about 400 bridges. We're walking along the canals. Watch your step near the edge!`,
  weather:['Sunny and breezy, 72°F','Misty morning on the water, 55°F','Cloudy and cool, 60°F'],
  events:[
  { id:'gondola', type:'find', short:true, dir:'right', cat:'Culture · Boats', emoji:'🛶', name:'Gondola',
    wiki:'Gondola', q:'venice gondola gondolier canal', sound:'water',
    call:'Look right, on the canal! A long black boat gliding by, and the man is standing up to row!',
    senses:{
      see:'A long, sleek black boat with a shiny metal comb on the front, steered by a gondolier in a striped shirt.',
      smell:'Salty lagoon water and old stone.',
      hear:'The gentle swish of the oar, and maybe the gondolier calling out "Oé!" as he turns a corner.',
      touch:'Polished wood seats with velvet cushions inside.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Lopsided on purpose','A gondola is built crooked! The left side is longer, so it goes straight even though the gondolier rows on one side.'],
      ['Always black','By an old city law from the 1500s and 1600s, gondolas are painted black.'],
      ['Long boat','A gondola is about **36 feet** long, made from eight kinds of wood.'],
      ['The metal comb','The front decoration, the **ferro**, has six prongs said to stand for the six neighborhoods of Venice.'],
      ['Tough job','Gondoliers must train for years and pass a hard exam.'],
      ['Say it','"Gondola": "GOHN-doh-lah."']
    ],
    wow:'Wow...Who Knew? Hundreds of years ago, Venice had thousands of gondolas. Today there are only about 400.'
  },
  { id:'rialto', type:'find', short:true, dir:'ahead', cat:'Landmark · Engineering', emoji:'🌉', name:'Rialto Bridge',
    wiki:'Rialto_Bridge', q:'rialto bridge venice grand canal', sound:'water',
    call:'Look ahead! A big stone bridge with shops built right on top of it!',
    senses:{
      see:'A white stone arch over the Grand Canal, with rows of little shops along its steps.',
      smell:'Fresh fish from the nearby Rialto Market, and pastries from the bakeries.',
      hear:'Boats humming underneath and shoppers chattering above.',
      touch:'Smooth white stone steps, worn down by centuries of feet.',
      taste:'Try a sweet Venetian cookie from a shop near the bridge!'
    },
    learn:[
      ['Finished 1591','The stone Rialto Bridge was completed in **1591**.'],
      ['Before stone','Earlier bridges here were made of wood. One collapsed under a crowd watching a boat parade.'],
      ['The oldest','It\'s the oldest of the four bridges that cross Venice\'s main waterway, the **Grand Canal**.'],
      ['The Grand Canal','The Grand Canal snakes through the city in a big backward-S shape, about 2½ miles long.'],
      ['Bet it would fall','Some people predicted the single stone arch would collapse. It\'s still standing over 400 years later.'],
      ['Market','The **Rialto Market**, next to the bridge, has sold fish and vegetables for centuries.']
    ],
    wow:'Wow...Who Knew? The Rialto Bridge rests on about 12,000 wooden posts driven into the mud underneath it.'
  },
  { id:'fa1', type:'false', short:true, dir:'right', call:'Look right! A splash in the canal!', reveal:'Just a seagull diving for a snack. Seagulls are bold here, so hold onto your sandwich!' },
  { id:'piles', type:'find', short:true, dir:'down', cat:'Engineering · Mystery', emoji:'🪵', name:'Wooden Foundations',
    wiki:'Venice', q:'venice wooden piles foundation', prefer:'serper', sound:'water',
    call:'Look down, at the bottom of that building where it meets the water. What is this whole city standing on?',
    senses:{
      see:'Old stone and brick walls rising straight out of the green water, with a line of slimy algae where the tide goes up and down.',
      smell:'Damp stone, seaweed and salt.',
      hear:'Water lapping against the walls.',
      touch:'Cold, slippery, algae-covered stone. Don\'t lean too far!',
      taste:'Not for tasting!'
    },
    learn:[
      ['A city on sticks','Venice is built on **millions of wooden posts** pushed deep into the mud of the lagoon.'],
      ['Why don\'t they rot?','The posts are buried in mud and water with almost no **oxygen**, so the germs that cause rot can\'t survive.'],
      ['Turning to stone','Over centuries, minerals soaked into the wood, making it hard almost like stone.'],
      ['Stone on top','Builders laid wood planks and waterproof stone on the posts, then built the walls above.'],
      ['One church, a million posts','The big church of **Santa Maria della Salute** is said to rest on over a million wooden posts.'],
      ['What is a lagoon?','A **lagoon** is a shallow body of water separated from the sea by sandbars or islands.']
    ],
    wow:'Wow...Who Knew? Some of the wooden posts holding up Venice have been underwater for more than 1,000 years.'
  },
  { id:'campanile', type:'find', short:true, dir:'up', cat:'Landmark · History', emoji:'🔔', name:'St. Mark\'s Bell Tower',
    wiki:'St_Mark%27s_Campanile', q:'st marks campanile venice', sound:'wind',
    call:'Look up, way up! A tall brick tower with a green pointy top!',
    senses:{
      see:'A tall red-brick bell tower topped by a green pyramid roof and a golden angel.',
      smell:'Fresh air off the lagoon.',
      hear:'BONG! Big bells ringing out over the square.',
      touch:'Rough red brick at the base.',
      taste:'Not for tasting!'
    },
    learn:[
      ['How tall?','The tower, called the **Campanile** (kahm-pah-NEE-leh), is about **323 feet** tall.'],
      ['It fell down!','In **1902**, the old tower suddenly collapsed into a pile of rubble.'],
      ['Lucky','Amazingly, no person was killed. The only victim was the caretaker\'s cat.'],
      ['Rebuilt','Venice rebuilt it "where it was, how it was," and it reopened in **1912**.'],
      ['The view','An elevator takes visitors to the top for a view of the whole city and lagoon.'],
      ['History','The astronomer **Galileo** showed off his telescope to Venice\'s leaders from this tower in 1609.']
    ],
    wow:'Wow...Who Knew? Each of the tower\'s bells once had its own job, like calling workers or announcing meetings of the government.'
  },
  { id:'acqua', type:'surprise', short:true, dir:'down', cat:'Weather · Safety', emoji:'🌊', name:'Acqua Alta! (High Water)',
    wiki:'Acqua_alta', q:'acqua alta venice flooding st marks square', sound:'water', storm:true,
    call:'Look down! Water is bubbling up out of the drains and flooding the square!',
    easyCall:'Look down at the flood markers on the wall. Let\'s learn about Venice\'s famous high tides.',
    choice:{
      q:'Sirens wail and the square starts to flood with seawater. What do you do?',
      options:[
        {t:'Splash around barefoot in the water', ok:false, why:'Floodwater can hide holes, steps and sharp things, and it\'s not clean.'},
        {t:'Walk on the raised wooden walkways, put on boots, and follow the flood route signs', ok:true, why:'Yes! Venice sets up raised walkways called **passerelle**, and locals wear tall rubber boots.'},
        {t:'Wait at the edge of the canal to watch the water rise', ok:false, why:'It\'s hard to see where the walkway ends and the canal begins when everything is underwater.'}
      ]
    },
    senses:{
      see:'Seawater spreading across the stone square. People walking on raised wooden platforms and wearing tall boots.',
      smell:'Salty seawater.',
      hear:'Sirens! Their tones tell people how high the water will rise.',
      touch:'Cold water seeping into your shoes. Locals carry plastic boot covers.',
      taste:'Salty spray in the air.'
    },
    learn:[
      ['What is acqua alta?','"Acqua alta" means **"high water."** Strong tides and winds push seawater into the city.'],
      ['When?','It happens most often in fall and winter.'],
      ['Siren code','Sirens play different tones. More rising notes mean higher water is coming.'],
      ['St. Mark\'s Square','The famous square is one of the lowest spots in Venice, so it floods first.'],
      ['Giant gates','Since 2020, a system of huge underwater barriers called **MOSE** can rise up to block the sea during big tides.'],
      ['A sinking city','Venice has slowly sunk over the centuries while sea levels rise, so flooding has become more common.']
    ],
    wow:'Wow...Who Knew? The MOSE gates rest flat on the sea floor and pop up by filling with air when a big tide is coming.'
  },
  { id:'lion', type:'find', dir:'up', cat:'History · Symbol', emoji:'🦁', name:'Winged Lion of St. Mark',
    wiki:'Lion_of_Saint_Mark', q:'winged lion of saint mark venice column', sound:'wind',
    call:'Look up, on top of that column. A lion… with WINGS?!',
    senses:{
      see:'A bronze lion with eagle-like wings, standing on a tall column. It often holds an open book.',
      smell:'Lagoon air from the nearby waterfront.',
      hear:'Boats and water taxis buzzing along the waterfront below.',
      touch:'You can find smaller winged lions carved on buildings all over the city.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Symbol of Venice','The winged lion is the symbol of **Saint Mark**, the city\'s patron saint, and of Venice itself.'],
      ['Everywhere you look','You\'ll spot it on flags, buildings, bridges and even souvenirs.'],
      ['The book','The open book often says, in Latin, "Peace to you, Mark."'],
      ['A powerful republic','For about 1,000 years, Venice was an independent republic with a powerful navy.'],
      ['Trade empire','Venice grew rich trading spices, silk and glass between Europe and Asia.'],
      ['Marco Polo','The famous explorer **Marco Polo**, who traveled to China, was from Venice.']
    ],
    wow:'Wow...Who Knew? The bronze lion on St. Mark\'s column is so old that experts still debate where it was originally made.'
  },
  { id:'masks', type:'find', dir:'left', cat:'Culture · Art', emoji:'🎭', name:'Carnival Masks',
    wiki:'Venetian_masks', q:'venetian carnival masks shop', sound:'snap',
    call:'Look left, in that shop window. Hundreds of glittering masks are staring at you!',
    senses:{
      see:'Masks covered in gold, feathers, glitter and painted patterns, plus a spooky one with a long beak.',
      smell:'Paint and glue from the mask makers\' workshop.',
      hear:'In the workshop, tapping and brushing as artists decorate masks by hand.',
      touch:'Lightweight papier-mâché (paper and glue), smooth and painted.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Carnival','Venice\'s famous **Carnival** happens before Lent each winter, with costumes and parties.'],
      ['Hiding who you are','Long ago, masks let people of all classes mix together without anyone knowing who they were.'],
      ['The bauta','The **bauta** mask covers the whole face and has a jaw that sticks out, so wearers could eat and drink without removing it.'],
      ['The beak mask','The long-beaked **plague doctor** mask comes from doctors during plague times, who stuffed the beak with herbs.'],
      ['Handmade','Real Venetian masks are made by hand from papier-mâché and painted by artists.'],
      ['Say it','"Maschera": "MAH-skeh-rah." It means "mask."']
    ],
    wow:'Wow...Who Knew? At times in history, Venetians wore masks for up to six months of the year.'
  },
  { id:'lost', type:'surprise', dir:'behind', cat:'Street Smarts', emoji:'🧭', name:'Lost in the Maze!',
    wiki:'Venice', q:'narrow alley venice per rialto sign', prefer:'serper', sound:'snap',
    call:'Look behind you… wait, haven\'t we passed that same bridge already? We\'re going in circles!',
    easyCall:'Look behind you at that maze of tiny alleys. Let\'s learn how people find their way in Venice.',
    choice:{
      q:'You\'re lost in a maze of narrow alleys and every turn looks the same. What do you do?',
      options:[
        {t:'Keep wandering faster', ok:false, why:'You might just get more lost. In Venice, even locals use the signs!'},
        {t:'Look for the yellow signs painted on the walls pointing "Per Rialto" or "Per S. Marco," and ask a shopkeeper', ok:true, why:'Yes! Yellow signs on building walls point toward major landmarks, and shopkeepers are used to helping.'},
        {t:'Swim across the canal', ok:false, why:'Swimming in the canals is not allowed and not safe, with boats everywhere.'}
      ]
    },
    senses:{
      see:'Narrow alleys called **calli**, so tight you can touch both walls, plus little bridges and dead ends at the water.',
      smell:'Laundry drying on lines above you, and food cooking.',
      hear:'Your own footsteps echoing. There are no cars in Venice!',
      touch:'Cool stone walls close on both sides.',
      taste:'Not for tasting!'
    },
    learn:[
      ['A maze city','Venice has more than **3,000** narrow alleys, which can feel like a maze.'],
      ['Yellow signs','Signs painted on walls point toward big landmarks like the Rialto Bridge and St. Mark\'s Square.'],
      ['Special street names','In Venice, a street is a **calle**, a square is a **campo** and a canal is a **rio**.'],
      ['No cars at all','Venice has no cars or bikes in the city center. People walk or take boats.'],
      ['Getting lost is OK','Many visitors say getting a little lost is the best way to discover hidden corners.'],
      ['Say it','"Dov\'è Piazza San Marco?": "doh-VEH PYAHT-sah sahn MAR-koh?" It means "Where is St. Mark\'s Square?"']
    ],
    wow:'Wow...Who Knew? Venice has only one square officially called a "piazza": St. Mark\'s. The rest are called "campi."'
  },
  { id:'glass', type:'find', dir:'left', cat:'Art · Science', emoji:'🏺', name:'Murano Glass',
    wiki:'Murano_glass', q:'murano glass blowing venice', sound:'snap',
    call:'Look left! A glowing orange blob on a long pipe… and the man is BLOWING into it!',
    senses:{
      see:'A glassblower spinning a glowing blob of melted glass on a long metal pipe, shaping it into a vase or animal.',
      smell:'Hot, smoky air from the furnace.',
      hear:'The roar of the furnace and the clink of finished glass.',
      touch:'DON\'T touch! Melted glass is over 1,800°F. Finished pieces are smooth and cool.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Island of glass','In **1291**, Venice moved its glassmakers to the island of **Murano**, partly to keep fires away from the crowded city.'],
      ['Top secret','Glassmakers were so valuable that for centuries they weren\'t allowed to leave Venice and share their secrets.'],
      ['How it works','Sand is melted in a furnace into glowing liquid glass, then shaped by blowing air through a pipe.'],
      ['Colors','Adding tiny amounts of metals changes the color: gold can make red, and cobalt makes blue.'],
      ['Famous mirrors','Venice once made the finest mirrors in Europe.'],
      ['Say it','"Vetro": "VEH-troh." It means "glass."']
    ],
    wow:'Wow...Who Knew? Glass is made mostly from sand. Heat it hot enough and it turns into a glowing liquid you can blow like a bubble.'
  },
  { id:'cicchetti', type:'find', dir:'right', cat:'Food', emoji:'🍢', name:'Cicchetti Snacks',
    wiki:'Cicchetti', q:'cicchetti venice bar snacks', sound:'snap',
    call:'Look right, into that tiny bar. The counter is covered in little snacks!',
    senses:{
      see:'Small bites lined up on the counter: toast topped with creamy fish, tiny sandwiches, meatballs and olives.',
      smell:'Fried seafood, bread and herbs.',
      hear:'Locals chatting and laughing, standing at the counter.',
      touch:'Little bites you pick up with your fingers or a toothpick.',
      taste:'Salty, savory and different in every bite. Try a crispy meatball, called a **polpetta**!'
    },
    learn:[
      ['What are cicchetti?','**Cicchetti** (chee-KET-tee) are small Venetian snacks, a bit like Spanish tapas.'],
      ['Bacari','They\'re served in tiny, cozy bars called **bacari**.'],
      ['Standing room','People often eat them standing up, hopping from bar to bar.'],
      ['Seafood city','Venice sits on a lagoon, so many snacks feature fish, shrimp and squid.'],
      ['Sweet treat','Venetian cookies called **baicoli** were made to last on long sea voyages.'],
      ['Say it','"Quanto costa?": "KWAHN-toh KOH-stah?" It means "How much does it cost?"']
    ],
    wow:'Wow...Who Knew? One famous Venetian dish, sarde in saor, preserves sardines in sweet-and-sour onions, a trick sailors used before refrigerators.'
  },
  { id:'vaporetto', type:'find', dir:'right', cat:'City Life · Transit', emoji:'🛳️', name:'Vaporetto Water Bus',
    wiki:'Vaporetto', q:'vaporetto venice water bus', sound:'water',
    call:'Look right! A city bus… floating on the water!',
    senses:{
      see:'A wide, flat boat packed with passengers pulling up to a floating bus stop.',
      smell:'Diesel fumes and salty spray.',
      hear:'A deep engine rumble and the THUNK as it bumps the dock.',
      touch:'The floating dock rocks gently under your feet.',
      taste:'Salty breeze on your lips.'
    },
    learn:[
      ['Bus on water','In Venice, the public bus is a boat called a **vaporetto**.'],
      ['Old name','"Vaporetto" means "little steamer." The first ones ran on steam in the 1880s.'],
      ['Floating stops','Bus stops are floating docks that rise and fall with the tide.'],
      ['Everything by boat','Ambulances, fire trucks, garbage trucks and delivery trucks are all boats here!'],
      ['Line 1','Line 1 cruises the whole Grand Canal, a cheap way to see dozens of palaces.'],
      ['Say it','"Biglietto": "bee-LYET-toh." It means "ticket."']
    ],
    wow:'Wow...Who Knew? In Venice, even the police cars are boats, and they have flashing lights and sirens.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('venice', {
 "gondola": "Why does the gondolier stand up? Standing lets him see over other boats and push the long oar with his whole body.",
 "rialto": "Why build shops on a bridge? It was the busiest crossing near the market, perfect for selling to everyone walking by.",
 "piles": "Why build a city on water? Long ago, people fled to these lagoon islands to escape invaders on the mainland. The water protected them.",
 "campanile": "Why did the tower fall in 1902? Cracks had been growing in the old brick tower for years until it finally gave way.",
 "acqua": "Why does Venice flood? Strong winds from the south push extra seawater up the **Adriatic Sea** into the lagoon during high tides.",
 "lion": "Why a lion with wings? Each of the four Gospel writers has a symbol, and Saint Mark's symbol is a **winged lion**.",
 "masks": "Why did people wear masks? Masks hid who you were, so rich and poor could mix freely during Carnival.",
 "lost": "Why are the streets so twisty? Venice grew island by island over hundreds of years, without a grid plan, linked together by little bridges.",
 "glass": "Why can sand turn into glass? Sand is mostly **silica**, which melts at very high heat and hardens into glass when it cools.",
 "cicchetti": "Why such small snacks? Venetians traditionally hop from bar to bar, having a little bite and a chat at each one.",
 "vaporetto": "Why are there no cars? The city is made of islands linked by narrow bridges and alleys, so there are no roads for cars at all."
});
