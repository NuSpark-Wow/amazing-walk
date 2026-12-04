/* An Amazing Walk — THE DESERT (Sonoran Desert, Arizona) */
registerWalk({
  id:'desert',
  askExample:'How do desert animals survive without water?',
  scene:{kind:'nature', far:'desertpeaks', farColor:'#b48b86', mid:'cactus', midColor:'#6a9455', near:'cactus', nearColor:'#4e7d3f', ground:'#d8b67e', path:'#c9a36c', plants:'stones'},
  briefing:`Welcome to the <b>Sonoran Desert</b> in Arizona! A <b>desert</b> is any place that gets less than about 10 inches of rain a year. This one gets a little more than that, which makes it one of the greenest, most alive deserts on Earth. It's full of surprises, so stay sharp!`,
  weather:['Clear and sunny, 85°F','Hot and dry, 102°F','Monsoon clouds building, 95°F'],
  pack:[
    {id:'water', e:'💧', n:'Lots of water', tip:'In desert heat, you can lose a quart of sweat an hour. Drink before you feel thirsty.'},
    {id:'hat',   e:'🤠', n:'Wide hat',      tip:'Shade for your face and neck makes a huge difference in the desert sun.'},
    {id:'boots', e:'🥾', n:'Hiking boots',  tip:'Sturdy boots protect your feet from cactus spines and rocks.'},
    {id:'comb',  e:'🪮', n:'Comb',          tip:'Desert hikers use a comb to flick cholla cactus pieces off their skin without touching them.'},
    {id:'light', e:'🔦', n:'UV flashlight', tip:'At night, a UV flashlight makes scorpions glow.'},
    {id:'binos', e:'🔭', n:'Binoculars',    tip:'Great for watching birds nesting in tall saguaros.'}
  ],
  events:[
  { id:'saguaro', type:'find', short:true, dir:'ahead', cat:'Plant · Cactus', emoji:'🌵', name:'Saguaro Cactus',
    wiki:'Saguaro', q:'saguaro cactus sonoran desert', sound:'wind',
    call:'Look ahead! That giant cactus has its arms up like it\'s saying "Hi!"',
    senses:{
      see:'A towering green cactus with thick arms reaching up, covered in rows of sharp spines.',
      smell:'In late spring, its white flowers smell sweet, especially at night.',
      hear:'Listen closely: birds chattering from nest holes in its trunk.',
      touch:'OUCH! Don\'t touch. Its spines are sharp, about 2 inches long.',
      taste:'People harvest its red fruit in summer, but never pick it yourself. Saguaros are protected.'
    },
    learn:[
      ['Only here','Saguaros grow naturally only in the Sonoran Desert of Arizona and Mexico.'],
      ['Slow growers','A saguaro may grow only about an inch in its first 10 years.'],
      ['Arms take forever','It usually takes **50 to 70 years** or more for a saguaro to grow its first arm.'],
      ['Water tank','Pleats on its trunk spread like an accordion to soak up rainwater. A big one can hold hundreds of gallons.'],
      ['Long life','Saguaros can live **150 to 200 years** and grow over 40 feet tall.'],
      ['Protected','In Arizona, it\'s against the law to harm or dig up a saguaro without a permit.']
    ],
    wow:'Wow...Who Knew? A big saguaro full of water can weigh several tons, as much as a couple of cars.'
  },
  { id:'woodpecker', type:'find', short:true, dir:'up', cat:'Animal · Bird', emoji:'🐦', name:'Gila Woodpecker',
    wiki:'Gila_woodpecker', q:'gila woodpecker saguaro nest hole', sound:'drum',
    call:'Look up, near the top of that saguaro. Someone just popped out of a hole!',
    senses:{
      see:'A tan bird with black-and-white striped wings peeking out of a round hole in the cactus. Males have a little red cap.',
      smell:'Cactus flowers nearby smell sweet.',
      hear:'A loud, rolling "churr-churr" call and tapping.',
      touch:'Don\'t touch the bird or its nest.',
      taste:'No tasting! It eats insects, cactus fruit and nectar.'
    },
    learn:[
      ['Cactus carpenter','It pecks a nest hole right into the saguaro.'],
      ['Cactus bandage','The saguaro seals the hole with hard scar tissue, making a cozy cup-shaped nest called a **"saguaro boot."**'],
      ['Waiting to move in','The bird waits months for the hole to dry and harden before moving in.'],
      ['Sharing is caring','After the woodpecker leaves, tiny elf owls, flycatchers and other birds move into its old holes.'],
      ['Cool inside','The inside of a saguaro stays cooler than the air outside, a great place to raise chicks.'],
      ['Old boots','When a saguaro dies, people sometimes find the old boots in its skeleton.']
    ],
    wow:'Wow...Who Knew? Native peoples of the desert once used old saguaro boots as containers to carry water.'
  },
  { id:'roadrunner', type:'find', short:true, dir:'left', cat:'Animal · Bird', emoji:'🐦', name:'Greater Roadrunner',
    wiki:'Greater_roadrunner', q:'greater roadrunner running desert', sound:'snap',
    call:'Look left! Something just zoomed by on foot. Beep beep?',
    senses:{
      see:'A long-legged brown streaky bird with a shaggy crest and a long tail, sprinting along the ground.',
      smell:'Dusty desert air.',
      hear:'A soft, dove-like "coo-coo-coo" and bill clattering. Not "beep beep" like the cartoon!',
      touch:'Don\'t try to catch one!',
      taste:'No tasting! Roadrunners eat lizards, insects, scorpions and even rattlesnakes.'
    },
    learn:[
      ['Speedy','Roadrunners can run about **20 miles per hour**.'],
      ['Snake fighter','They can kill small rattlesnakes by grabbing them and slamming them on rocks.'],
      ['Cuckoo cousin','They belong to the **cuckoo** family, and they can fly, but prefer to run.'],
      ['X marks the spot','Two toes point forward and two back, leaving X-shaped footprints.'],
      ['Solar power','On cold mornings, they fluff their back feathers to soak up sunlight on dark skin.'],
      ['State bird','It\'s the state bird of New Mexico.']
    ],
    wow:'Wow...Who Knew? Roadrunners save water by getting rid of extra salt through a gland near their eyes.'
  },
  { id:'fa1', type:'false', short:true, dir:'right', call:'Look right! Is that smoke?', reveal:'Just a dust devil, a little spinning whirlwind of dust. They pop up on hot afternoons!' },
  { id:'rattler', type:'surprise', short:true, dir:'down', cat:'Reptile · Safety', emoji:'🐍', name:'Rattlesnake!',
    wiki:'Western_diamondback_rattlesnake', q:'western diamondback rattlesnake coiled', sound:'leaves',
    call:'STOP! Look down, next to the trail. Hear that buzzing?',
    easyCall:'Look down, way off the trail. A rattlesnake is resting in the shade. Let\'s learn from a safe distance.',
    choice:{
      q:'You hear a loud buzzing rattle and see a coiled snake a few feet from your boot. What do you do?',
      options:[
        {t:'Freeze, find exactly where it is, then slowly back away the way I came', ok:true, why:'Yes! The rattle is a warning, not an attack. Give it space and it will usually stay put.'},
        {t:'Jump over it and keep going', ok:false, why:'Never step near or over a snake. Rattlesnakes can strike about half their body length.'},
        {t:'Poke it with a stick to make it move', ok:false, why:'Many bites happen when people try to move or bother a snake. Leave it alone.'}
      ]
    },
    senses:{
      see:'A thick snake with a diamond pattern on its back and a rattle at the end of its tail.',
      smell:'No smell to notice, but it\'s "smelling" you by flicking its tongue.',
      hear:'A fast, dry buzzing, like a sprinkler or maracas. That\'s the warning!',
      touch:'NEVER!',
      taste:'Never!'
    },
    learn:[
      ['The rattle','The rattle is made of hollow rings of **keratin** (like fingernails) that buzz when shaken.'],
      ['Not a birthday counter','A new ring forms each time it sheds its skin, which can be a few times a year, so you can\'t count its age by rattles.'],
      ['Heat vision','Pits between its eyes and nose sense body heat, so it can "see" warm animals in the dark.'],
      ['If bitten','Stay calm, call 911, keep the bite area still and get to a hospital. Don\'t cut, suck or ice the bite.'],
      ['Helpful hunters','Rattlesnakes eat lots of mice and rats, keeping their numbers in check.'],
      ['Live babies','Rattlesnakes give birth to live babies instead of laying eggs.']
    ],
    wow:'Wow...Who Knew? Baby rattlesnakes are born with just a tiny button on their tail, which can\'t rattle yet.'
  },
  { id:'jackrabbit', type:'find', short:true, dir:'right', cat:'Animal · Mammal', emoji:'🐇', name:'Black-tailed Jackrabbit',
    wiki:'Black-tailed_jackrabbit', q:'black tailed jackrabbit big ears', sound:'leaves',
    call:'Look right, under that bush. Look at those ENORMOUS ears!',
    senses:{
      see:'A big, lanky rabbit with giant ears, sometimes glowing pink when the sun shines through them.',
      smell:'It smells you before you see it.',
      hear:'Not much. Jackrabbits are silent, except a loud squeal when grabbed by a predator.',
      touch:'Don\'t touch. Wild hares kick hard with their long back legs.',
      taste:'No tasting! Jackrabbits eat grasses, shrubs and cactus.'
    },
    learn:[
      ['Not a rabbit!','Jackrabbits are actually **hares**. Hares are born with fur and open eyes; rabbits aren\'t.'],
      ['Built-in AC','Blood flowing through those big, thin ears gives off heat, helping it cool down in the desert.'],
      ['Speed','They can run about **40 miles per hour** and leap 10 feet in a single bound.'],
      ['Zigzag escape','To escape coyotes and hawks, they zigzag instead of running in a straight line.'],
      ['Water from food','They get most of the water they need from the plants they eat.'],
      ['Shady naps','During hot days, they rest in shallow dips in the shade of a bush.']
    ],
    wow:'Wow...Who Knew? A jackrabbit\'s ears can be about 6 inches long, nearly a third of its body length.'
  },
  { id:'gila', type:'find', dir:'down', cat:'Reptile', emoji:'🦎', name:'Gila Monster',
    wiki:'Gila_monster', q:'gila monster lizard desert', sound:'leaves',
    call:'Look down, by that rock. A pink-and-black beaded lizard!',
    senses:{
      see:'A chunky lizard with bumpy skin like colorful beads, in black and pink or orange.',
      smell:'It finds food by flicking its forked tongue to smell the air and ground.',
      hear:'It may hiss if bothered.',
      touch:'NEVER touch! Its bite is venomous, and it holds on tight.',
      taste:'No tasting! It eats eggs, baby birds and baby rodents.'
    },
    learn:[
      ['Venomous lizard','It\'s one of the very few **venomous** lizards in the world.'],
      ['Slow and shy','Gila monsters are slow and rarely bite. They spend most of their lives hidden underground.'],
      ['Fat storage','It stores fat in its thick tail, which lets it go months without eating.'],
      ['Medicine maker','Scientists made a diabetes medicine based on a chemical in Gila monster saliva.'],
      ['Beaded skin','Its bumps are tiny bony beads called **osteoderms** that act like armor.'],
      ['Protected','It\'s illegal to collect or harm Gila monsters in Arizona.']
    ],
    wow:'Wow...Who Knew? A Gila monster can eat about a third of its body weight in one meal.'
  },
  { id:'pear', type:'find', dir:'left', cat:'Plant · Cactus', emoji:'🌵', name:'Prickly Pear Cactus',
    wiki:'Opuntia_engelmannii', q:'prickly pear cactus fruit', sound:'wind',
    call:'Look left. That cactus looks like a stack of green ping-pong paddles!',
    senses:{
      see:'Flat, round green pads stacked on each other, with bright yellow flowers or purple-red fruit on top.',
      smell:'The ripe fruit smells sweet, like watermelon and bubble gum.',
      hear:'Bees buzzing in the flowers in spring.',
      touch:'Watch out! Besides big spines, it has tiny, hair-like spines called **glochids** that stick in skin and are hard to see.',
      taste:'The pads (nopales) and fruit (tunas) are eaten in Mexican cooking, but only after the spines are carefully removed.'
    },
    learn:[
      ['Pads are stems','Those paddles aren\'t leaves. They\'re flattened stems that store water and make food from sunlight.'],
      ['Real leaves?','The spines are its leaves, changed over time to protect it and lose less water.'],
      ['Food for animals','Javelinas, tortoises, birds and even coyotes eat prickly pear fruit.'],
      ['Purple dye','A tiny insect that lives on prickly pears, the **cochineal**, makes a red dye still used in foods and makeup.'],
      ['Growing new plants','A pad that falls off can sprout roots and grow into a whole new cactus.'],
      ['Flower trick','Touch a flower\'s center gently and the parts move inward, dabbing pollen on visiting bees.']
    ],
    wow:'Wow...Who Knew? Prickly pear fruit is used to make candy, jelly and even pink lemonade.'
  },
  { id:'scorpion', type:'find', dir:'down', cat:'Animal · Arachnid', emoji:'🦂', name:'Glowing Scorpion',
    wiki:'Arizona_bark_scorpion', q:'scorpion glowing under uv light', sound:'leaves',
    call:'Look down! Under that rock you just passed… is something glowing?',
    senses:{
      see:'Under a UV flashlight, a scorpion glows bright blue-green in the dark!',
      smell:'Dusty, dry desert floor.',
      hear:'Silent. Scorpions sense ground vibrations through their legs.',
      touch:'NEVER! Its stinger can be very painful.',
      taste:'No tasting! Scorpions eat crickets, spiders and other insects.'
    },
    learn:[
      ['Why do they glow?','Something in their outer shell glows under UV light. Scientists still aren\'t completely sure why.'],
      ['Not an insect','Scorpions are **arachnids**, the same group as spiders. They have eight legs.'],
      ['Night hunters','They hide under rocks by day and hunt at night.'],
      ['Arizona bark scorpion','This is the most venomous scorpion in the U.S. Its sting hurts badly and can be dangerous for small children.'],
      ['Desert tip','In scorpion country, shake out your shoes and clothes before putting them on.'],
      ['Piggyback babies','Mother scorpions carry their babies on their backs.']
    ],
    wow:'Wow...Who Knew? Some scorpions can go up to a year without eating, and some have survived being frozen overnight.'
  },
  { id:'flood', type:'surprise', dir:'behind', cat:'Weather · Safety', emoji:'🌩️', name:'Flash Flood!',
    wiki:'Flash_flood', q:'flash flood desert wash arizona', sound:'thunder', storm:true, prefer:'serper',
    call:'Look behind you! Dark storm clouds over the mountains… and a rumbling sound in the dry wash.',
    easyCall:'Look behind you! A storm is pouring rain over the faraway mountains. Let\'s learn about flash floods from up here.',
    choice:{
      q:'You\'re walking in a dry, sandy creek bed (a wash). It\'s storming in the distance and you hear a roar. What do you do?',
      options:[
        {t:'Keep walking. It\'s not even raining here', ok:false, why:'Flash floods can come from storms miles away. The water rushes down dry washes with almost no warning.'},
        {t:'Climb out of the wash to higher ground right away', ok:true, why:'Yes! Get to high ground fast and stay there until the water goes down.'},
        {t:'Wait and watch from the middle of the wash', ok:false, why:'A wall of water, mud and rocks can arrive in seconds. Never stay in a wash during a storm.'}
      ]
    },
    senses:{
      see:'A muddy brown wall of water rushing down a dry creek bed, carrying branches and rocks.',
      smell:'The sweet, sharp smell of rain on creosote bushes. Desert people call it the "smell of rain."',
      hear:'A roar like a freight train, getting louder.',
      touch:'Cool wind gusts and big, heavy raindrops.',
      taste:'Dusty air turning damp.'
    },
    learn:[
      ['What is a flash flood?','A sudden flood that rises in minutes after heavy rain, often in dry places.'],
      ['Monsoon season','In Arizona, summer storms called the **monsoon** bring sudden heavy rain, mostly July through September.'],
      ['Hard ground','Dry desert ground soaks up water slowly, so rain runs off fast into washes and canyons.'],
      ['Turn around, don\'t drown','Just **6 inches** of moving water can knock a person down, and about **a foot** can carry away a car.'],
      ['Never drive through','Most flood deaths happen in cars. Never drive into flooded roads.'],
      ['The good side','Floods bring water and nutrients that make the desert burst into green and flowers.']
    ],
    wow:'Wow...Who Knew? That famous "smell of rain" in the desert comes mostly from oils in the creosote bush.'
  },
  { id:'coyote', type:'find', dir:'behind', cat:'Animal · Mammal', emoji:'🐺', name:'Coyote',
    wiki:'Coyote', q:'coyote in sonoran desert', sound:'growl',
    call:'Look behind you! Something is trotting along the trail…',
    senses:{
      see:'A thin, tan dog-like animal with big pointed ears and a bushy tail held low.',
      smell:'Coyotes mark their territory with strong scents.',
      hear:'At dusk, wild yips, barks and howls. A few coyotes can sound like a dozen!',
      touch:'Never approach or feed coyotes.',
      taste:'No tasting! Coyotes eat rabbits, mice, fruit, insects and almost anything else.'
    },
    learn:[
      ['Super adaptable','Coyotes live almost everywhere in North America, from deserts to big cities.'],
      ['Diet','An **omnivore**, they eat both plants and animals, which helps them survive anywhere.'],
      ['Speed','They can run about **40 miles per hour**.'],
      ['Teamwork','Sometimes they hunt in pairs or family groups.'],
      ['Trickster','In many Native American stories, Coyote is a clever trickster character.'],
      ['Safety','If one approaches, stand tall, wave your arms and make noise.']
    ],
    wow:'Wow...Who Knew? Coyotes have been spotted living in New York City, Chicago and Los Angeles.'
  },
  { id:'ocotillo', type:'find', dir:'right', cat:'Plant · Desert', emoji:'🌿', name:'Ocotillo',
    wiki:'Fouquieria_splendens', q:'ocotillo red flowers desert', sound:'wind',
    call:'Look right. Is that a bunch of dead sticks… with red flames on top?',
    senses:{
      see:'Tall, thorny, whip-like stems shooting up from the ground, tipped with bright red flowers.',
      smell:'Light, sweet flowers.',
      hear:'Hummingbirds zipping in and out of the red flowers.',
      touch:'Careful, the stems are covered in thorns.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Not a cactus','It looks like one but belongs to a different plant family.'],
      ['Instant leaves','Within days after a good rain, it covers itself in small green leaves.'],
      ['Leaf dropper','When it gets dry again, it drops its leaves to save water, sometimes several times a year.'],
      ['Living fences','People in the desert plant cut ocotillo stems in a row, and they root and grow into a living fence.'],
      ['Hummingbird food','Its red tube-shaped flowers are perfect for hummingbird beaks.'],
      ['Tall stems','Its stems can reach about 20 feet tall.']
    ],
    wow:'Wow...Who Knew? An ocotillo can look totally dead for months, then turn green almost overnight after rain.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('desert', {
 "saguaro": "Why does it have pleats? The pleats let the trunk swell like an **accordion** when it soaks up rain and shrink during dry times.",
 "woodpecker": "Why nest inside a cactus? The spines guard against predators, and the inside stays cooler than the hot desert air.",
 "roadrunner": "Why does it run instead of fly? Running lets it chase lizards and insects across the ground and saves energy in the heat.",
 "rattler": "Why does it rattle? To warn big animals to stay away, so it doesn't get stepped on or have to waste its **venom**.",
 "jackrabbit": "Why does it have such huge ears? Big ears hear predators coming, and blood flowing through them gives off heat to cool it down.",
 "gila": "Why does it stay underground most of the time? Underground burrows are cooler and safer. It only comes out to find food.",
 "pear": "Why does it have spines instead of leaves? Spines lose much less water than leaves, and they protect the cactus from thirsty animals.",
 "scorpion": "Why does it hunt at night? Nights are cooler, and darkness helps it surprise prey and hide from predators.",
 "flood": "Why does dry ground flood so fast? Hard, sun-baked desert soil soaks up water slowly, so rain rushes off into washes and canyons.",
 "coyote": "Why do coyotes howl? Howls help family members find each other and tell other coyotes, \"This area is ours.\"",
 "ocotillo": "Why does it drop its leaves? Leaves lose water into the dry air, so dropping them during droughts saves the plant's water."
});
