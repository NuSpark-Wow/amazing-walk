/* An Amazing Walk — THE FOREST */
registerWalk(Object.assign({
  briefing: `Welcome to the forest! This is a <b>temperate forest</b>, which means a forest with four seasons: warm summers, cold winters, and leaves that change color in the fall. Keep your eyes and ears open. I'll call out when to look, and you tap the direction. Ready?`,
  weather: ['Sunny with a light breeze, 68°F','Cloudy and cool, 58°F','Misty morning, 54°F, clearing later'],
  events: [
  { id:'pine', type:'find', short:true, dir:'ahead', cat:'Plant · Tree', emoji:'🌲', name:'Eastern White Pine',
    wiki:'Pinus_strobus', q:'eastern white pine tree forest',
    call:'Look ahead! See that giant tree towering over the path?',
    sound:'wind',
    senses:{
      see:'A tall, straight tree with soft, blue-green **needles** (thin leaves that stay green all year). The needles grow in bundles of **five**. Easy trick: W-H-I-T-E has five letters!',
      smell:'Fresh, sharp and clean. That smell comes from natural oils called **terpenes**, which help protect the tree from insects.',
      hear:'Listen to the wind "sigh" through the needles. Thin needles make a soft whooshing sound, very different from big rustling leaves.',
      touch:'The needles are soft and bendy, not prickly like many other pines. Young bark is smooth; old bark is thick, dark and grooved.',
      taste:'Don\'t taste it. Some evergreen trees, like the **yew**, are poisonous, and they can look similar. Never taste plants in the wild.'
    },
    learn:[
      ['Habitat','Grows across the eastern United States and Canada, from Maine to Georgia and west to the Great Lakes.'],
      ['How it survives','It is an **evergreen**, meaning it keeps its needles all winter, so it can make food from sunlight whenever it\'s warm enough.'],
      ['Giant of the East','It\'s the tallest tree in the eastern U.S. Some reach over **150 feet**, about as tall as a 15-story building.'],
      ['History','In colonial times, the biggest white pines were reserved for the British Navy\'s ship **masts** (the tall poles that hold sails).']
    ],
    wow:'Wow...Who Knew? The white pine is the state tree of both Maine and Michigan, and its cones can be up to 8 inches long.'
  },
  { id:'deer', type:'find', short:true, dir:'left', cat:'Animal · Mammal', emoji:'🦌', name:'White-tailed Deer',
    wiki:'White-tailed_deer', q:'white-tailed deer in forest',
    call:'Hey, look left! Something\'s moving in the ferns…',
    sound:'snap',
    senses:{
      see:'A reddish-brown deer with big ears and a white patch under its tail. When it\'s scared, it lifts its tail like a white **flag** to warn other deer.',
      smell:'You probably can\'t smell it, but it can smell you! Deer have a powerful sense of smell and often sniff the air before you even see them.',
      hear:'Listen for a sharp "snort" or a stomp of the hoof. That\'s an alarm signal that says "danger nearby!"',
      touch:'Don\'t touch. Deer are wild animals. Their summer coat is short and reddish; their winter coat is thicker, grayer and full of hollow hairs that trap heat.',
      taste:'Not for tasting! But here\'s what deer taste: leaves, twigs, acorns, berries and even mushrooms.'
    },
    learn:[
      ['Habitat','Found in almost every U.S. state. They love the **edge** of the forest, where woods meet fields.'],
      ['Diet','They are **herbivores**, meaning they eat only plants: leaves, acorns, twigs and grasses.'],
      ['Superpower','They can run about **30 miles per hour** and leap over an 8-foot fence.'],
      ['Safety','Never approach a deer, especially a fawn. Its mother is usually close by, just out of sight.']
    ],
    wow:'Wow...Who Knew? Male deer grow brand-new antlers every year, then drop them every winter. Antlers are one of the fastest-growing body tissues in nature.'
  },
  { id:'fa1', type:'false', short:true, dir:'right', call:'Look right! Did something just move?', reveal:'Nope! Just the wind in the leaves. Good looking, though!' },
  { id:'woodpecker', type:'find', short:true, dir:'up', cat:'Animal · Bird', emoji:'🐦', name:'Pileated Woodpecker',
    wiki:'Pileated_woodpecker', q:'pileated woodpecker on tree',
    call:'Look up! Hear that knocking way up the trunk?',
    sound:'drum',
    senses:{
      see:'A crow-sized black bird with white stripes and a bright red **crest** (the pointy tuft of feathers on its head). Look for big, rectangle-shaped holes in the tree.',
      smell:'Sniff near the holes and you might smell fresh, damp sawdust, the wood chips the woodpecker has chiseled out.',
      hear:'Loud, fast drumming, more than 10 hits a second! Woodpeckers drum to claim their territory, like knocking on a door that says "this tree is mine."',
      touch:'Don\'t touch the bird, but feel the wood chips on the ground below its holes. They\'re rough and splintery.',
      taste:'No tasting! The woodpecker\'s favorite food is **carpenter ants** hiding inside dead trees.'
    },
    learn:[
      ['Habitat','Lives in big, mature forests across the eastern U.S., Canada and the Pacific Northwest.'],
      ['Diet','Mostly carpenter ants and beetle larvae, plus berries and nuts.'],
      ['Superpower','Its long, sticky tongue wraps all the way around the inside of its skull, and spongy bone helps protect its brain from all that pounding.'],
      ['Nature connection','Its old holes become homes for owls, ducks, bats and other animals. That makes it a forest **"builder."**']
    ],
    wow:'Wow...Who Knew? The cartoon character Woody Woodpecker was inspired by a woodpecker very much like this one.'
  },
  { id:'fork', type:'fork', short:true, dir:'ahead',
    call:'Look ahead. See where the path splits? Time to choose!'
  },

  /* ----- Creek Trail ----- */
  { id:'moss', type:'find', branch:'creek', dir:'left', cat:'Plant · Moss', emoji:'🟢', name:'Forest Moss',
    wiki:'Moss', q:'green moss on rocks forest',
    call:'Look left, on those rocks by the creek. See the green carpet?',
    sound:'water',
    senses:{
      see:'A thick, soft, bright-green carpet covering rocks and logs. Look closely and you\'ll see tiny leaves, smaller than an eyelash.',
      smell:'Earthy and damp, like the forest after rain.',
      hear:'Moss is silent, but it can soak up sound. That\'s part of why the forest feels so quiet.',
      touch:'Soft and squishy like a sponge, and usually damp. Gently press it and you might squeeze out water.',
      taste:'Don\'t taste it. Moss can hold dirt, germs and tiny creatures.'
    },
    learn:[
      ['Habitat','Grows in shady, damp places all over the world, even in Antarctica.'],
      ['How it survives','Moss has no roots, flowers or seeds. It drinks water right through its leaves and spreads with tiny **spores** (like seeds, but much smaller).'],
      ['Superpower','Some mosses can hold up to **20 times** their own weight in water.'],
      ['Myth buster','"Moss grows only on the north side of trees" is not reliable. It grows wherever it\'s shady and damp.']
    ],
    wow:'Wow...Who Knew? Mosses are some of the oldest land plants on Earth. They were here more than 400 million years ago, before dinosaurs.'
  },
  { id:'quartz', type:'find', branch:'creek', short:true, dir:'down', cat:'Rock · Mineral', emoji:'💎', name:'Quartz in the Creek',
    wiki:'Quartz', q:'quartz pebble in creek',
    call:'Look down, into the water. Something\'s sparkling in the creek bed!',
    sound:'water',
    senses:{
      see:'A white or clear, glassy pebble that sparkles in the sunlight. Water has tumbled it smooth and round.',
      smell:'No smell, but rub two quartz pebbles together hard in the dark and they can actually glow! It\'s called **triboluminescence** (light made by rubbing).',
      hear:'Click two quartz stones together and they make a high, sharp "tink."',
      touch:'Hard, smooth and cool. Quartz is a **7** on the hardness scale, hard enough to scratch glass.',
      taste:'Not for tasting. Rocks can carry germs from the water.'
    },
    learn:[
      ['How it formed','Most quartz forms deep underground as hot, melted rock cools slowly. That kind of rock is called **igneous** (born from fire).'],
      ['Made of','Just two ingredients: **silicon** and **oxygen**, the same stuff that makes up most sand.'],
      ['Gem spotting','Purple quartz is **amethyst**, pink is **rose quartz**, and yellow is **citrine**. All are quartz!'],
      ['Everyday use','Tiny quartz crystals keep time in watches and clocks. They vibrate at a perfectly steady speed.']
    ],
    wow:'Wow...Who Knew? Quartz is one of the most common minerals on Earth. Many beaches are mostly quartz sand.'
  },
  { id:'turtle', type:'find', branch:'creek', dir:'down', cat:'Reptile', emoji:'🐢', name:'Eastern Box Turtle',
    wiki:'Eastern_box_turtle', q:'eastern box turtle forest floor',
    call:'Look down, near your feet. Careful, don\'t step on it!',
    sound:'leaves',
    senses:{
      see:'A small turtle with a high, domed shell covered in yellow and orange patterns. Males often have red eyes; females usually have brown eyes.',
      smell:'Nothing special. Turtles are very clean animals.',
      hear:'Quiet! You might hear a soft hiss when it pulls inside its shell.',
      touch:'Best not to pick it up. Its shell is hard and bumpy, like armor made of bone.',
      taste:'No tasting! Box turtles eat worms, snails, berries and even mushrooms.'
    },
    learn:[
      ['Habitat','Forests and meadows of the eastern U.S. Each turtle stays in a small home area its whole life.'],
      ['What is a reptile?','A **reptile** has scales and is **cold-blooded**, meaning its body heat comes from the sun, not from inside.'],
      ['Superpower','A hinge on the bottom shell lets it close up completely, like a box. That\'s how it got its name.'],
      ['Safety','If you see one crossing a road, move it to the side it was heading toward. Never take it home.']
    ],
    wow:'Wow...Who Knew? Box turtles can live more than 50 years, and some have lived past 100.'
  },

  /* ----- Ridge Trail ----- */
  { id:'wall', type:'find', branch:'ridge', short:true, dir:'left', cat:'History', emoji:'🧱', name:'Old Stone Wall',
    wiki:'Stone_wall', q:'old mossy stone wall new england woods', prefer:'serper',
    call:'Look left. A stone wall… in the middle of the woods?',
    sound:'wind',
    senses:{
      see:'A long, low wall of stacked rocks, covered in moss, snaking through the trees. No cement, just stones carefully fit together.',
      smell:'Cool, damp stone and earthy moss.',
      hear:'Listen for chipmunks. They love to live and hide in the cracks of old stone walls.',
      touch:'Rough, cold and solid. Some stones weigh more than a person.',
      taste:'Not for tasting!'
    },
    learn:[
      ['The mystery','Long ago, this forest was a **farm**. Farmers pulled rocks out of their fields and stacked them along the edges.'],
      ['Where the rocks came from','**Glaciers** (giant sheets of ice) dropped these rocks thousands of years ago. Each winter, freezing ground pushed more stones up to the surface.'],
      ['Why it\'s in the woods','When many farmers moved west in the 1800s, trees slowly grew back over the fields, and the walls stayed.'],
      ['Nature connection','Today these walls are homes for chipmunks, snakes and salamanders.']
    ],
    wow:'Wow...Who Knew? Experts estimate that New England once had more than 200,000 miles of stone walls. That\'s enough to stretch around Earth about 8 times.'
  },
  { id:'hawk', type:'find', branch:'ridge', dir:'up', cat:'Animal · Bird', emoji:'🦅', name:'Red-tailed Hawk',
    wiki:'Red-tailed_hawk', q:'red-tailed hawk soaring',
    call:'Look up, way up! Something\'s circling over the ridge.',
    sound:'screech',
    senses:{
      see:'A big hawk soaring in slow circles, with wide wings and a rusty-red tail. It barely flaps. It rides rising warm air called **thermals**.',
      smell:'Hawks don\'t rely on smell. They hunt with their incredible eyesight.',
      hear:'A raspy scream: "kee-eeee-arr!" Movies often use this sound when they show an eagle, because it sounds more dramatic.',
      touch:'Never touch a hawk. Its sharp, curved claws are called **talons**.',
      taste:'No tasting! Hawks eat mice, squirrels, rabbits and snakes.'
    },
    learn:[
      ['Habitat','One of the most common hawks in North America: forests, fields, deserts and even along highways.'],
      ['Diet','A **predator**, an animal that hunts other animals. Mostly small **rodents** like mice and voles.'],
      ['Superpower','Its eyesight is several times sharper than ours. It can spot a mouse from high in the sky.'],
      ['Nature connection','By eating rodents, hawks help keep the forest in balance.']
    ],
    wow:'Wow...Who Knew? That "eagle scream" you hear in movies is almost always a red-tailed hawk. Real bald eagles sound more like squeaky giggles.'
  },
  { id:'oak', type:'find', branch:'ridge', dir:'right', cat:'Plant · Tree', emoji:'🌳', name:'Oak Tree',
    wiki:'Quercus_alba', q:'white oak tree forest acorns',
    call:'Look right. See that wide tree with acorns all around it?',
    sound:'leaves',
    senses:{
      see:'A huge tree with rough gray bark, wavy-edged leaves and acorns scattered on the ground.',
      smell:'Woody and nutty, especially where acorns are crunched underfoot.',
      hear:'"Pop… pop…" Acorns dropping and bouncing off branches, especially in the fall.',
      touch:'The bark is rough and deeply grooved. Acorns are smooth with a bumpy little "cap."',
      taste:'Don\'t eat raw acorns. They\'re full of bitter **tannins**, natural chemicals that can upset your stomach.'
    },
    learn:[
      ['Habitat','Oaks grow across North America, Europe and Asia. There are hundreds of kinds.'],
      ['How it survives','Some years, oaks make a giant crop of acorns called a **mast year**, more than animals can eat, so some acorns survive to become trees.'],
      ['Superpower','A single oak can support **hundreds** of kinds of caterpillars, which feed birds, which feed hawks. It\'s a food-chain powerhouse.'],
      ['Nature connection','Squirrels bury acorns and forget some, which helps plant new oak trees.']
    ],
    wow:'Wow...Who Knew? A big oak can drop around 10,000 acorns in a single mast year.'
  },

  /* ----- Shared trail again ----- */
  { id:'storm', type:'surprise', short:true, dir:'up', cat:'Weather', emoji:'⛈️', name:'Thunderstorm!',
    wiki:'Thunderstorm', q:'thunderstorm lightning over forest',
    call:'Look up! Those clouds are getting dark… was that thunder?',
    easyCall:'Look up! Dark clouds are rolling by in the distance. Let\'s learn about storms.',
    sound:'thunder', storm:true,
    choice:{
      q:'Lightning flashes. Thunder booms 10 seconds later. What do you do?',
      options:[
        {t:'Hide under the tallest tree I can find', ok:false, why:'Tall, lone trees attract lightning. That\'s one of the most dangerous places to stand.'},
        {t:'Head down off the high ground and back toward the car or trailhead, away from tall lone trees and the creek', ok:true, why:'Yes! A building or a hard-topped car is safest. Until you get there, stay low, away from tall lone trees, open ridges and water.'},
        {t:'Keep walking and finish the trail first', ok:false, why:'"When thunder roars, go indoors." If you can hear thunder, you\'re close enough to be struck.'}
      ]
    },
    senses:{
      see:'Dark, towering clouds called **cumulonimbus** (giant storm clouds), and bright flashes of lightning.',
      smell:'A sharp, clean smell before the storm, called **ozone**. After rain, the earthy smell is called **petrichor** (pet-ri-kor).',
      hear:'Thunder! Count the seconds between the flash and the boom, then divide by 5. That\'s how many miles away the lightning is.',
      touch:'Cool wind and big raindrops. The air suddenly gets colder as the storm arrives.',
      taste:'Rain tastes like plain water, but never drink from puddles or streams without filtering.'
    },
    learn:[
      ['What is lightning?','A giant spark of electricity between clouds and the ground. It\'s about **5 times hotter** than the surface of the sun.'],
      ['What is thunder?','Lightning heats the air so fast it explodes outward with a BOOM. That\'s thunder.'],
      ['The 30-30 rule','If thunder comes less than 30 seconds after the flash, take shelter. Wait **30 minutes** after the last thunder before going back out.'],
      ['Safety','Safest: a building or a car with a metal roof. Avoid ridges, lone trees, water and open fields.']
    ],
    wow:'Wow...Who Knew? Lightning strikes Earth about 100 times every second.'
  },
  { id:'ivy', type:'find', short:true, dir:'right', cat:'Plant · Warning', emoji:'🍃', name:'Poison Ivy',
    wiki:'Toxicodendron_radicans', q:'poison ivy leaves of three',
    call:'Look right, by the path. Don\'t touch! See those shiny leaves?',
    sound:'leaves',
    senses:{
      see:'Groups of **three** leaves, often shiny, sometimes with reddish stems. It can grow as a small plant, a bush or a hairy vine climbing a tree.',
      smell:'No smell, which is why it\'s sneaky!',
      hear:'Silent, but remember the rhyme: "Leaves of three, let it be!"',
      touch:'DON\'T touch it. The plant has an oil called **urushiol** (you-ROO-shee-ol) that gives most people an itchy, blistery rash.',
      taste:'Never! And never burn poison ivy. Breathing the smoke can be dangerous for your lungs.'
    },
    learn:[
      ['Habitat','Grows in almost every U.S. state, along trails, fences and forest edges.'],
      ['Why it itches','Your body\'s defense system mistakes the oil for an invader and overreacts. That reaction is an **allergy**.'],
      ['Sneaky fact','The oil can stay on shoes, clothes and dog fur and still cause a rash much later. Wash anything that touched it.'],
      ['Nature connection','Birds and deer can eat poison ivy berries and leaves without any problem.']
    ],
    wow:'Wow...Who Knew? About 3 out of 4 people are allergic to poison ivy, but almost no animals are.'
  },
  { id:'snake', type:'find', dir:'left', cat:'Reptile', emoji:'🐍', name:'Garter Snake',
    wiki:'Common_garter_snake', q:'garter snake in grass',
    call:'Look left, in the leaves. Something long just slithered by!',
    sound:'leaves',
    senses:{
      see:'A thin snake with long yellow stripes running down its back. It\'s usually 2 to 3 feet long.',
      smell:'If you grab one, it releases a stinky, musky smell to make you let go. Best to just watch!',
      hear:'Listen for a quick rustle in dry leaves, then nothing. Snakes have no outer ears; they "hear" vibrations through the ground.',
      touch:'Snakes are not slimy! Their scales are dry and smooth. But it\'s best not to handle wild snakes.',
      taste:'No tasting! Garter snakes eat worms, frogs, slugs and small fish.'
    },
    learn:[
      ['Habitat','One of the most common snakes in North America: forests, fields, wetlands and backyards.'],
      ['What is a reptile?','A **reptile** has dry scales and is **cold-blooded**. That\'s why snakes bask in the sun to warm up.'],
      ['Superpower','A snake flicks its tongue to "smell" the air, collecting scents and bringing them to a special spot in its mouth.'],
      ['Safety','Garter snakes are harmless to people, but never pick up a snake you can\'t identify.']
    ],
    wow:'Wow...Who Knew? Garter snakes don\'t lay eggs. Most give birth to live babies, sometimes more than 20 at once.'
  },
  { id:'tracks', type:'find', short:true, dir:'down', cat:'Animal · Clue', emoji:'🐾', name:'Raccoon Tracks',
    wiki:'Raccoon', q:'raccoon footprints tracks in mud', prefer:'serper',
    call:'Look down at your feet! Fresh tracks in the mud. Whose are they?',
    sound:'water',
    senses:{
      see:'Little footprints with five long fingers. They look like tiny human handprints! They belong to a **raccoon**.',
      smell:'Muddy and earthy. Raccoons come to wet spots looking for food.',
      hear:'Raccoons are mostly **nocturnal** (active at night), so you\'d hear chattering and rustling after dark.',
      touch:'Don\'t touch the tracks; look closely instead. Raccoon paws are super sensitive, almost like our fingertips.',
      taste:'Nope! Raccoons will eat almost anything: crayfish, frogs, berries, nuts and even garbage.'
    },
    learn:[
      ['Habitat','Forests, creeks and even cities across North America.'],
      ['Diet','An **omnivore**, an animal that eats both plants and animals.'],
      ['Superpower','Their front paws are so sensitive they can "see" food just by touching it underwater.'],
      ['Tracking tip','Animal footprints are called **tracks**. Learning tracks lets you know who visited, even when you never see the animal.']
    ],
    wow:'Wow...Who Knew? Raccoons can remember how to solve puzzles for up to three years.'
  },
  { id:'mush', type:'find', dir:'right', cat:'Fungus', emoji:'🍄', name:'Turkey Tail Mushroom',
    wiki:'Trametes_versicolor', q:'turkey tail mushroom on log',
    call:'Look right, on that fallen log. See the colorful stripes?',
    sound:'leaves',
    senses:{
      see:'Thin, fan-shaped mushrooms with bands of brown, tan, orange and blue, just like a turkey\'s tail feathers.',
      smell:'Earthy and woody, like an old log.',
      hear:'Silent, but they\'re busy! They\'re slowly breaking the log down.',
      touch:'Thin, leathery and a little fuzzy on top, like velvet.',
      taste:'NEVER eat wild mushrooms unless an expert says they\'re safe. Some deadly mushrooms look like harmless ones.'
    },
    learn:[
      ['What is it?','A **fungus**. Fungi aren\'t plants or animals. They\'re their own kingdom of life.'],
      ['Nature\'s recycler','It\'s a **decomposer**, meaning it breaks down dead wood and turns it back into soil for new plants.'],
      ['Hidden network','The part you see is only the "fruit." Under the bark is a web of tiny threads called **mycelium**.'],
      ['Surprise','Fungi are actually more closely related to animals than to plants!']
    ],
    wow:'Wow...Who Knew? One of the largest living things on Earth is a fungus in Oregon. It spreads underground across more than 3 square miles.'
  },
  { id:'fa2', type:'false', dir:'behind', call:'Look behind you! Hear that rustle?', reveal:'Just a chipmunk scurrying off. False alarm! Stay alert…' },
  { id:'bear', type:'surprise', short:true, dir:'behind', cat:'Animal · Mammal', emoji:'🐻', name:'Black Bear!',
    wiki:'American_black_bear', q:'american black bear in forest',
    call:'Psst… look behind you. Slowly. Very slowly…',
    easyCall:'Look behind you! Way off in the distance, a black bear is crossing the trail. Let\'s watch from far away.',
    sound:'growl',
    choice:{
      q:'A black bear is about 40 feet behind you and it\'s looking right at you. What do you do?',
      options:[
        {t:'Run as fast as I can', ok:false, why:'Never run! Running can make a bear chase you, and bears can run about 35 miles per hour, far faster than any person.'},
        {t:'Stand tall, talk calmly, and slowly back away without turning my back', ok:true, why:'Exactly right! Let the bear know you\'re a human, not prey. Make yourself look big, speak in a calm, firm voice, and give it space.'},
        {t:'Climb the nearest tree', ok:false, why:'Black bears are excellent climbers. A tree won\'t keep you safe.'}
      ]
    },
    senses:{
      see:'A big, round-eared bear. Despite the name, black bears can also be brown, cinnamon or even blond.',
      smell:'A bear\'s nose is amazing. It can smell food from more than a mile away. That\'s why campers lock up their snacks.',
      hear:'A huffing "woof" or jaw-popping sound means the bear is nervous. Give it more space.',
      touch:'Absolutely not! Keep at least 100 yards away (about a football field) whenever you can.',
      taste:'No tasting! Bears are **omnivores**. They mostly eat berries, nuts, plants and insects.'
    },
    learn:[
      ['Habitat','Forests across North America, from Florida to Alaska. They are the most common bear in North America.'],
      ['Diet','Mostly plants. In the fall they eat and eat to build fat for winter.'],
      ['Superpower','In winter they rest in a den for months without eating. This deep sleep is called **hibernation**.'],
      ['Safety','Never get between a mother bear and her cubs. If a black bear attacks, fight back. Don\'t play dead.']
    ],
    wow:'Wow...Who Knew? The teddy bear is named after President Teddy Roosevelt, who refused to shoot a bear on a 1902 hunting trip.'
  }
  ]
},{
  id:'forest',
  askExample:'Why do deer raise their white tails?',
  fork:{ title:'The Path Splits!',
    a:{id:'creek', emoji:'💧', label:'Creek Trail', desc:'Down by the water: rocks, moss and creatures that love it wet.', go:'The Creek Trail it is! Listen to that water…'},
    b:{id:'ridge', emoji:'⛰️', label:'Ridge Trail', desc:'Up high: big trees, soaring birds and a mystery from long ago.', go:'The Ridge Trail! Let\'s climb. Great views up here…'} },
  scene:{kind:'nature', far:'hills', farColor:'#8fae8c', mid:'pines', midColor:'#3f6e4b', near:'mixed', ground:'#5b7d3e', path:'#a88a5f', plants:'ferns'},
  moreLearn:{
  pine:[[`Life span`,`White pines can live more than **400 years**. A tree you walk past today may have been a seedling before the United States existed.`],
        [`Wildlife connection`,`Squirrels, chipmunks and birds like **chickadees** eat the seeds hidden in its cones, and **bald eagles** often build their huge nests near the top of tall white pines.`]],
  deer:[[`Babies`,`In spring, mothers hide spotted babies called **fawns** in tall grass. The spots are **camouflage** (colors that help an animal blend in), and a fawn stays very still so predators pass right by.`],
        [`Super senses`,`A deer's eyes sit on the sides of its head, so it can see almost all the way around without turning. Its big ears swivel separately to catch sounds from different directions.`]],
  woodpecker:[[`Nesting`,`Each spring a pair carves a brand-new nest hole, and both parents take turns sitting on the eggs and feeding the chicks.`],
        [`Built for climbing`,`Stiff tail feathers work like a kickstand, and its feet have two toes pointing forward and two pointing back to grip the bark like climbing hooks.`]],
  moss:[[`Pioneer plant`,`Moss is a **pioneer**, one of the first living things to grow on bare rock. Over many years it traps dust and dead bits that slowly become **soil** for other plants.`],
        [`Nature's sponge`,`A mossy forest floor soaks up rain and releases it slowly. That helps prevent floods and **erosion** (soil being washed away).`]],
  quartz:[[`Why it's round`,`Rocks tumbling in moving water get chipped and polished for years. A smooth, round pebble has usually traveled a long way downstream.`],
        [`Crystal shape`,`When quartz has room to grow, it forms **six-sided** crystals with pointed tips, like a pencil sharpened to a point.`]],
  turtle:[[`Winter`,`When it gets cold, it digs into soft soil or leaves and slows way down. In reptiles this winter rest is called **brumation**, a cousin of hibernation.`],
        [`Shell facts`,`The shell is part of its skeleton, made of its ribs and backbone grown together, so a turtle can never crawl out of its shell like in cartoons.`]],
  wall:[[`How they were built`,`Most were **dry stone** walls, meaning no cement. Water drains right through the gaps, so winter ice doesn't crack them apart.`],
        [`Reading the wall`,`Walls full of small stones often bordered fields that were plowed for crops. Walls of only big stones usually fenced in cows and sheep.`]],
  hawk:[[`Hunting style`,`It often sits perfectly still on a high branch or pole, then swoops down feet-first to grab its prey with its talons.`],
        [`Family life`,`Red-tailed hawk couples often stay together for years and fix up the same big stick nest every spring.`]],
  oak:[[`Life span`,`Many oaks live 200 to 300 years, and some white oaks top 400. They grow slowly, which makes their wood very strong.`],
        [`Famous wood`,`Oak is heavy and tough. It was used to build the warship USS Constitution, nicknamed **"Old Ironsides"** because cannonballs seemed to bounce off its sides.`]],
  storm:[[`How storms form`,`Warm, wet air rises fast, cools and builds towering clouds. Inside, ice and water crash into each other and build up an electric charge, like rubbing a balloon on your hair, but enormous.`],
        [`Caught in the woods?`,`No place outside is truly safe. If you can't reach shelter, get off high ground, stay away from the tallest trees, water and metal, and keep heading for the car or a building.`]],
  ivy:[[`Spot it all year`,`Spring: shiny reddish new leaves. Summer: green. Fall: bright red and orange. Winter: hairy, rope-like vines climbing tree trunks. The vines can give you a rash too!`],
        [`If you touch it`,`Wash your skin with soap and cool water as soon as you can to remove the oil before it soaks in. Then wash your clothes and anything else that touched the plant.`]],
  snake:[[`Shedding`,`As it grows, a snake sheds its whole skin, often in one piece, even the clear scale that covers each eye.`],
        [`Winter`,`In cold places, garter snakes gather by the hundreds, even thousands, in underground dens to survive the winter together.`]],
  tracks:[[`Tracking tip`,`Raccoon tracks often show up in pairs, because a back foot lands right next to the opposite front foot as it walks.`],
        [`That famous mask`,`Scientists think the black mask around its eyes may cut down glare, like the black stripes football players wear under their eyes.`]],
  mush:[[`How it spreads`,`Flip one over and you'll see tiny holes called **pores**. Millions of microscopic spores float out of them on the breeze.`],
        [`Spot the look-alike`,`Real turkey tail has those tiny pores underneath. A look-alike called **false turkey tail** is smooth underneath. Checking the underside is how experts tell them apart.`]],
  bear:[[`Cubs`,`Cubs are born in the winter den weighing less than a pound, about as much as a can of soup. By spring they're ready to follow mom out.`],
        [`Be bear-aware`,`Make noise on the trail so you don't surprise a bear, keep food sealed, and never leave snacks or trash behind. Bears that learn to eat people food can become dangerous.`]]
}
}));
/* ❓ Why? tab */
addWhy('forest', {
 "pine": "Why does it grow so tall and straight? In a crowded forest, trees race upward toward **sunlight**. White pines drop their shaded lower branches, so they grow a tall, clean trunk.",
 "deer": "Why does it raise its white tail? The white \"flag\" warns other deer that danger is near, and it helps fawns follow their mom as she runs.",
 "woodpecker": "Why doesn't it get a headache? Its skull has **spongy bone**, and its small brain fits snugly, which helps spread out the force of each hit. Scientists are still studying exactly how it works.",
 "moss": "Why does moss love shade? Moss has no roots or waterproof coating, so it dries out fast in the sun. Shady, damp spots keep it moist.",
 "quartz": "Why does quartz sparkle? Its smooth, glassy faces bounce light like tiny mirrors, and clear crystals let light shine right through.",
 "turtle": "Why does it have a hinged shell? The **hinge** lets it close up tight like a box to hide from raccoons, foxes and other predators.",
 "wall": "Why build walls out of stones? Farmers had to clear rocks before plowing. Stacking them along the field edges got rid of the rocks and made a free fence.",
 "hawk": "Why can it circle without flapping? It rides **thermals**, columns of warm rising air that lift it up and save energy.",
 "oak": "Why do acorns have caps? The cap holds and protects the acorn while it grows on the tree, then lets go when the acorn is ripe.",
 "storm": "Why do we see lightning before we hear thunder? **Light** travels almost a million times faster than **sound**, so the flash reaches your eyes long before the boom reaches your ears.",
 "ivy": "Why does poison ivy make an itchy oil? Scientists aren't completely sure. The oil may help the plant hold in water or protect itself. The itch happens because our body's defense system overreacts to it.",
 "snake": "Why does it flick its tongue? The tongue picks up scent from the air and ground and carries it to a special smelling spot in the roof of its mouth, called the **Jacobson's organ**.",
 "tracks": "Why do raccoons dip their food in water? They aren't really washing it. Wet paws make their sense of **touch** even sharper, so they can feel what they're about to eat.",
 "mush": "Why do mushrooms grow on dead logs? Fungi feed by breaking down dead wood, so a fallen log is like a giant lunch.",
 "bear": "Why do bears hibernate? Berries, insects and plants disappear in winter, so bears sleep through it, living off the **fat** they stored up in the fall."
});
