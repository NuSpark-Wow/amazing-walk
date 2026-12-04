/* An Amazing Walk — MOUNTAIN TRAIL (Rocky Mountains, Colorado) */
registerWalk({
  id:'mountain',
  askExample:'Why is it colder at the top of a mountain if it\'s closer to the sun?',
  scene:{kind:'nature', far:'peaks', farColor:'#7d8ea3', mid:'firs', midColor:'#2f5a43', near:'firs', nearColor:'#284d3a', ground:'#6f8f4a', path:'#9c8466', plants:'grass'},
  briefing:`Welcome to the <b>Rocky Mountains</b> in Colorado! We're hiking a trail high above <b>tree line</b>, the height where it gets too cold and windy for trees to grow. The air is thinner up here, so take it slow, breathe deep and keep your eyes open!`,
  weather:['Crisp and sunny, 58°F','Cool with puffy clouds, 52°F','Foggy morning, 45°F'],
  pack:[
    {id:'water',  e:'💧', n:'Water bottle',  tip:'Thin, dry mountain air makes you lose water just by breathing.'},
    {id:'layers', e:'🧥', n:'Warm layers',   tip:'Mountain weather can drop 20 degrees in an hour. Layers let you adjust.'},
    {id:'sun',    e:'🧴', n:'Sunscreen',     tip:'At high altitude, sunlight is stronger, and snow reflects it back at you.'},
    {id:'snack',  e:'🥜', n:'Trail mix',     tip:'Hiking uphill burns lots of energy. Never feed it to marmots!'},
    {id:'binos',  e:'🔭', n:'Binoculars',    tip:'Spot mountain goats on cliffs and eagles soaring.'},
    {id:'poles',  e:'🥢', n:'Hiking poles',  tip:'Great for balance on rocky, steep trails.'}
  ],
  events:[
  { id:'marmot', type:'find', short:true, dir:'left', cat:'Animal · Mammal', emoji:'🦫', name:'Yellow-bellied Marmot',
    wiki:'Yellow-bellied_marmot', q:'yellow bellied marmot on rock', sound:'screech',
    call:'Look left, on that big rock! Someone is sunbathing… and whistling!',
    senses:{
      see:'A chubby, furry animal the size of a house cat, stretched out on a warm rock, with a yellowish belly.',
      smell:'Marmots smell food from far away, including hikers\' snacks.',
      hear:'A sharp, loud whistle! That\'s why people call them "whistle pigs." It warns the others of danger.',
      touch:'Don\'t touch or feed them. They can bite, and they\'ve been known to chew on backpacks and even car wires.',
      taste:'No tasting! Marmots eat grasses, flowers and seeds.'
    },
    learn:[
      ['Big squirrel','Marmots are actually large ground squirrels.'],
      ['Long naps','They **hibernate** (sleep deeply through winter) for as long as **8 months** a year.'],
      ['Sun lovers','They bask on rocks to warm up on chilly mornings.'],
      ['Lookouts','One marmot often watches for eagles and coyotes while the others eat.'],
      ['Fattening up','All summer, they eat and eat to build fat for their long winter sleep.'],
      ['Family colonies','They live in groups with burrows under the rocks.']
    ],
    wow:'Wow...Who Knew? The groundhog from Groundhog Day is a type of marmot too.'
  },
  { id:'pika', type:'find', short:true, dir:'down', cat:'Animal · Mammal', emoji:'🐭', name:'American Pika',
    wiki:'American_pika', q:'american pika with flowers in mouth', sound:'screech',
    call:'Look down, between those rocks! A tiny face with a mouthful of flowers!',
    senses:{
      see:'A tiny, round, potato-shaped animal with round ears, carrying a bundle of grass and flowers in its mouth.',
      smell:'The sweet smell of drying grass from its hidden "hay pile."',
      hear:'A squeaky little "EEP!" call.',
      touch:'Don\'t touch. Pikas are tiny and easily stressed.',
      taste:'No tasting! Pikas eat grasses and wildflowers.'
    },
    learn:[
      ['Rabbit cousin','Pikas look like mice but are relatives of rabbits.'],
      ['Haymakers','All summer, they gather plants and pile them under rocks to dry like hay, food for winter.'],
      ['No winter nap','Unlike marmots, pikas do NOT hibernate. They live on their hay piles all winter under the snow.'],
      ['Heat sensitive','Their thick fur is made for cold. Pikas can overheat on warm days, so they hide in cool rocks.'],
      ['Climate clue','Scientists watch pikas closely because warming temperatures can push them higher up mountains.'],
      ['Habitat','Piles of broken rock called **talus** high in western mountains.']
    ],
    wow:'Wow...Who Knew? A single pika may make hundreds of trips a day to build its hay pile.'
  },
  { id:'fa1', type:'false', short:true, dir:'ahead', call:'Look ahead! Is something moving on that slope?', reveal:'Just a cloud shadow sliding across the mountain. They move fast up here!' },
  { id:'goat', type:'find', short:true, dir:'right', cat:'Animal · Mammal', emoji:'🐐', name:'Mountain Goat',
    wiki:'Mountain_goat', q:'mountain goat on cliff rocky mountains', sound:'snap',
    call:'Look right, way up that cliff! A white animal standing on… nothing?!',
    senses:{
      see:'A shaggy white animal with a beard and short black horns, standing on a ledge barely wider than its hooves.',
      smell:'Too far to smell, which is fine. Goats are pretty stinky up close!',
      hear:'Clattering rocks as it hops across the cliff.',
      touch:'Never approach. Those horns are sharp, and they can be aggressive.',
      taste:'No tasting! Mountain goats eat grasses, mosses and lichens. They also love licking salt.'
    },
    learn:[
      ['Not a real goat','Despite the name, it\'s more closely related to antelopes than to farm goats.'],
      ['Climbing gear','Its hooves have hard outer edges and soft, grippy pads, like climbing shoes.'],
      ['Double coat','A woolly undercoat and long outer hair keep it warm in winter storms.'],
      ['Climbing kids','Baby goats, called **kids**, can climb within hours of being born.'],
      ['Salt seekers','They lick rocks, and sometimes hikers\' sweaty gear, to get salt.'],
      ['Safety','Stay at least 50 yards away, and never let them lick you or your stuff.']
    ],
    wow:'Wow...Who Knew? Mountain goats can jump nearly 12 feet in one leap.'
  },
  { id:'eagle', type:'find', short:true, dir:'up', cat:'Animal · Bird', emoji:'🦅', name:'Golden Eagle',
    wiki:'Golden_eagle', q:'golden eagle soaring mountains', sound:'screech',
    call:'Look up! A huge dark bird is circling the peak…',
    senses:{
      see:'A big, dark brown eagle with golden feathers on the back of its head, soaring in wide circles.',
      smell:'Eagles hunt with eyesight, not smell.',
      hear:'A high, thin whistle or yelp, which is surprisingly quiet for such a big bird.',
      touch:'Never. Its talons are powerful enough to carry off a rabbit.',
      taste:'No tasting! Golden eagles hunt rabbits, marmots and ground squirrels.'
    },
    learn:[
      ['Dive speed','When diving after prey, golden eagles can reach over **150 miles per hour**.'],
      ['Wingspan','Their wings can stretch more than **7 feet** across.'],
      ['Eagle eyes','They can spot a rabbit from more than a mile away.'],
      ['Huge nests','They build nests on cliffs and reuse them for years, adding sticks until they\'re enormous.'],
      ['National bird','It\'s the national bird of Mexico, Germany and several other countries.'],
      ['Partners','Golden eagle pairs often stay together for life.']
    ],
    wow:'Wow...Who Knew? Some golden eagle nests are used for so long that they grow taller than a person.'
  },
  { id:'altitude', type:'surprise', short:true, dir:'ahead', cat:'Body · Safety', emoji:'😵', name:'Altitude Sickness!',
    wiki:'Altitude_sickness', q:'hikers high altitude trail colorado', prefer:'serper', sound:'wind',
    call:'Look ahead at the trail. It keeps climbing… and your head is starting to pound.',
    easyCall:'Look ahead! We\'re above 11,000 feet. Let\'s learn what thin air does to your body.',
    choice:{
      q:'High on the trail, you get a headache, feel sick to your stomach and dizzy. What do you do?',
      options:[
        {t:'Push on to the top. It\'s just a little farther', ok:false, why:'Going higher while sick from altitude can make it much worse, even dangerous.'},
        {t:'Stop, rest, drink water, and head back down if I don\'t feel better', ok:true, why:'Yes! Going down even 1,000 to 2,000 feet usually helps fast.'},
        {t:'Run uphill to get it over with', ok:false, why:'Hard exercise up high makes altitude sickness worse. Slow and steady is safest.'}
      ]
    },
    senses:{
      see:'Wide views, but you may notice you\'re breathing faster and harder.',
      smell:'Crisp, clean, cold air.',
      hear:'Your own heartbeat and breathing, louder than usual.',
      touch:'Chilly wind, even on a sunny day.',
      taste:'Your mouth gets dry quickly in the thin, dry air.'
    },
    learn:[
      ['Why it happens','Higher up, the air is thinner, so each breath brings in less **oxygen**.'],
      ['How much less?','On top of a 14,000-foot mountain, each breath holds about **40% less oxygen** than at the beach.'],
      ['Who gets it?','Anyone, even fit athletes. It often starts above about 8,000 feet.'],
      ['Signs','Headache, upset stomach, dizziness, tiredness and trouble sleeping.'],
      ['Prevention','Go up slowly, drink plenty of water and rest. Climbers say "climb high, sleep low."'],
      ['Your body adjusts','Over days and weeks, your body makes more red blood cells to carry oxygen.']
    ],
    wow:'Wow...Who Knew? Water boils at a lower temperature up high. On a tall mountain, pasta takes longer to cook!'
  },
  { id:'aspen', type:'find', dir:'right', cat:'Plant · Tree', emoji:'🌳', name:'Quaking Aspen Grove',
    wiki:'Populus_tremuloides', q:'quaking aspen grove colorado fall', sound:'leaves',
    call:'Look right, at that grove of white trees. Why are all the leaves shaking?',
    senses:{
      see:'White-barked trees with black marks, and round leaves fluttering in the slightest breeze, golden in fall.',
      smell:'Fresh and green, a little like cut grass.',
      hear:'A soft rattling, like gentle rain or applause. That\'s why they\'re called "quaking."',
      touch:'The bark is smooth and powdery white.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Why they quake','Each leaf hangs on a flat stem that twists easily, so leaves flutter in any breeze.'],
      ['One giant tree?','A whole grove can be ONE living thing, with all the trunks sprouting from the same roots.'],
      ['Pando','A grove in Utah called **Pando** has around 47,000 trunks on one root system, and it\'s one of the heaviest living things on Earth.'],
      ['Green bark','Its bark can make food from sunlight, which helps it in early spring before leaves grow.'],
      ['Fire survivors','After a fire, the roots survive underground and send up new sprouts.'],
      ['Golden fall','In autumn, aspen groves turn whole mountainsides bright gold.']
    ],
    wow:'Wow...Who Knew? Some aspen root systems may be thousands of years old, even though each trunk lives only about 100 years.'
  },
  { id:'columbine', type:'find', dir:'down', cat:'Plant · Wildflower', emoji:'🌸', name:'Blue Columbine',
    wiki:'Aquilegia_coerulea', q:'colorado blue columbine flower', sound:'wind',
    call:'Look down, by your boots. A blue-and-white star-shaped flower!',
    senses:{
      see:'A flower with blue-violet petals around a white center, with long spurs sticking out the back.',
      smell:'A light, sweet scent.',
      hear:'Bumblebees and hummingbirds buzzing from flower to flower.',
      touch:'Soft, delicate petals. Look, but don\'t pick.',
      taste:'Not for tasting!'
    },
    learn:[
      ['State flower','The blue columbine is the state flower of **Colorado**.'],
      ['Protected','Colorado law protects it, so picking it on public land is limited.'],
      ['Nectar spurs','Those long spurs hold sweet nectar. Only long-tongued insects and hummingbirds can reach it.'],
      ['The name','"Columbine" comes from a Latin word for dove. Some say the flower looks like a group of doves.'],
      ['Mountain bloomer','It blooms in early summer, after the snow melts.'],
      ['Wildflower meadows','Short mountain summers make wildflowers bloom all at once in a burst of color.']
    ],
    wow:'Wow...Who Knew? Colorado schoolchildren voted to pick the columbine as their state flower back in 1891.'
  },
  { id:'moose', type:'surprise', dir:'left', cat:'Animal · Safety', emoji:'🫎', name:'Moose!',
    wiki:'Moose', q:'moose in colorado willows', sound:'snap',
    call:'Look left, in the willows by the stream. That\'s no deer… that\'s a MOOSE!',
    easyCall:'Look left, across the valley! A moose is wading in the stream, safely far away.',
    choice:{
      q:'A moose in the willows lowers its head, lays its ears back and the hair on its back stands up. What do you do?',
      options:[
        {t:'Stay still and take a close-up photo', ok:false, why:'Those are warning signs that it\'s about to charge. Moose cause more injuries than bears in some places.'},
        {t:'Back away. If it charges, run and get behind a big tree, rock or car', ok:true, why:'Right! Unlike bears, it\'s OK to run from a moose. They usually stop chasing once you\'re out of their space.'},
        {t:'Wave my arms and walk toward it', ok:false, why:'Never approach a moose, especially a mother with a calf.'}
      ]
    },
    senses:{
      see:'A giant dark brown animal with long legs, a humped back, a big droopy nose and, on males, huge flat antlers.',
      smell:'Swampy, muddy willows. Moose love wet places.',
      hear:'Splashing in the water, and in fall, deep grunts from bulls.',
      touch:'NEVER! A moose can kick in any direction with its long legs.',
      taste:'No tasting! Moose eat willows, water plants and twigs.'
    },
    learn:[
      ['Biggest deer','Moose are the largest members of the deer family. Bulls can weigh over **1,000 pounds**.'],
      ['Tall','They can stand around 6 feet tall at the shoulder, taller than most people.'],
      ['Swimmers','Moose are strong swimmers and can dive underwater to eat plants.'],
      ['Warning signs','Ears back, head down and raised hair on its back mean "Back off!"'],
      ['Moms are protective','Mother moose with calves are the most dangerous. Never get between them.'],
      ['Antlers','A bull\'s flat antlers can spread 5 feet across, and he sheds them every winter.']
    ],
    wow:'Wow...Who Knew? A moose can close its nostrils to keep water out while it eats plants underwater.'
  },
  { id:'snow', type:'find', dir:'right', cat:'Nature · Mystery', emoji:'🍉', name:'Watermelon Snow',
    wiki:'Watermelon_snow', q:'watermelon snow pink snow mountains', sound:'wind',
    call:'Look right, at that snowfield. Why is the snow… PINK?',
    senses:{
      see:'Patches of summer snow tinted pink and red, like someone spilled fruit punch.',
      smell:'Some people say it smells faintly like watermelon!',
      hear:'Crunch, crunch, if you walk across old summer snow.',
      touch:'Cold, grainy, slushy snow.',
      taste:'Don\'t eat it! The tiny living things in it can upset your stomach.'
    },
    learn:[
      ['What makes it pink?','Tiny living things called **algae** live in the snow. They make a red color that protects them from strong sunlight, like sunscreen.'],
      ['Life on ice','These algae are made for cold. They stay asleep all winter and grow when the snow begins to melt.'],
      ['Faster melting','Pink snow absorbs more sunlight than white snow, so it melts faster.'],
      ['Found worldwide','Watermelon snow appears on mountains and in polar regions around the world.'],
      ['Ancient observers','Ancient writers, including the Greek thinker Aristotle, wrote about pink snow.'],
      ['Tiny swimmers','The algae have little tails that help them move through the melting snow.']
    ],
    wow:'Wow...Who Knew? A single teaspoon of watermelon snow can hold thousands upon thousands of tiny algae cells.'
  },
  { id:'lake', type:'find', dir:'ahead', cat:'Nature · Water', emoji:'🏞️', name:'Alpine Lake',
    wiki:'Tarn_(lake)', q:'alpine lake colorado rocky mountains', sound:'water',
    call:'Look ahead, over the ridge. A perfect blue lake, tucked between the peaks!',
    senses:{
      see:'A clear, bright blue-green lake reflecting the mountains like a mirror.',
      smell:'Cold, fresh water and wet stone.',
      hear:'Trickling snowmelt streams flowing into the lake.',
      touch:'Freezing cold, even in summer, because it\'s filled by melting snow.',
      taste:'Even clear mountain water can have germs. Always filter or boil it first.'
    },
    learn:[
      ['Carved by ice','Many mountain lakes sit in bowls carved by **glaciers** (huge rivers of ice) during the last Ice Age.'],
      ['The name','A small lake in a glacier-carved bowl is called a **tarn**.'],
      ['Why so blue?','Fine rock dust from glaciers, called **rock flour**, and the deep, clear water make the color glow.'],
      ['Short summers','Some alpine lakes stay frozen until early summer.'],
      ['Water towers','Mountain snow and lakes feed rivers that supply water to cities far away.'],
      ['Leave no trace','Fragile plants grow around alpine lakes. Stay on the trail to protect them.']
    ],
    wow:'Wow...Who Knew? Some alpine lakes in Colorado sit higher than 12,000 feet above sea level.'
  },
  { id:'lichen', type:'find', dir:'down', cat:'Nature · Partners', emoji:'🟠', name:'Rock Lichen',
    wiki:'Lichen', q:'colorful lichen on rocks mountain', sound:'wind',
    call:'Look down at the boulders. Who painted orange and green spots on them?',
    senses:{
      see:'Crusty patches of orange, yellow, green and gray spreading across the rocks like paint splatters.',
      smell:'Very faint and earthy.',
      hear:'Silent, but very busy for a very long time.',
      touch:'Crusty and dry, almost part of the rock. Don\'t scrape it off.',
      taste:'Not for tasting!'
    },
    learn:[
      ['A team, not one thing','A lichen is a partnership between a **fungus** and a tiny food-making partner like **algae**.'],
      ['Teamwork','The algae make food from sunlight; the fungus gives them a home and protection.'],
      ['Super slow','Some lichens grow only about a millimeter a year.'],
      ['Rock breakers','Lichens slowly break down rock into soil, one of the first steps in making new land.'],
      ['Air quality checkers','Many lichens can\'t grow in polluted air, so scientists use them to check air quality.'],
      ['Ancient life','Some lichen patches may be thousands of years old.']
    ],
    wow:'Wow...Who Knew? Lichens are so tough that scientists have kept some alive after exposing them to the conditions of outer space.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('mountain', {
 "marmot": "Why does it whistle? To warn the whole colony that an eagle, coyote or person is coming.",
 "pika": "Why does it gather hay? Pikas don't hibernate, so they need a stash of food to eat under the snow all winter.",
 "goat": "Why is it white? White blends in with snow and pale cliffs, helping it hide from predators.",
 "eagle": "Why are its eyes so sharp? Eagles have far more light-sensing cells in their eyes than people do, letting them spot prey from very high up.",
 "altitude": "Why is the air thinner up high? There's less air pressing down from above, so the air spreads out, and each breath holds less **oxygen**.",
 "aspen": "Why is the bark white? Scientists think the powdery white coating reflects strong mountain sunlight and helps protect the bark from sunburn damage.",
 "columbine": "Why does it have long spurs? The spurs hold **nectar** where only long-tongued visitors like hummingbirds and moths can reach it.",
 "moose": "Why does it have such long legs? Long legs help it wade through deep snow and water to reach plants.",
 "snow": "Why is the snow pink? Tiny **algae** in the snow make a red color that works like sunscreen against strong mountain sunlight.",
 "lake": "Why is the water so cold? It's filled by melting snow and ice, and the air high in the mountains stays cool.",
 "lichen": "Why can it grow on bare rock? Its two partners work together: one makes food from sunlight, and the other holds water and grips the rock."
});
