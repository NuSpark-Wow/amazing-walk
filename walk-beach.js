/* An Amazing Walk — THE BEACH */
registerWalk({
  id:'beach',
  askExample:'Why is the ocean salty?',
  scene:{kind:'nature', far:'ocean', mid:'none', near:'palms', nearColor:'#3f8f4a', ground:'#ecd7a6', path:'#d6bd88', plants:'shells'},
  briefing:`Welcome to the beach! We're walking along the shoreline where the land meets the ocean. This line is always moving, because the <b>tide</b> (the daily rise and fall of the sea) comes in and goes out about twice a day. Watch the sand, the water and the sky!`,
  weather:['Sunny and breezy, 82°F','Clear and hot, 90°F','Cloudy with a sea breeze, 72°F'],
  pack:[
    {id:'water', e:'💧', n:'Water bottle', tip:'Sun, wind and salt air dry you out fast.'},
    {id:'sun',   e:'🧴', n:'Sunscreen',    tip:'Sand and water reflect sunlight, so you can burn even under an umbrella.'},
    {id:'bucket',e:'🪣', n:'Bucket',       tip:'Great for looking at tide pool creatures. Always put them back where you found them.'},
    {id:'shoes', e:'🩴', n:'Water shoes',  tip:'They protect your feet from sharp shells and hot sand.'},
    {id:'camera',e:'📷', n:'Camera',       tip:'Sunrise and sunset light make the beach glow.'},
    {id:'binos', e:'🔭', n:'Binoculars',   tip:'Watch for dolphins and pelicans out over the water.'}
  ],
  events:[
  { id:'starfish', type:'find', short:true, dir:'down', cat:'Animal · Sea Life', emoji:'⭐', name:'Sea Star',
    wiki:'Starfish', q:'sea star in tide pool', sound:'water',
    call:'Look down, in that tide pool between the rocks. Something orange is clinging there!',
    senses:{
      see:'A five-armed orange sea star stuck to a rock in a small pool left behind by the tide.',
      smell:'Salty, fishy ocean air, the classic tide pool smell.',
      hear:'Water trickling between rocks and waves crashing just beyond.',
      touch:'If you gently touch the top, it feels rough and bumpy. Never pull one off a rock. It can tear its feet.',
      taste:'No tasting! Sea stars eat clams and mussels.'
    },
    learn:[
      ['Not a fish','People used to call it a starfish, but it\'s not a fish at all. It\'s related to sea urchins and sand dollars.'],
      ['Superpower','Many sea stars can regrow a lost arm. Some can even regrow a whole new body from one arm!'],
      ['Weird eating','To eat a clam, it pulls the shell open a tiny bit, then pushes its **stomach** out of its body and into the shell.'],
      ['Tiny feet','Hundreds of tiny **tube feet** under each arm work like suction cups.'],
      ['What is a tide pool?','A pool of seawater left in the rocks when the tide goes out, a mini-ocean full of life.'],
      ['Eye spots','It has a simple eye at the tip of each arm that senses light and dark.']
    ],
    wow:'Wow...Who Knew? Sea stars have no brain and no blood. They pump seawater through their bodies instead.'
  },
  { id:'gull', type:'find', short:true, dir:'up', cat:'Animal · Bird', emoji:'🐦', name:'Herring Gull',
    wiki:'American_herring_gull', q:'herring gull beach', sound:'screech',
    call:'Look up! That noisy bird is circling right over your head…',
    senses:{
      see:'A big white and gray bird with pink legs and a yellow bill with a red spot near the tip.',
      smell:'Gulls follow the smell of food, including YOUR lunch.',
      hear:'A loud "kee-ow, kee-ow!" plus laughing calls. Gulls are some of the noisiest birds at the beach.',
      touch:'Don\'t touch or feed them. Gulls will snatch food right out of people\'s hands.',
      taste:'No tasting! Gulls eat fish, crabs, clams and leftovers.'
    },
    learn:[
      ['No such thing as a "seagull"','"Seagull" is a nickname. There are dozens of kinds of gulls, and the herring gull is one of the most common.'],
      ['Drinking salt water','Gulls can drink seawater. Special **glands** above their eyes pull out the extra salt, which drips out of their nose!'],
      ['The red spot','Chicks peck the red spot on a parent\'s bill to ask for food.'],
      ['Clever birds','Some gulls drop clams onto rocks to crack them open.'],
      ['Habitat','Coasts, lakes and even city parking lots across North America.'],
      ['Why not feed them?','Feeding gulls makes them bold and messy, and bread is junk food for birds.']
    ],
    wow:'Wow...Who Knew? Young gulls are brown and speckled, and it takes about four years for them to get their clean white and gray adult feathers.'
  },
  { id:'crab', type:'find', short:true, dir:'left', cat:'Animal · Sea Life', emoji:'🦀', name:'Ghost Crab',
    wiki:'Ghost_crab', q:'ghost crab on sand beach', sound:'leaves',
    call:'Look left! Something just zipped sideways across the sand!',
    senses:{
      see:'A sand-colored crab with eyes on tall stalks, running sideways and then vanishing into a hole.',
      smell:'Nothing special. Ghost crabs blend in with the smell of the sand.',
      hear:'Some ghost crabs make a raspy sound by rubbing their claws together.',
      touch:'Best not to grab one. Those claws pinch!',
      taste:'No tasting! Ghost crabs eat insects, baby turtles and anything washed up.'
    },
    learn:[
      ['The name','It\'s pale like the sand and disappears so fast it seems like a ghost.'],
      ['Speedster','Ghost crabs can scuttle up to about **10 miles per hour**, one of the fastest crabs.'],
      ['Burrows','They dig holes in the sand, sometimes 3 or 4 feet deep, to stay cool and safe.'],
      ['Night life','They\'re mostly **nocturnal** (active at night). Look for their holes during the day.'],
      ['Eye stalks','Their eyes stand on stalks and can see in almost every direction.'],
      ['Breathing','They have gills but live on land. They wet their gills with moisture from the sand.']
    ],
    wow:'Wow...Who Knew? Crabs walk sideways because their legs bend best that way, so it\'s the fastest way for them to move.'
  },
  { id:'fa1', type:'false', short:true, dir:'up', call:'Look up! Is that a big bird?', reveal:'Nope, just somebody\'s kite. Good eye, though!' },
  { id:'pelican', type:'find', short:true, dir:'right', cat:'Animal · Bird', emoji:'🦤', name:'Brown Pelican',
    wiki:'Brown_pelican', q:'brown pelican diving', sound:'water',
    call:'Look right, over the water. Watch that big bird… SPLASH! It just dove in!',
    senses:{
      see:'A large brown bird with a long bill and a stretchy pouch underneath, folding its wings and plunging into the sea.',
      smell:'Fishy! Pelicans are seafood lovers.',
      hear:'A big SPLASH. Adult pelicans are mostly silent.',
      touch:'Never touch. Fishing line and hooks often hurt pelicans, so never leave fishing gear behind.',
      taste:'No tasting! Pelicans eat small fish like menhaden and anchovies.'
    },
    learn:[
      ['Dive bomber','Brown pelicans spot fish from the air and dive headfirst, sometimes from **60 feet** up.'],
      ['The pouch','Its pouch can scoop up about **3 gallons** of water. It drains the water out, then swallows the fish.'],
      ['Air cushions','Air sacs under its skin act like bubble wrap, cushioning the crash into the water.'],
      ['A comeback story','In the 1960s and \'70s, a pesticide called **DDT** made their eggshells too thin. After DDT was banned, pelicans recovered.'],
      ['Habitat','Warm coasts of the Atlantic, Gulf and Pacific.'],
      ['Flying in lines','They often glide in a line just above the waves, riding the air the waves push up.']
    ],
    wow:'Wow...Who Knew? The brown pelican is Louisiana\'s state bird, and it\'s even on the state flag.'
  },
  { id:'rip', type:'surprise', short:true, dir:'ahead', cat:'Ocean · Safety', emoji:'🌊', name:'Rip Current!',
    wiki:'Rip_current', q:'rip current warning sign beach', prefer:'serper', sound:'water',
    call:'Look ahead, at the water. See that calm-looking gap where the waves aren\'t breaking?',
    easyCall:'Look ahead at the water! Let\'s learn to spot a rip current from the safety of the sand.',
    choice:{
      q:'You\'re swimming and suddenly the water is pulling you away from shore. What do you do?',
      options:[
        {t:'Swim as hard as I can straight back to the beach', ok:false, why:'Swimming against a rip current tires out even strong swimmers. That\'s the most dangerous choice.'},
        {t:'Stay calm, float, and swim sideways, parallel to the beach, then angle back in. Wave and yell for help', ok:true, why:'Yes! Rip currents are narrow. Swim sideways to escape the pull, or float and signal for a lifeguard.'},
        {t:'Dive under the water to escape it', ok:false, why:'Rip currents pull along the surface and below. Diving wastes energy and air.'}
      ]
    },
    senses:{
      see:'A gap in the breaking waves, darker or murky water, or foam moving straight out to sea. That can be a rip current.',
      smell:'Salty spray.',
      hear:'Waves crashing on either side of the calm-looking channel.',
      touch:'In the water, you\'d feel a strong pull away from shore.',
      taste:'Salty! Ocean water is about **3.5%** salt.'
    },
    learn:[
      ['What is a rip current?','A narrow, fast channel of water flowing away from the beach, like a river in the ocean.'],
      ['Sneaky danger','The water can look calmer than the waves around it, which tricks people into swimming there.'],
      ['Speed','Some rip currents move faster than an Olympic swimmer.'],
      ['It won\'t pull you under','A rip current pulls you OUT, not down. Staying calm and floating saves energy.'],
      ['Best safety tip','Swim near a lifeguard, and check the beach warning flags before going in.'],
      ['Helping someone','If someone else is caught, don\'t swim after them. Get a lifeguard or throw something that floats.']
    ],
    wow:'Wow...Who Knew? Many people call them "riptides," but scientists say that name is wrong. Rip currents aren\'t caused by tides.'
  },
  { id:'sanddollar', type:'find', dir:'down', cat:'Animal · Sea Life', emoji:'🪙', name:'Sand Dollar',
    wiki:'Sand_dollar', q:'sand dollar on beach', sound:'water',
    call:'Look down at the wet sand. A perfect round "coin" with a flower on it!',
    senses:{
      see:'A flat, round disk with a five-petal flower pattern. White ones are skeletons. Living ones are purple or brown and fuzzy.',
      smell:'A white, dried one smells like nothing. A living one smells like the sea.',
      hear:'Shake a dried one gently and you might hear a rattle. Those are tiny jaw pieces inside!',
      touch:'Living ones feel fuzzy, covered in tiny moving spines. Dried ones are smooth and brittle.',
      taste:'No tasting!'
    },
    learn:[
      ['A cousin of the sea star','Sand dollars are related to sea stars and sea urchins. They\'re a kind of flat sea urchin.'],
      ['Living or not?','If it\'s fuzzy and its spines move, it\'s alive. Put it back gently in the water.'],
      ['How it eats','Tiny spines and hairs pass bits of food along to its mouth, in the center underneath.'],
      ['The flower','The petal pattern is made of tiny holes it uses to breathe.'],
      ['Weighing itself down','Young sand dollars swallow heavy sand grains to help them stay put in rough waves.'],
      ['Leave the living','In many places, taking a live sand dollar from the beach is against the law.']
    ],
    wow:'Wow...Who Knew? Scientists can tell a sand dollar\'s age by counting rings on its shell plates, like tree rings.'
  },
  { id:'horseshoe', type:'find', dir:'down', cat:'Animal · Living Fossil', emoji:'🛡️', name:'Horseshoe Crab',
    wiki:'Atlantic_horseshoe_crab', q:'atlantic horseshoe crab on beach', sound:'water',
    call:'Look down, near the waterline. Is that a helmet with a tail?',
    senses:{
      see:'A brown, helmet-shaped shell with a long, pointy tail.',
      smell:'Like the ocean, or very fishy if it washed up long ago.',
      hear:'Silent. They move slowly along the sand.',
      touch:'If one is flipped over, you can gently turn it back by the edge of its shell, never by its tail.',
      taste:'No tasting!'
    },
    learn:[
      ['Not really a crab','It\'s more closely related to spiders and scorpions than to crabs!'],
      ['Living fossil','Horseshoe crabs have been around for about **450 million years**, long before dinosaurs.'],
      ['Blue blood','Their blood is blue, and medicine makers use it to test that vaccines and shots are germ-free.'],
      ['The tail','The tail is called a **telson**. It\'s used to steer and flip over, not to sting.'],
      ['Beach party','In late spring, they crowd beaches like Delaware Bay to lay millions of tiny green eggs.'],
      ['Bird food','Migrating birds called red knots fly thousands of miles and depend on those eggs for fuel.']
    ],
    wow:'Wow...Who Knew? A horseshoe crab has ten eyes, including some on its tail.'
  },
  { id:'jelly', type:'surprise', short:true, dir:'right', cat:'Animal · Safety', emoji:'🎈', name:'Portuguese Man o\' War!',
    wiki:'Portuguese_man_o%27_war', q:'portuguese man o war washed up beach', sound:'water',
    call:'Look right! A shiny blue balloon washed up on the sand…',
    easyCall:'Look right, from a safe distance. A blue sea creature washed up. Let\'s learn why we never touch it!',
    choice:{
      q:'A blue, balloon-like creature with long blue strings is lying on the sand. What do you do?',
      options:[
        {t:'Pop it with a stick. It looks dead anyway', ok:false, why:'Its tentacles can still sting even after it washes up and dies, and they can stick to sticks and shoes.'},
        {t:'Keep away, warn the people near me, and tell a lifeguard', ok:true, why:'Right! Lifeguards may post warnings or close the water when these wash up.'},
        {t:'Pick it up by the balloon part. That part doesn\'t sting', ok:false, why:'The tentacles hang everywhere and are hard to see. Never pick one up.'}
      ]
    },
    senses:{
      see:'A blue-purple, gas-filled float like a balloon, with long blue tentacles trailing behind.',
      smell:'Salty sea smell.',
      hear:'Silent. It floats on the ocean surface, pushed by wind.',
      touch:'NEVER touch! Its sting is extremely painful, even from a dead one.',
      taste:'Never!'
    },
    learn:[
      ['Not a jellyfish','It looks like one, but it\'s actually a **colony**, many tiny animals working together as one creature.'],
      ['Sailing the sea','The float works like a sail. It can\'t swim, so the wind pushes it around the ocean.'],
      ['Super long','Its tentacles usually stretch around 30 feet, and some reach far longer.'],
      ['The name','Its float reminded sailors of an old Portuguese warship under full sail.'],
      ['If stung','Get out of the water, rinse with seawater (not fresh water), carefully remove tentacles with a gloved hand or tweezers, and get help if it\'s bad.'],
      ['Who eats them?','Loggerhead sea turtles eat them without getting hurt!']
    ],
    wow:'Wow...Who Knew? One kind of small fish lives safely among the Man o\' War\'s stinging tentacles, using them as a hiding place.'
  },
  { id:'seaglass', type:'find', dir:'down', cat:'Treasure · Science', emoji:'💚', name:'Sea Glass',
    wiki:'Sea_glass', q:'sea glass on sand', sound:'water',
    call:'Look down, near your toes. A tiny green jewel in the sand!',
    senses:{
      see:'A smooth, frosty piece of green glass, like a little jewel.',
      smell:'Like the sea.',
      hear:'Clink! Pieces tap together as the waves tumble them.',
      touch:'Smooth, rounded edges, no longer sharp at all.',
      taste:'Not for tasting!'
    },
    learn:[
      ['What is it?','Broken glass from old bottles and jars that the ocean has tumbled smooth.'],
      ['Nature\'s rock tumbler','Waves rub the glass against sand and rocks for years, rounding the edges and making it frosty.'],
      ['How long?','A nice piece of sea glass can take **20 to 50 years** or more to form.'],
      ['Rare colors','Green, brown and clear are common. Red, orange and turquoise are very rare.'],
      ['Why it\'s getting rare','Bottles are now made of plastic or get recycled, so less glass ends up in the sea.'],
      ['Frosty skin','The frosted look also comes from salt water slowly pulling chemicals out of the glass surface.']
    ],
    wow:'Wow...Who Knew? Some red sea glass came from old car taillights and fancy dinnerware made long ago.'
  },
  { id:'dolphin', type:'find', dir:'right', cat:'Animal · Mammal', emoji:'🐬', name:'Bottlenose Dolphins',
    wiki:'Common_bottlenose_dolphin', q:'bottlenose dolphins from beach', sound:'water',
    call:'Look right, past the waves. Fins! Lots of fins!',
    senses:{
      see:'Gray backs and curved fins rolling through the waves in a group called a **pod**.',
      smell:'Too far to smell, just salty air.',
      hear:'A "pfffoosh" as they breathe out through their **blowhole**. Underwater, they click and whistle.',
      touch:'Never chase, touch or feed wild dolphins. It\'s against the law in the U.S.',
      taste:'No tasting! Dolphins eat fish, squid and shrimp.'
    },
    learn:[
      ['Mammals, not fish','Dolphins breathe air, are warm-blooded and feed their babies milk.'],
      ['Sharks have side-to-side tails','Dolphin tails move up and down. Shark tails move side to side. Watch the fin to tell them apart!'],
      ['Echolocation','Dolphins make clicks and listen for the echoes to "see" with sound. This is called **echolocation**.'],
      ['Half-asleep','Dolphins rest one half of their brain at a time, so they can keep swimming and breathing.'],
      ['Names','Each dolphin has its own signature whistle, almost like a name.'],
      ['Speed','They can swim around 20 miles per hour in short bursts.']
    ],
    wow:'Wow...Who Knew? Some dolphins carry sea sponges on their beaks to protect them while digging for food on the sea floor.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('beach', {
 "starfish": "Why does it live in tide pools? Tide pools trap seawater and food when the tide goes out, and the rocks give it something to grip.",
 "gull": "Why are gulls so noisy? Gulls live in big groups and use calls to warn each other, argue over food and find their mates and chicks.",
 "crab": "Why does it run sideways? Its legs bend out to the sides of its body, so sideways is the fastest way to go.",
 "pelican": "Why does it dive headfirst? Hitting the water fast stuns fish near the surface and gets the bird deep enough to scoop them up.",
 "rip": "Why do rip currents form? Waves push water up onto the beach, and it has to flow back out to sea, often rushing through a gap in a **sandbar**.",
 "sanddollar": "Why is it so flat? A flat shape helps it stay put on the sandy bottom and lets it partly bury itself.",
 "horseshoe": "Why does it crawl up on beaches? In spring, females come ashore at high tide to lay eggs in the sand, where the sun keeps them warm.",
 "jelly": "Why does it wash up on beaches? It can't swim. Strong winds blowing toward land push its sail-like float onto the sand.",
 "seaglass": "Why is it frosty instead of shiny? Years of tumbling in sand scratch the surface, and salt water slowly pulls chemicals out of the glass.",
 "dolphin": "Why do dolphins leap out of the water? Scientists think they jump to travel faster, spot fish, talk to each other, shake off pests or just play."
});
