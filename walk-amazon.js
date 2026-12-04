/* An Amazing Walk — AMAZON RIVER (rainforest trail along the riverbank) */
registerWalk({
  id:'amazon',
  askExample:'Why is the Amazon called the lungs of the Earth?',
  scene:{kind:'nature', far:'river', mid:'none', near:'jungle', nearColor:'#2f7a3a', ground:'#4f6b2e', path:'#7a5c3a', plants:'ferns'},
  briefing:`Welcome to the <b>Amazon rainforest</b> in South America! We're walking a muddy trail along the Amazon River, the biggest river on Earth by how much water it carries. The rainforest is home to millions of kinds of plants and animals, so look everywhere: up in the trees, down at your feet and out on the water!`,
  weather:['Hot and humid, 90°F','Steamy and cloudy, 86°F','Warm with passing showers, 84°F'],
  pack:[
    {id:'water', e:'💧', n:'Water bottle',   tip:'In humid heat you sweat a lot, even when you don\'t feel it.'},
    {id:'rain',  e:'🧥', n:'Rain poncho',    tip:'It rains almost every day in the rainforest, often in sudden downpours.'},
    {id:'boots', e:'🥾', n:'Rubber boots',   tip:'Trails here are muddy, and boots help protect against bites and stings.'},
    {id:'bug',   e:'🦟', n:'Bug spray',      tip:'Mosquitoes love the warm, wet rainforest.'},
    {id:'binos', e:'🔭', n:'Binoculars',     tip:'Many animals live high in the treetops, 100 feet up.'},
    {id:'guide', e:'🧭', n:'A local guide',  tip:'Local guides know the trails, the animals and the dangers. Never explore the rainforest alone.'}
  ],
  events:[
  { id:'dolphin', type:'find', short:true, dir:'right', cat:'Animal · Mammal', emoji:'🐬', name:'Pink River Dolphin',
    wiki:'Amazon_river_dolphin', q:'pink amazon river dolphin boto', sound:'water',
    call:'Look right, out on the river. Was that a PINK dolphin?!',
    senses:{
      see:'A pink dolphin with a long, skinny beak and a bumpy forehead, rolling up to breathe.',
      smell:'Muddy river water and wet leaves.',
      hear:'A soft "pfff" as it breathes out through its blowhole.',
      touch:'Never touch or chase wild dolphins.',
      taste:'No tasting! River dolphins eat fish, crabs and even small turtles.'
    },
    learn:[
      ['Why pink?','Many river dolphins turn pinker as they get older, and they flush pinker when excited, like a blush.'],
      ['River life','Called the **boto**, it lives in fresh water, not the ocean.'],
      ['Bendy neck','Unlike ocean dolphins, its neck bones aren\'t joined, so it can turn its head to weave between flooded trees.'],
      ['Flooded forest','During the rainy season, the river floods the forest, and botos swim between tree trunks hunting fish.'],
      ['Echolocation','In muddy water they can\'t see well, so they click and listen for echoes to find food.'],
      ['Legends','Local legends say botos can turn into people at night!']
    ],
    wow:'Wow...Who Knew? The pink river dolphin is the largest river dolphin in the world. Big males can be over 8 feet long.'
  },
  { id:'lily', type:'find', short:true, dir:'left', cat:'Plant · Water', emoji:'🪷', name:'Giant Water Lily',
    wiki:'Victoria_amazonica', q:'victoria amazonica giant water lily pads', sound:'water',
    call:'Look left, in that quiet water. Are those green trays… floating?',
    senses:{
      see:'Huge round green pads with upturned edges, like giant pie pans floating on the water. Some are wider than a person is tall.',
      smell:'At night, its big white flower smells sweet and fruity, like pineapple.',
      hear:'Frogs croaking and insects buzzing around the pads.',
      touch:'The top is smooth, but the underside is covered in sharp spines that protect it from fish.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Giant pads','Its pads can grow about **8 to 10 feet** across.'],
      ['Strong as a raft','Ribs underneath spread weight so well that a pad can hold a small child if the weight is spread out.'],
      ['Color-changing flower','The flower opens white on the first night, then turns pink on the second.'],
      ['Beetle sleepovers','The flower traps beetles overnight so they get covered in pollen, then lets them go to visit another flower.'],
      ['Architecture idea','Its rib pattern inspired the design of a famous glass building in London, the Crystal Palace.'],
      ['Fast growth','A pad can grow about **20 inches** in a single day.']
    ],
    wow:'Wow...Who Knew? The giant water lily\'s flower can make itself warmer than the air around it to attract beetles.'
  },
  { id:'fa1', type:'false', short:true, dir:'up', call:'Look up! Something blue just flashed through the trees!', reveal:'Just a blue morpho butterfly, flashing its bright wings. Beautiful!' },
  { id:'toucan', type:'find', short:true, dir:'up', cat:'Animal · Bird', emoji:'🐦', name:'Toucan',
    wiki:'Toco_toucan', q:'toucan in amazon rainforest', sound:'screech',
    call:'Look up, in that tall tree. A rainbow-colored beak!',
    senses:{
      see:'A black bird with a huge, colorful orange beak almost as long as its body.',
      smell:'It\'s probably after ripe, sweet-smelling fruit.',
      hear:'Croaking, frog-like calls echoing through the trees.',
      touch:'Never touch. That beak is strong enough to crack nuts.',
      taste:'No tasting! Toucans mostly eat fruit, plus insects and lizards.'
    },
    learn:[
      ['Light as a feather','The giant beak is mostly hollow, made of **keratin** (the same stuff as your fingernails), so it\'s surprisingly light.'],
      ['Air conditioner','Scientists found the beak helps toucans cool off by releasing body heat.'],
      ['Fruit tossers','Toucans toss fruit into the air and catch it in their beaks.'],
      ['Seed planters','They swallow fruit seeds and drop them far away, helping new trees grow.'],
      ['Sleeping position','At night they fold their tail up over their back and tuck their beak under their wing.'],
      ['Habitat','Tropical forests of Central and South America.']
    ],
    wow:'Wow...Who Knew? A toucan\'s tongue is long and frayed at the tip, almost like a feather.'
  },
  { id:'howler', type:'find', short:true, dir:'right', cat:'Animal · Mammal', emoji:'🐒', name:'Howler Monkey',
    wiki:'Howler_monkey', q:'howler monkey amazon', sound:'growl',
    call:'Look right, high in the branches! What is making that ROAR?',
    senses:{
      see:'A reddish, shaggy monkey hanging from a branch by its tail.',
      smell:'Musky and earthy. A group of monkeys gets pretty smelly!',
      hear:'A deep, booming roar that sounds like wind howling through a tunnel. It can carry for **3 miles**!',
      touch:'Never touch. Wild monkeys can bite and carry disease.',
      taste:'No tasting! Howlers eat mostly leaves, plus fruit and flowers.'
    },
    learn:[
      ['Loudest land animal?','Howler monkeys are among the loudest land animals on Earth.'],
      ['How so loud?','A special hollow bone in the throat works like a speaker, making their roar boom.'],
      ['Why howl?','Groups howl at dawn to tell other groups, "This part of the forest is ours."'],
      ['Fifth hand','Their tail can grip branches like a hand. It\'s called a **prehensile** tail.'],
      ['Lazy days','Leaves have little energy, so howlers rest or sleep most of the day.'],
      ['Group life','They live in troops of about 5 to 20 monkeys.']
    ],
    wow:'Wow...Who Knew? A howler monkey\'s tail has a bare patch underneath, like a fingertip, to help it grip.'
  },
  { id:'sloth', type:'find', dir:'up', cat:'Animal · Mammal', emoji:'🦥', name:'Three-toed Sloth',
    wiki:'Brown-throated_sloth', q:'three toed sloth hanging tree', sound:'leaves',
    call:'Look up, really slowly… just like that animal hanging upside down!',
    senses:{
      see:'A furry animal hanging upside down from a branch, with a gentle smiling face. Its fur looks slightly green!',
      smell:'Earthy and musty, like wet leaves.',
      hear:'Almost nothing. Sloths are quiet and move very slowly.',
      touch:'Never touch. Despite their sweet faces, sloths have long, sharp claws.',
      taste:'No tasting! Sloths eat leaves.'
    },
    learn:[
      ['Slowest mammal','Sloths move so slowly that many travel less than half a football field in a whole day.'],
      ['Green fur','Tiny plants called **algae** grow in their fur, giving them a green tint that helps them hide in the leaves.'],
      ['Bathroom trip','They climb down about once a week to go to the bathroom on the ground.'],
      ['Great swimmers','Surprisingly, sloths are good swimmers and can hold their breath a long time.'],
      ['Hanging on','Their claws lock onto branches so tightly that they sometimes stay hanging even when asleep.'],
      ['Mini zoo','Moths, beetles and other tiny creatures live in a sloth\'s fur.']
    ],
    wow:'Wow...Who Knew? Some sloths can turn their heads about 270 degrees, three quarters of the way around.'
  },
  { id:'frog', type:'find', dir:'down', cat:'Animal · Amphibian', emoji:'🐸', name:'Poison Dart Frog',
    wiki:'Poison_dart_frog', q:'poison dart frog amazon', sound:'leaves',
    call:'Look down, on that leaf. Bright blue and black! Don\'t touch!',
    senses:{
      see:'A tiny frog, smaller than your thumb, with super bright colors.',
      smell:'No smell, but its skin holds powerful toxins.',
      hear:'Soft buzzing or chirping calls.',
      touch:'DON\'T touch! Some kinds have poison in their skin.',
      taste:'NEVER!'
    },
    learn:[
      ['Warning colors','Their bright colors say "Don\'t eat me!" Scientists call this **warning coloration**.'],
      ['The name','Some Indigenous hunters wiped the toxin of a few species on their blow-gun darts.'],
      ['Poison from food','Wild frogs get their poison from the insects they eat. Frogs raised in zoos are not poisonous.'],
      ['Piggyback parents','After the eggs hatch, a parent carries the tadpoles on its back to tiny pools of water in plants.'],
      ['What is an amphibian?','An **amphibian** starts life in water and later lives on land, like frogs and salamanders.'],
      ['Medicine clues','Scientists study frog toxins to learn how to make new medicines.']
    ],
    wow:'Wow...Who Knew? One of the most poisonous animals on Earth, the golden poison frog, is only about 2 inches long.'
  },
  { id:'caiman', type:'surprise', short:true, dir:'left', cat:'Reptile · Safety', emoji:'🐊', name:'Caiman on the Bank!',
    wiki:'Black_caiman', q:'black caiman riverbank amazon', sound:'water',
    call:'Look left, at the riverbank. That log just opened its eyes!',
    easyCall:'Look left, way down the riverbank. A caiman is sunning itself, safely far away.',
    choice:{
      q:'A caiman is lying on the muddy bank just a few steps from the trail. What do you do?',
      options:[
        {t:'Throw a stick to see if it moves', ok:false, why:'Never bother a wild reptile. Caimans can lunge surprisingly fast over short distances.'},
        {t:'Move away from the water\'s edge, give it lots of space, and let the guide lead', ok:true, why:'Right! Most caimans avoid people. Give them space and stay back from the edge.'},
        {t:'Get close for a photo. It looks asleep', ok:false, why:'Caimans often lie perfectly still while wide awake. Still doesn\'t mean safe.'}
      ]
    },
    senses:{
      see:'A dark, scaly reptile like a small alligator, with just its eyes and nose above the water, or sunning on the bank.',
      smell:'Muddy, swampy riverbank.',
      hear:'A splash as it slides into the water.',
      touch:'Never! Its back is covered in hard, bony plates.',
      taste:'No tasting! Caimans eat fish, birds and other animals.'
    },
    learn:[
      ['What is a caiman?','A **caiman** is a relative of alligators that lives in Central and South America.'],
      ['Big ones','The **black caiman** of the Amazon can grow over 13 feet long.'],
      ['Cold-blooded','Like all reptiles, caimans bask in the sun to warm up.'],
      ['Night hunters','They hunt mostly at night. Guides find them by spotting their glowing eyes with flashlights.'],
      ['Built-in goggles','A clear eyelid covers their eyes underwater like swim goggles.'],
      ['Ecosystem helpers','By eating sick and weak fish, caimans help keep river life healthy.']
    ],
    wow:'Wow...Who Knew? A caiman\'s eyes glow red at night when a flashlight hits them.'
  },
  { id:'ants', type:'find', dir:'down', cat:'Animal · Insect', emoji:'🐜', name:'Leafcutter Ants',
    wiki:'Leafcutter_ant', q:'leafcutter ants carrying leaves', sound:'leaves',
    call:'Look down at the trail. The leaves are… walking?!',
    senses:{
      see:'A long parade of ants, each carrying a piece of leaf bigger than itself over its head like a little green sail.',
      smell:'Freshly cut leaves.',
      hear:'Put your ear close and you might hear a faint crunching as they cut leaves.',
      touch:'Don\'t touch. Their jaws are strong and can bite.',
      taste:'No tasting! Funny thing: the ants don\'t eat the leaves either.'
    },
    learn:[
      ['Ant farmers','The ants chew the leaves into mush and use it to grow a **fungus** underground. The fungus is their food!'],
      ['Super strong','A leafcutter ant can carry around **50 times** its own body weight.'],
      ['Giant cities','One colony can hold millions of ants, with tunnels spreading under the ground.'],
      ['Job titles','Different-sized ants have different jobs: cutters, carriers, gardeners and soldiers.'],
      ['Hitchhikers','Tiny ants ride on top of the leaves to guard the carriers from flies.'],
      ['Ancient farming','Leafcutter ants have been farming fungus for millions of years, long before people farmed.']
    ],
    wow:'Wow...Who Knew? A leafcutter colony can strip a whole bush of leaves in a single night.'
  },
  { id:'rain', type:'surprise', dir:'up', cat:'Weather · Safety', emoji:'🌧️', name:'Rainforest Downpour!',
    wiki:'Tropical_rainforest_climate', q:'heavy rain amazon rainforest', sound:'thunder', storm:true, prefer:'serper',
    call:'Look up! The sky just went dark. Here comes the rain… a LOT of rain!',
    easyCall:'Look up! A rain cloud is passing over the treetops. Let\'s learn why it rains so much here.',
    choice:{
      q:'A huge downpour starts and the trail along the river is turning into a stream. What do you do?',
      options:[
        {t:'Stay right next to the river to watch the water rise', ok:false, why:'Rivers and streams can rise fast during heavy rain. The edge is the worst place to be.'},
        {t:'Move away from the river to higher ground, stay with your guide, and wait it out', ok:true, why:'Yes! Rainforest storms often pass quickly. Higher ground and a guide keep you safe.'},
        {t:'Run off the trail to find shelter on your own', ok:false, why:'It\'s easy to get lost in the rainforest. Never leave the trail or your group.'}
      ]
    },
    senses:{
      see:'A wall of rain sweeping through the trees, and water pouring off giant leaves.',
      smell:'A fresh, earthy smell rising from the wet forest floor.',
      hear:'A roar of rain drumming on millions of leaves, louder than you\'d think.',
      touch:'Warm rain. It doesn\'t feel cold like rain at home.',
      taste:'Rain is fresh water, but never drink from streams without filtering.'
    },
    learn:[
      ['How much rain?','Parts of the Amazon get around **80 to 120 inches** of rain a year, several times more than most U.S. cities.'],
      ['Rain makers','The trees release so much water vapor through their leaves that they help make their own rain clouds.'],
      ['Flying rivers','Moisture from the Amazon travels on the wind as "flying rivers," bringing rain to farms far away.'],
      ['Layers of the forest','Rain hits the top layer, the **canopy**, and drips slowly down to the forest floor.'],
      ['Drip tips','Many rainforest leaves have pointy "drip tips" that help rain run off quickly.'],
      ['Wet and dry seasons','Even a rainforest has a "dry" season. It just rains a little less.']
    ],
    wow:'Wow...Who Knew? The Amazon River dumps so much fresh water into the ocean that the sea stays less salty for miles offshore.'
  },
  { id:'piranha', type:'find', dir:'down', cat:'Animal · Fish', emoji:'🐟', name:'Red-bellied Piranha',
    wiki:'Red-bellied_piranha', q:'red bellied piranha teeth', sound:'water',
    call:'Look down, into the water by the dock. See those silver fish with red bellies?',
    senses:{
      see:'A school of silvery fish with red bellies and rows of sharp, triangle-shaped teeth.',
      smell:'Fishy river water.',
      hear:'Piranhas make barking and drumming sounds underwater using their swim bladder!',
      touch:'Never put your hand in the water near them. Those teeth are razor sharp.',
      taste:'Local people catch and cook piranhas. They\'re said to be bony but tasty.'
    },
    learn:[
      ['Movie myth','Movies show piranhas eating people in seconds. In real life, attacks on people are rare.'],
      ['Mostly scavengers','They often eat dead or injured animals, plus insects, seeds and fish.'],
      ['Safety in numbers','They swim in schools mainly to protect themselves from bigger predators like dolphins and caimans.'],
      ['Teeth','Their teeth fit together like a zipper, and they replace them throughout life.'],
      ['Fishing','Fishermen catch piranhas with a little bit of meat on a hook.'],
      ['Habitat','Rivers and lakes of South America.']
    ],
    wow:'Wow...Who Knew? Piranhas grow new teeth in batches, replacing a whole section of teeth at once.'
  },
  { id:'kapok', type:'find', dir:'ahead', cat:'Plant · Tree', emoji:'🌳', name:'Kapok Tree',
    wiki:'Ceiba_pentandra', q:'giant kapok tree buttress roots amazon', sound:'wind',
    call:'Look ahead. That tree is SO big its roots are taller than you!',
    senses:{
      see:'A giant tree with huge roots spreading out like walls, called **buttress roots**, rising far above the forest.',
      smell:'Damp bark and earthy soil.',
      hear:'Birds and insects buzzing high in its branches.',
      touch:'The bark is smooth and gray. Young trees have sharp spikes on the trunk.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Giant','Kapok trees can grow around **200 feet** tall, poking up above the rest of the forest.'],
      ['Why the big roots?','Rainforest soil is thin, so these **buttress roots** act like supports to keep the giant tree from falling over.'],
      ['Fluffy seeds','Its seed pods are filled with cotton-like fluff once used to stuff life jackets and pillows.'],
      ['Sky apartments','One tree can be home to frogs, birds, insects and plants that live on its branches.'],
      ['Night flowers','Its flowers open at night and are visited by bats.'],
      ['Sacred tree','The Maya people considered the ceiba (kapok) tree sacred.']
    ],
    wow:'Wow...Who Knew? Young kapok trees are speedy growers. They can shoot up as much as 13 feet in a single year.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('amazon', {
 "dolphin": "Why are some dolphins pink? **Blood vessels** near the skin show through, and older dolphins lose their gray color as their skin gets scraped, so they turn pinker.",
 "lily": "Why does the pad have a raised rim? The upturned edge helps push neighboring plants away so the pad gets more sunlight.",
 "toucan": "Why does it have such a big beak? It can reach fruit at the tips of thin branches, and it releases heat to help the bird stay cool.",
 "howler": "Why do they howl at dawn? To tell other troops where they are, so groups don't fight over the same feeding trees.",
 "sloth": "Why are sloths so slow? Leaves give very little energy, so moving slowly saves it. Slow movement also helps sloths go unnoticed by predators like the **harpy eagle**.",
 "frog": "Why is it so brightly colored? Bright colors warn predators that it's poisonous to eat. Scientists call this **warning coloration**.",
 "caiman": "Why does it lie still with its mouth open? Opening its mouth helps it release heat when it gets too warm, a bit like a dog panting.",
 "ants": "Why grow fungus instead of eating leaves? The ants can't digest leaves, but the **fungus** can. The ants eat the fungus instead.",
 "rain": "Why does it rain so much here? Warm air near the **equator** holds lots of water vapor. It rises, cools and falls as rain almost every day.",
 "piranha": "Why do piranhas swim in groups? Safety in numbers! It's harder for dolphins, birds and caimans to catch one fish in a big crowd.",
 "kapok": "Why does it grow so tall? Rising above the other trees gives it full sunlight and lets the wind carry its fluffy seeds far away."
});
