/* An Amazing Walk — GRAND CANYON (South Rim Trail) */
registerWalk({
  id:'canyon',
  askExample:'How did a river carve something this big?',
  scene:{kind:'nature', far:'mesas', mid:'pines', midColor:'#4f6b3a', near:'rocks', nearColor:'#a8754c', ground:'#c98f5a', path:'#dcb98c', plants:'stones'},
  briefing:`Welcome to the <b>Grand Canyon</b> in Arizona! We're walking the South Rim, right along the edge. The canyon is more than a <b>mile deep</b> and about 277 miles long, carved by the Colorado River. Stay on the trail, keep your eyes open, and watch for my calls!`,
  weather:['Sunny and clear, 75°F on the rim','Hot and bright, 88°F','Cloudy with a cool breeze, 64°F'],
  pack:[
    {id:'water', e:'💧', n:'Lots of water', tip:'In the canyon, rangers suggest drinking often and eating salty snacks. Dry desert air pulls water out of you fast.'},
    {id:'hat',   e:'🧢', n:'Sun hat',       tip:'The rim is about 7,000 feet high, where sunlight is stronger and burns skin faster.'},
    {id:'camera',e:'📷', n:'Camera',        tip:'Morning and evening light make the rock colors glow.'},
    {id:'snack', e:'🥨', n:'Salty snack',   tip:'Salt helps your body hold onto water when you sweat. Never share it with wildlife.'},
    {id:'binos', e:'🔭', n:'Binoculars',    tip:'Perfect for spotting condors and bighorn sheep on far cliffs.'},
    {id:'poles', e:'🥢', n:'Hiking poles',  tip:'Poles take pressure off your knees on steep downhill trails.'}
  ],
  events:[
  { id:'layers', type:'find', short:true, dir:'ahead', cat:'Rock · Geology', emoji:'🏜️', name:'The Rock Layers',
    wiki:'Geology_of_the_Grand_Canyon_area', q:'grand canyon rock layers view', sound:'wind',
    call:'Look ahead! See all those colored stripes in the canyon walls?',
    senses:{
      see:'Stripes of red, orange, tan and gray stacked like a giant layer cake. Each stripe is a different kind of rock laid down at a different time.',
      smell:'Dry, dusty and clean, with a hint of pine from the trees along the rim.',
      hear:'Wind rushing up from the canyon, and on a calm day, a silence so deep it almost rings in your ears.',
      touch:'The rim rock is rough and gritty, like coarse sandpaper.',
      taste:'Not for tasting! But the air is so dry your lips may feel parched. Drink water!'
    },
    learn:[
      ['How it formed','The layers are mostly **sedimentary rock**: sand, mud and shells that settled in layers over millions of years and hardened into stone.'],
      ['How old?','The oldest rock at the very bottom, called **Vishnu Schist**, is about **1.8 billion years old**. That is older than almost anything else you can easily see on Earth.'],
      ['Who carved it?','The **Colorado River** cut down through the rock over about **5 to 6 million years**, while the land slowly rose up around it.'],
      ['Reading the layers','Geologists read layers like pages in a book. The lower the layer, the older it is. This is called **superposition**.'],
      ['How big?','In places, the canyon is about **18 miles** wide from rim to rim and more than a mile deep.'],
      ['Weather maker','The canyon is so deep that the bottom can be **20 degrees hotter** than the rim on the same day.']
    ],
    wow:'Wow...Who Knew? Walking from the rim down to the river takes you past almost 2 billion years of Earth\'s history in just one day.'
  },
  { id:'condor', type:'find', short:true, dir:'up', cat:'Animal · Bird', emoji:'🦅', name:'California Condor',
    wiki:'California_condor', q:'california condor flying grand canyon', sound:'wind',
    call:'Look up! That giant bird gliding over the canyon. Is it an eagle?',
    senses:{
      see:'A huge black bird with white patches under its wings and a bald, pinkish-orange head. Many wear a numbered tag on their wing so scientists can track them.',
      smell:'Condors eat dead animals, so up close they are not very fragrant. Luckily, they stay far away!',
      hear:'Almost nothing. Condors have no real voice. They can only hiss and grunt.',
      touch:'Never touch. Their feathers are long and stiff, built for gliding for hours.',
      taste:'No tasting! Condors are **scavengers**, meaning they eat animals that have already died.'
    },
    learn:[
      ['Giant wings','A condor\'s wings stretch about **9½ feet** from tip to tip, the biggest of any flying bird in North America.'],
      ['Saved from extinction','In 1987, only **27** condors were left in the world. Scientists caught every one and raised chicks to save them.'],
      ['Back in the wild','Condors were released near the Grand Canyon starting in **1996**. Today there are hundreds again.'],
      ['Why bald?','A bare head stays clean when it eats, a smart design for a bird that pokes its head into its food.'],
      ['Gliding pro','Condors ride rising warm air called **thermals** and can glide for hours, barely flapping.'],
      ['Nature\'s cleanup crew','By eating dead animals, scavengers help stop the spread of disease.']
    ],
    wow:'Wow...Who Knew? Condors can live 60 years or more, and they often raise just one chick every other year.'
  },
  { id:'fa1', type:'false', short:true, dir:'right', call:'Look right! Something big just flew past!', reveal:'Just a raven doing flips in the wind. Ravens actually play in the air. Keep looking!' },
  { id:'pine', type:'find', short:true, dir:'right', cat:'Plant · Tree', emoji:'🌲', name:'Ponderosa Pine',
    wiki:'Pinus_ponderosa', q:'ponderosa pine bark grand canyon', sound:'wind',
    call:'Look right. Lean in close to that big tree. Take a sniff!',
    senses:{
      see:'A tall pine with long needles and bark broken into orange-brown plates, like puzzle pieces.',
      smell:'Sweet! Many people say the bark smells like **vanilla** or **butterscotch**, especially on a warm day.',
      hear:'Wind sighing through the long needles high above.',
      touch:'The bark plates are thick and flaky. Pieces can break off in your hand like jigsaw pieces.',
      taste:'Don\'t taste it. Sticky pine sap is not food, and some trees are harmful.'
    },
    learn:[
      ['Habitat','Grows in the dry mountains of the western U.S., including the high rims of the Grand Canyon.'],
      ['Fire fighter','Its thick bark protects it from small ground fires. That lets it survive fires that kill thinner-barked trees.'],
      ['Why the sweet smell?','Scientists think the smell comes from natural chemicals in the bark, similar to the ones in vanilla.'],
      ['Long needles','Its needles grow in bundles of **three** and can be up to 10 inches long.'],
      ['Wildlife connection','Abert\'s squirrels, a tassel-eared squirrel, depend on ponderosa pines for food and nests.'],
      ['Life span','Ponderosa pines can live for **hundreds of years**.']
    ],
    wow:'Wow...Who Knew? Some people call ponderosa pines "the cookie tree" because of their sweet smell.'
  },
  { id:'fossil', type:'find', short:true, dir:'down', cat:'Rock · Fossil', emoji:'🐚', name:'Seashell Fossils',
    wiki:'Kaibab_Limestone', q:'brachiopod fossil kaibab limestone', sound:'wind', prefer:'serper',
    call:'Look down at the rock by your feet. See those shell shapes?',
    senses:{
      see:'Little shell shapes and stems pressed into the pale rock. They are fossils of sea creatures!',
      smell:'Dry, dusty stone. No ocean smell left after millions of years.',
      hear:'Crunch, crunch. The gravel underfoot is mostly broken bits of this same rock.',
      touch:'You can feel the ridges of the shells with your fingertip, but leave them where they are.',
      taste:'Not for tasting!'
    },
    learn:[
      ['A sea in the desert?','About **270 million years ago**, a warm, shallow sea covered this area. The rim rock, called **Kaibab Limestone**, formed on its floor.'],
      ['What is a fossil?','A **fossil** is the remains or print of a living thing preserved in rock.'],
      ['Who lived here','Shelled animals called **brachiopods**, sea lilies called **crinoids**, and even sponges.'],
      ['Before dinosaurs','These sea creatures lived before the dinosaurs appeared.'],
      ['How it got so high','Forces deep in the Earth slowly pushed this old sea floor up to about 7,000 feet above sea level.'],
      ['The rule','It\'s against the law to take fossils or rocks from a national park. Take a photo instead.']
    ],
    wow:'Wow...Who Knew? You are standing on an ancient ocean floor, more than a mile above today\'s sea level.'
  },
  { id:'squirrel', type:'find', dir:'left', cat:'Animal · Mammal', emoji:'🐿️', name:'Rock Squirrel',
    wiki:'Rock_squirrel', q:'rock squirrel grand canyon', sound:'leaves',
    call:'Look left. That squirrel is staring at your snack!',
    senses:{
      see:'A big, gray-brown squirrel with a bushy tail, sitting up on a rock and watching you closely.',
      smell:'It\'s smelling YOU, or really, your snacks.',
      hear:'Sharp chirps and whistles. That\'s how it warns other squirrels.',
      touch:'Don\'t touch or feed it! Its teeth are sharp.',
      taste:'Never share your food. Human food can make wild animals sick.'
    },
    learn:[
      ['The surprising truth','Squirrels bite more visitors at the Grand Canyon than any other animal. People try to feed them and get bitten.'],
      ['Diet','In the wild they eat seeds, nuts, fruit, insects and even bird eggs.'],
      ['Habitat','Rocky canyons and cliffs across the Southwest. They live in burrows under rocks.'],
      ['Why not feed them?','Fed animals get bold and aggressive, and junk food makes them sick. A fed squirrel is not a healthy squirrel.'],
      ['Superpower','Strong claws let them scramble straight up rock walls.'],
      ['Winter','In cold weather they stay in their burrows and become less active.']
    ],
    wow:'Wow...Who Knew? Some squirrels at the canyon have gotten so used to people that they unzip backpacks looking for food.'
  },
  { id:'heat', type:'surprise', short:true, dir:'down', cat:'Weather · Safety', emoji:'🥵', name:'Heat Warning!',
    wiki:'Heat_exhaustion', q:'grand canyon heat warning sign trail', prefer:'serper', sound:'wind', storm:false,
    call:'Look down the trail. That hiker is sitting in the dirt, red-faced and dizzy…',
    easyCall:'Look down the trail at that warning sign. Let\'s learn about canyon heat!',
    choice:{
      q:'You started hiking down into the canyon. Now YOU feel dizzy, hot and have a headache. What do you do?',
      options:[
        {t:'Keep going down to the river. It\'s cooler by the water', ok:false, why:'It gets HOTTER as you go down, often 20 degrees hotter. And every step down is a step you must climb back up.'},
        {t:'Stop in the shade, drink water, eat a salty snack, cool off, then head back up slowly', ok:true, why:'Yes! Rest, water and salt, then turn around. Rangers say: "Down is optional. Up is mandatory."'},
        {t:'Drink nothing to save my water for later', ok:false, why:'Never ration water when you feel sick from heat. Your body needs it now.'}
      ]
    },
    senses:{
      see:'Shimmering waves of heat rising off the rocks. A trail sign warns hikers not to hike to the river and back in one day in summer.',
      smell:'Hot, dry dust and sunscreen.',
      hear:'Not much. In the heat of the day, even the birds go quiet and rest.',
      touch:'Rocks in the sun can get hot enough to burn your hands.',
      taste:'Salty sweat on your lips. That\'s your body losing salt and water.'
    },
    learn:[
      ['What is heat exhaustion?','When your body overheats from losing too much water and salt. Signs: dizziness, headache, nausea and heavy sweating.'],
      ['Heat stroke','More serious: confusion, very hot skin, and sometimes no sweating. It\'s a medical emergency. Get help right away.'],
      ['The upside-down mountain','Hiking the canyon is like climbing a mountain backward. The easy part comes first, and the hard climb comes when you\'re tired.'],
      ['Smart timing','In summer, hike early in the morning or late in the afternoon, and rest in the shade at midday.'],
      ['Water and salt','Drinking water without eating can make you sick too. Salty snacks help your body balance.'],
      ['Rangers to the rescue','Park rangers help hundreds of overheated hikers every year.']
    ],
    wow:'Wow...Who Knew? On summer days, the trail at the bottom of the canyon can be over 110°F while the rim is a comfortable 80°F.'
  },
  { id:'sheep', type:'find', dir:'right', cat:'Animal · Mammal', emoji:'🐏', name:'Desert Bighorn Sheep',
    wiki:'Desert_bighorn_sheep', q:'desert bighorn sheep grand canyon cliff', sound:'snap',
    call:'Look right, on that cliff ledge. How is it standing there?!',
    senses:{
      see:'A tan sheep balanced on a tiny ledge. Males, called **rams**, have huge curling horns.',
      smell:'Too far away to smell, which is how bighorns like it.',
      hear:'In the fall, you might hear a loud CRACK. That\'s two rams smashing horns together.',
      touch:'No touching! Their hooves have hard edges and soft, grippy centers, like climbing shoes.',
      taste:'No tasting! Bighorns eat grasses, shrubs and even cactus.'
    },
    learn:[
      ['Habitat','Steep, rocky cliffs in the desert Southwest, where predators have trouble following.'],
      ['Superpower','Their split hooves have rubbery pads that grip rock, letting them leap between ledges.'],
      ['Heavy horns','A big ram\'s horns can weigh around **30 pounds**, about as much as all the other bones in its body.'],
      ['Head-butt champs','Rams charge at each other at around 20 miles per hour, and thick skulls protect their brains.'],
      ['Water savers','They can go long stretches without drinking, getting water from the plants they eat.'],
      ['Horns, not antlers','Horns grow all life long and are never shed. Antlers, like a deer\'s, fall off every year.']
    ],
    wow:'Wow...Who Knew? You can estimate a bighorn ram\'s age by counting the rings on its horns, a bit like tree rings.'
  },
  { id:'river', type:'find', dir:'down', cat:'Nature · Water', emoji:'🏞️', name:'The Colorado River',
    wiki:'Colorado_River', q:'colorado river from grand canyon rim', sound:'water',
    call:'Look down, WAY down. See that thin ribbon at the very bottom?',
    senses:{
      see:'A thin green ribbon of river, a mile below. From up here, the rapids look like tiny white wrinkles.',
      smell:'From the rim, nothing. Down at the river, cool, wet air.',
      hear:'Too far to hear from the rim. At the bottom, rapids roar loud enough to drown out shouting.',
      touch:'The water is shockingly cold, often under 55°F, because it comes from deep behind a dam upstream.',
      taste:'Never drink river water without filtering it first.'
    },
    learn:[
      ['The canyon carver','Over millions of years, sand and rocks carried by the river worked like sandpaper, grinding the canyon deeper.'],
      ['Its name','"Colorado" means "colored red" in Spanish. Before the dam was built, mud made the river reddish brown.'],
      ['Why green now?','**Glen Canyon Dam** upstream traps the mud, so the water flowing through the canyon is often clear and green.'],
      ['Big river','It flows about **1,450 miles** from the Rocky Mountains toward Mexico.'],
      ['Water for millions','Its water helps supply about 40 million people and huge farms across the West.'],
      ['Rapids','River rafters ride famous rapids rated on a scale of how wild they are.']
    ],
    wow:'Wow...Who Knew? The river looks tiny from the rim, but it\'s often about as wide as a football field is long.'
  },
  { id:'elk', type:'surprise', short:true, dir:'ahead', cat:'Animal · Mammal', emoji:'🦌', name:'Elk on the Trail!',
    wiki:'Elk', q:'elk grand canyon south rim', sound:'snap',
    call:'Look ahead. Whoa! A huge elk is standing right on the trail.',
    easyCall:'Look ahead! An elk is grazing near the trail, safely far away.',
    choice:{
      q:'A big elk is on the trail about 50 feet ahead and it\'s staring at you. What do you do?',
      options:[
        {t:'Walk closer for a selfie', ok:false, why:'Elk can weigh 700 pounds and can charge or kick. Selfies are a big reason people get hurt.'},
        {t:'Stop, back away to at least 100 feet, and wait for it to move or go around it widely', ok:true, why:'Exactly. Rangers say stay at least 100 feet (about two school buses) from elk.'},
        {t:'Offer it my apple so it moves', ok:false, why:'Feeding wildlife is dangerous and illegal in national parks. It teaches animals to approach people.'}
      ]
    },
    senses:{
      see:'A giant deer, taller than a person at the shoulder. Males, called **bulls**, carry huge antlers.',
      smell:'In the fall, bulls give off a strong musky smell.',
      hear:'In the fall, bulls make a loud, high whistling call called a **bugle**. You can hear it from far away.',
      touch:'Never touch! Their coat is thick and coarse.',
      taste:'No tasting! Elk eat grasses, leaves and bark.'
    },
    learn:[
      ['Habitat','Forests and meadows across the West. Many live on the Grand Canyon\'s South Rim.'],
      ['Size','Bulls can weigh around **700 pounds** or more, among the biggest members of the deer family.'],
      ['Antlers','A bull\'s antlers can grow about an inch a day in summer, then drop off each winter.'],
      ['Dangerous seasons','Bulls are aggressive in the fall mating season, and mothers protect calves in spring.'],
      ['Safety','If an elk walks toward you, back away. If it charges, get behind a car, tree or building.'],
      ['Diet','They\'re **herbivores**, eating only plants.']
    ],
    wow:'Wow...Who Knew? An elk\'s bugle starts low and rises into a high-pitched whistle, a sound some people say is like a rusty gate.'
  },
  { id:'agave', type:'find', dir:'left', cat:'Plant · Desert', emoji:'🌵', name:'Century Plant (Agave)',
    wiki:'Agave_parryi', q:'agave century plant blooming stalk', sound:'wind',
    call:'Look left. See that plant with a giant stalk shooting up like a telephone pole?',
    senses:{
      see:'A circle of thick, pointy gray-green leaves, with one giant stalk shooting up 10 or more feet, topped with yellow flowers.',
      smell:'The flowers smell sweet, which attracts bats, hummingbirds and bees.',
      hear:'Buzzing! Bees and hummingbirds visit the flowers.',
      touch:'Careful! Each leaf ends in a needle-sharp tip.',
      taste:'Don\'t taste it. Its raw sap can irritate skin and mouths.'
    },
    learn:[
      ['The name','It\'s called a "century plant" because people thought it bloomed once every 100 years. It actually blooms after about **15 to 25 years**.'],
      ['Bloom and goodbye','It blooms just **once**, then the plant dies, putting all its energy into that one giant flower stalk.'],
      ['Speedy stalk','The stalk can shoot up several inches in a single day.'],
      ['Water saver','Thick leaves store water, and a waxy coating keeps it from drying out.'],
      ['People connection','Native peoples of the Southwest roasted agave hearts for food and used its fibers for rope and sandals.'],
      ['Before it dies','It often grows baby plants around its base called **pups**.']
    ],
    wow:'Wow...Who Knew? After waiting 20 years to bloom, a century plant can grow its flower stalk taller than a giraffe in just a few weeks.'
  },
  { id:'varnish', type:'find', dir:'left', cat:'Rock · Mystery', emoji:'🪨', name:'Desert Varnish',
    wiki:'Desert_varnish', q:'desert varnish rock streaks', sound:'wind',
    call:'Look left, at that cliff. Why does it have dark streaks, like paint dripping down?',
    senses:{
      see:'Shiny dark brown and black streaks running down the rock face, like someone spilled paint from the top.',
      smell:'Just dry stone.',
      hear:'Silent. This "paint" took thousands of years to form.',
      touch:'Smooth and slightly glossy, thinner than a sheet of paper.',
      taste:'Not for tasting!'
    },
    learn:[
      ['What is it?','A thin coating of clay plus the metals **manganese** and **iron** that slowly builds up on rocks in dry places.'],
      ['Who makes it?','Many scientists think tiny **microbes** (living things too small to see) help collect the metals from dust and dew.'],
      ['Super slow','It can take **thousands of years** to grow a layer thinner than a fingernail.'],
      ['Ancient art','Long ago, people scratched through the dark varnish to make designs called **petroglyphs**.'],
      ['Why streaks?','Water running down the cliff during rare rains helps the coating build up in stripes.'],
      ['Found worldwide','Desert varnish appears in dry places all over the world, and even on rocks studied for clues about Mars.']
    ],
    wow:'Wow...Who Knew? Some desert varnish is so old that the petroglyphs scratched into it are thousands of years old and still easy to see.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('canyon', {
 "layers": "Why are the rocks different colors? Different **minerals** color the rock. Iron makes reds and oranges, limestone is pale, and other rocks are gray or tan.",
 "condor": "Why does it soar instead of flapping? Flapping giant wings takes lots of energy, so it rides warm rising air and wind pushed up the canyon walls.",
 "pine": "Why does the bark smell sweet? The bark holds natural chemicals similar to **vanilla**, and you smell them most when the sun warms the tree.",
 "fossil": "Why are there seashells on top of a canyon? This land was once an ancient sea floor. Forces deep in the Earth slowly lifted it thousands of feet over millions of years.",
 "squirrel": "Why are canyon squirrels so bold? People feed them, so they lose their fear and learn that humans mean food.",
 "heat": "Why is it hotter at the bottom? Air gets warmer and heavier the lower you go, and the canyon walls soak up and reflect heat like an oven.",
 "sheep": "Why do rams crash their horns together? They battle to win mates. Thick skulls and heavy horns absorb the blows.",
 "river": "Why is the river green now? The dam upstream traps the muddy **sediment** (bits of sand and dirt), so the water runs clear and looks green.",
 "elk": "Why do bulls bugle? Their loud call attracts females and warns other males to back off during the fall mating season.",
 "agave": "Why does it die after blooming? It pours all the energy it saved for years into one giant flower stalk to make **seeds**, which uses up everything it has.",
 "varnish": "Why does it form in deserts? Dry weather lets the thin coating build up slowly without heavy rains washing it away."
});
