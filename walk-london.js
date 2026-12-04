/* An Amazing Walk — LONDON, ENGLAND */
registerWalk({
  id:'london',
  askExample:'Why do people in England drive on the left side of the road?',
  scene:{kind:'city', style:'london', landmark:'bigben', palette:['#a8573d','#b9654a','#d8cbb2','#8f4a36','#cfc2a6'], farColor:'#a9aeb3', sidewalk:'#bdb6aa'},
  briefing:`<b>Hello and welcome to London</b>, the capital of England and the United Kingdom! London is nearly 2,000 years old, started by the ancient Romans. Today it mixes castles and palaces with red buses and skyscrapers. One tip before we go: here, cars drive on the LEFT. Ready? Let's walk!`,
  weather:['Bright and sunny, 68°F','Gray and drizzly, 55°F','Cloudy with sunny spells, 60°F'],
  events:[
  { id:'bigben', type:'find', short:true, dir:'up', cat:'Landmark · History', emoji:'🕰️', name:'Big Ben',
    wiki:'Big_Ben', q:'big ben elizabeth tower westminster', sound:'thunder',
    call:'Look up! The famous clock tower! Listen… BONG!',
    senses:{
      see:'A tall golden-brown tower with a giant clock face on each of its four sides.',
      smell:'River air from the Thames right next to it.',
      hear:'BONG! The great bell rings every hour, and smaller bells chime a famous tune every 15 minutes.',
      touch:'Each clock face is made of hundreds of pieces of glass.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Big Ben is the bell!','"Big Ben" is really the name of the giant bell inside. The tower is called the **Elizabeth Tower**.'],
      ['Renamed','It was named the Elizabeth Tower in **2012** to honor Queen Elizabeth II.'],
      ['Heavy bell','The bell weighs about **13.7 tons**, as much as two elephants.'],
      ['Penny trick','Clockkeepers fine-tune the time by stacking old **pennies** on the pendulum. Each penny changes the speed slightly.'],
      ['Since 1859','The clock first started keeping time in **1859**.'],
      ['Next door','The tower is part of the **Houses of Parliament**, where Britain\'s laws are made.']
    ],
    wow:'Wow...Who Knew? The minute hands on Big Ben\'s clock faces are about 14 feet long, taller than two grown-ups stacked up.'
  },
  { id:'bus', type:'find', short:true, dir:'left', cat:'City Life', emoji:'🚌', name:'Red Double-Decker Bus',
    wiki:'Buses_in_London', q:'red double decker bus london', sound:'snap',
    call:'Look left! A big red bus… with TWO floors!',
    senses:{
      see:'A tall, bright red bus with an upstairs and a downstairs.',
      smell:'City streets after the rain.',
      hear:'A deep engine rumble and a "ding" when someone presses the stop button.',
      touch:'Grab the pole! The bus sways as it turns corners.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Two decks','Double-decker buses carry more people without taking up more road space.'],
      ['Why red?','The biggest early bus company painted its buses red, and the color became a London symbol.'],
      ['Best seat','The front seat upstairs gives a great view, like a free sightseeing tour.'],
      ['Pay with a tap','Riders tap a card or phone. London buses don\'t take cash.'],
      ['Thousands of buses','London has around **9,000** buses on hundreds of routes.'],
      ['Say it','In England, people form a **queue** (KYOO), meaning a line, to get on. Always wait your turn!']
    ],
    wow:'Wow...Who Knew? The famous old-style London bus, the Routemaster, had an open back platform people could hop on and off.'
  },
  { id:'fa1', type:'false', short:true, dir:'up', call:'Look up! Something big is flapping over the river!', reveal:'Just a seagull riding the wind off the Thames. London has lots of them!' },
  { id:'phonebox', type:'find', short:true, dir:'right', cat:'Design · History', emoji:'☎️', name:'Red Telephone Box',
    wiki:'Red_telephone_box', q:'red telephone box london', sound:'snap',
    call:'Look right! A bright red box with windows and a crown on top. Who\'s inside?',
    senses:{
      see:'A red booth with little window panes, a curved roof and a crown symbol. The sign says "TELEPHONE."',
      smell:'Old metal and dusty air.',
      hear:'Old ones made a "brrring brrring" ringing sound.',
      touch:'Heavy iron door that swings shut behind you.',
      taste:'Not for tasting!'
    },
    learn:[
      ['A design classic','The most famous red phone box, the **K6**, was designed in **1935**.'],
      ['Why red?','Red is easy to spot from far away on gray, rainy streets.'],
      ['Fewer phones','Since cell phones, many boxes have been removed or given new jobs.'],
      ['New jobs','Some are now tiny libraries, coffee stands, phone chargers or emergency **defibrillator** stations.'],
      ['Crown on top','The crown symbol shows the boxes were made for Britain\'s post office.'],
      ['Say it','In England, a cell phone is called a **mobile** (MOH-bile).']
    ],
    wow:'Wow...Who Knew? The red phone box was designed by the same architect who designed a famous London power station that\'s now a shopping center.'
  },
  { id:'lookright', type:'surprise', short:true, dir:'right', cat:'Street Smarts · Safety', emoji:'⚠️', name:'LOOK RIGHT!',
    wiki:'Left-_and_right-hand_traffic', q:'look right painted on road london', prefer:'serper', sound:'snap',
    call:'Look right! You\'re about to step off the curb, and a car is coming from the side you DIDN\'T check!',
    easyCall:'Look right, at the words painted on the street: LOOK RIGHT. Let\'s learn why!',
    choice:{
      q:'You\'re about to cross the street. At home you\'d look left first. What do you do in London?',
      options:[
        {t:'Look left like I always do and step out', ok:false, why:'In Britain, traffic drives on the LEFT, so the first cars come from your RIGHT. This trips up many visitors.'},
        {t:'Read the painted words at the curb ("LOOK RIGHT" or "LOOK LEFT"), check both ways, then cross at a crossing', ok:true, why:'Yes! London paints reminders on the road at many crossings, especially for visitors.'},
        {t:'Just run across fast', ok:false, why:'Running across traffic is dangerous anywhere. Use a crossing and look both ways.'}
      ]
    },
    senses:{
      see:'Big white letters painted on the road at the curb: LOOK RIGHT or LOOK LEFT, with an arrow.',
      smell:'Wet pavement.',
      hear:'Beeping crossing signals and the "tick-tick" sound for people who can\'t see.',
      touch:'Bumpy paving at the curb edge that warns people who are blind.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Driving on the left','In Britain, cars drive on the **left** side of the road, and the driver sits on the right.'],
      ['Why the left?','One popular story: long ago, riders kept to the left so their right sword hand faced oncoming strangers.'],
      ['Not alone','About a third of the world\'s people live in places that drive on the left, including Japan, India and Australia.'],
      ['Zebra crossings','Black-and-white striped crossings with flashing yellow globes are called **zebra crossings**. Cars must stop for walkers.'],
      ['Belisha beacons','Those flashing yellow globes are called **Belisha beacons**, named after a government minister.'],
      ['Visitor tip','Always look BOTH ways, no matter what country you\'re in.']
    ],
    wow:'Wow...Who Knew? Sweden switched from driving on the left to the right overnight in 1967. Everyone changed sides at 5 a.m.!'
  },
  { id:'cab', type:'find', short:true, dir:'left', cat:'City Life · Brain Power', emoji:'🚖', name:'Black Cab',
    wiki:'Hackney_carriage', q:'london black cab taxi', sound:'snap',
    call:'Look left! A rounded black taxi… and the driver knows EVERY street by heart!',
    senses:{
      see:'A tall, rounded black taxi with a yellow "TAXI" sign on top.',
      smell:'Clean leather seats.',
      hear:'The click of the meter and the friendly chat of the driver, called a **cabbie**.',
      touch:'Roomy seats facing each other in the back.',
      taste:'Not for tasting!'
    },
    learn:[
      ['The Knowledge','To drive a black cab, drivers must pass a test called **The Knowledge**, memorizing about **25,000 streets**.'],
      ['Years of study','Learning The Knowledge often takes **3 to 4 years**, riding around on scooters to learn every route.'],
      ['Bigger brains?','Scientists found that the part of the brain used for memory and maps, the **hippocampus**, grew bigger in cab drivers.'],
      ['Tall roof','Black cabs were designed tall so passengers wearing top hats could ride comfortably.'],
      ['Turn on a dime','A black cab can make a tight U-turn in a very small space.'],
      ['Say it','The trunk of a car is called the **boot** in England, and the hood is the **bonnet**.']
    ],
    wow:'Wow...Who Knew? Black cab drivers must learn not just streets, but landmarks like theaters, hospitals and restaurants too.'
  },
  { id:'tube', type:'find', dir:'down', cat:'City Life · History', emoji:'🚇', name:'The Tube',
    wiki:'London_Underground', q:'london underground roundel station', sound:'thunder',
    call:'Look down those stairs! See the red circle with a blue bar? "Mind the gap!"',
    senses:{
      see:'The famous red circle sign with a blue bar, called the **roundel**, and a colorful map of train lines.',
      smell:'Warm, dusty underground air.',
      hear:'"Mind the gap!" A voice warns you to step over the space between the train and the platform.',
      touch:'A rush of warm air as a train arrives through the round tunnel.',
      taste:'Not for tasting!'
    },
    learn:[
      ['World\'s oldest','The London Underground opened in **1863**, the first underground railway in the world.'],
      ['The Tube','People call it **"the Tube"** because many tunnels are round, like tubes.'],
      ['Mind the gap','The famous announcement has been warning riders since the late **1960s**.'],
      ['Famous map','The Tube map shows lines as straight, colorful lines instead of real distances, a design copied worldwide.'],
      ['Wartime shelters','During World War II, thousands of Londoners slept in Tube stations to stay safe from bombs.'],
      ['Say it','To ride, you "tap in" and "tap out" with a card called an **Oyster card**, or your phone.']
    ],
    wow:'Wow...Who Knew? There are dozens of abandoned "ghost stations" hidden under London.'
  },
  { id:'guard', type:'surprise', dir:'ahead', cat:'Culture · Manners', emoji:'💂', name:'Royal Guard!',
    wiki:'King%27s_Guard', q:'kings guard bearskin buckingham palace', sound:'snap',
    call:'Look ahead! A soldier in a giant fuzzy black hat is marching straight toward you, and he just shouted!',
    easyCall:'Look ahead at the royal guards in their tall fuzzy hats! Let\'s learn the rules for visiting them.',
    choice:{
      q:'A Royal Guard is marching your way and shouts "Make way!" What do you do?',
      options:[
        {t:'Stand in front of him for a selfie', ok:false, why:'Guards are real soldiers on duty. They will shout and march right through if people block their path.'},
        {t:'Step aside right away and give him space, then watch respectfully', ok:true, why:'Yes! When a guard says "Make way," move. You can take photos from a respectful distance.'},
        {t:'Try to make him laugh', ok:false, why:'Guards are trained to stay serious and focused. Teasing them is rude, and touching them is not allowed.'}
      ]
    },
    senses:{
      see:'Bright red jackets, shiny buttons and tall, fuzzy black hats called **bearskins**.',
      smell:'Polished leather and horses, if the mounted guards ride by.',
      hear:'Stomping boots, shouted commands and marching band music.',
      touch:'No touching guards or their horses!',
      taste:'Not for tasting!'
    },
    learn:[
      ['Real soldiers','The guards at Buckingham Palace are real, trained soldiers protecting the royal family.'],
      ['The bearskin','Their tall hats are about **18 inches** tall and traditionally made from real bear fur.'],
      ['Changing the Guard','A famous ceremony called the **Changing of the Guard** happens outside Buckingham Palace, with a marching band.'],
      ['Buckingham Palace','The palace has **775 rooms**, including 78 bathrooms!'],
      ['Flag clue','When the King is home, the Royal Standard flag flies over the palace.'],
      ['Say it','"Brilliant!": in England this often just means "Great!"']
    ],
    wow:'Wow...Who Knew? Guards sometimes stamp their feet or march back and forth to stay alert while standing on duty for hours.'
  },
  { id:'towerbridge', type:'find', dir:'ahead', cat:'Landmark · Engineering', emoji:'🌉', name:'Tower Bridge',
    wiki:'Tower_Bridge', q:'tower bridge london raised', sound:'water',
    call:'Look ahead, down the river! The middle of that bridge is RISING into the air!',
    senses:{
      see:'A bridge with two tall towers, and the road in the middle splitting and lifting up so a tall ship can pass.',
      smell:'River water and city air.',
      hear:'Warning bells as the road lifts.',
      touch:'Up in the walkway, a glass floor lets you look straight down at traffic!',
      taste:'Not for tasting!'
    },
    learn:[
      ['Opened 1894','Tower Bridge opened in **1894**.'],
      ['It opens!','The road splits and lifts, a design called a **bascule bridge**, letting tall ships through.'],
      ['How often?','It lifts several hundred times a year, and ships get priority over cars.'],
      ['Not London Bridge','Many people mix it up with London Bridge, which is a plainer bridge just upstream.'],
      ['Steam power','It was first lifted by steam engines. Today it uses electric motors.'],
      ['Sky walkways','High walkways between the towers now have glass floors for visitors.']
    ],
    wow:'Wow...Who Knew? In 1952, a London bus driver had to jump his double-decker across the gap when the bridge started opening with his bus on it!'
  },
  { id:'thames', type:'find', dir:'right', cat:'Nature in the City', emoji:'🌊', name:'The River Thames',
    wiki:'River_Thames', q:'river thames london view', sound:'water',
    call:'Look right! A wide river flowing right through the city. Is the water going up or down?',
    senses:{
      see:'A wide, brownish river with boats, bridges and a beach of mud and pebbles at low tide.',
      smell:'Muddy, salty river air.',
      hear:'Tour boats, seagulls and water slapping against the stone walls.',
      touch:'At low tide, people search the muddy shore for old treasures.',
      taste:'Never drink river water!'
    },
    learn:[
      ['A tidal river','The Thames in London rises and falls with the ocean tides, by more than **20 feet** twice a day!'],
      ['Long river','It flows about **215 miles** across England to the North Sea.'],
      ['Mudlarking','At low tide, people called **mudlarks** search the shore for old coins, pottery and pipes, some from Roman times.'],
      ['Came back to life','In the 1950s, it was so polluted that scientists called it "biologically dead." Now seals and even seahorses live in it!'],
      ['Flood barrier','The giant **Thames Barrier** can close to protect London from flooding.'],
      ['Roman start','The Romans founded London, called **Londinium**, on the Thames almost 2,000 years ago.']
    ],
    wow:'Wow...Who Knew? Seals, porpoises and even the occasional whale have been spotted swimming in the Thames.'
  },
  { id:'fishchips', type:'find', dir:'left', cat:'Food', emoji:'🐟', name:'Fish and Chips',
    wiki:'Fish_and_chips', q:'fish and chips london', sound:'snap',
    call:'Look left, at that shop. Mmm, smell that? Fish and chips!',
    senses:{
      see:'Golden, crispy battered fish with a pile of thick-cut fries, called **chips**.',
      smell:'Hot fried batter and malt vinegar.',
      hear:'Sizzling oil in the fryer.',
      touch:'A hot paper wrapper, crunchy batter and soft, flaky fish inside.',
      taste:'Crispy, salty and delicious, often with a squeeze of lemon, vinegar and mushy peas.'
    },
    learn:[
      ['A British classic','Fish and chips became a popular meal in the 1800s.'],
      ['Chips, not fries','In England, "chips" means fries. Potato chips are called **crisps**.'],
      ['The fish','The most common fish used are **cod** and **haddock**.'],
      ['Newspaper wrap','Fish and chips used to be wrapped in old newspaper to keep them warm.'],
      ['Mushy peas','A popular side is **mushy peas**, green peas mashed into a thick paste.'],
      ['Say it','"Cheers!": in England, it can mean "thanks" as well as a toast.']
    ],
    wow:'Wow...Who Knew? During World War II, fish and chips were one of the few foods in Britain that were never rationed.'
  },
  { id:'ravens', type:'find', dir:'right', cat:'History · Animals', emoji:'🐦‍⬛', name:'Ravens of the Tower',
    wiki:'Ravens_of_the_Tower_of_London', q:'ravens tower of london', sound:'screech',
    call:'Look right, on the castle lawn. Giant black birds hopping around like they own the place!',
    senses:{
      see:'Big, glossy black ravens strutting across the grass in front of an ancient stone castle.',
      smell:'Fresh-cut grass and old stone.',
      hear:'Deep croaking calls, and some ravens even copy human words!',
      touch:'Don\'t touch. Ravens have strong beaks and may bite.',
      taste:'No tasting! The ravens get meat and biscuits soaked in blood from their keeper.'
    },
    learn:[
      ['The legend','Legend says that if the ravens ever leave the **Tower of London**, the kingdom will fall.'],
      ['Six plus one','At least **six** ravens are always kept at the Tower, plus a spare or two, just in case.'],
      ['The Ravenmaster','A special guard called the **Ravenmaster** takes care of them.'],
      ['The Tower','The Tower of London is a castle almost **1,000 years** old that has been a palace, a prison and a treasury.'],
      ['Crown Jewels','The royal crowns and jewels are kept safe inside the Tower.'],
      ['Smart birds','Ravens are among the smartest birds. They can solve puzzles and recognize faces.']
    ],
    wow:'Wow...Who Knew? Each Tower raven has a name, and some have lived there for more than 20 years.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('london', {
 "bigben": "Why is the bell called Big Ben? Nobody knows for sure! It may be named after **Sir Benjamin Hall**, who oversaw the work, or a famous boxer named Ben Caunt.",
 "bus": "Why have two decks? Two levels carry more passengers on narrow, crowded streets without making the bus any longer.",
 "phonebox": "Why are some phone boxes still standing? Many are protected as historic landmarks, so they can't be torn down.",
 "lookright": "Why does Britain drive on the left? It's a very old custom from the days of horses and carriages, and it became the law in 1835.",
 "cab": "Why memorize streets instead of using GPS? The test proves drivers know the fastest routes, even when GPS gets confused by London's tangled streets.",
 "tube": "Why do they say \"Mind the gap\"? On curved platforms, there's a wide space between the train and the edge that people could step into.",
 "guard": "Why don't the guards move or smile? They're soldiers on duty, trained to stay alert and focused no matter what.",
 "towerbridge": "Why does the bridge open? Tall ships needed to reach the docks upriver. When it was built, London was one of the busiest ports in the world.",
 "thames": "Why does the river rise and fall? The Thames connects to the sea, so ocean **tides** push water up the river and pull it back out twice a day.",
 "fishchips": "Why fish and chips? Fresh fish from the sea and potatoes were cheap and filling, a perfect meal for working families in the 1800s.",
 "ravens": "Why keep ravens at the Tower? Legend says the kingdom will fall if they leave, so the ravens are well cared for, and their flight feathers are trimmed."
});
