/* An Amazing Walk — NEW YORK CITY (Midtown Manhattan) */
registerWalk({
  id:'nyc',
  askExample:'How do they build skyscrapers so tall?',
  scene:{kind:'city', style:'tall', landmark:'empire', palette:['#8d939b','#a9a39a','#b8ad9b','#7e8792','#c4b8a6'], farColor:'#a3afbd', sidewalk:'#bdb8ae'},
  briefing:`Welcome to <b>New York City</b>! We're walking through Midtown Manhattan, an island packed with skyscrapers, yellow taxis and more than 8 million people. New Yorkers walk fast, so keep up, look up, and watch for my calls!`,
  weather:['Sunny and bright, 74°F','Gray and breezy, 61°F','Light rain showers, 58°F'],
  events:[
  { id:'times', type:'find', short:true, dir:'ahead', cat:'Landmark · Culture', emoji:'🌆', name:'Times Square',
    wiki:'Times_Square', q:'times square billboards new york', sound:'snap',
    call:'Look ahead! Giant glowing screens on every building!',
    senses:{
      see:'Huge flashing billboards stacked up the sides of buildings, bright even in the daytime, and crowds everywhere.',
      smell:'Roasted nuts, hot pretzels and city air.',
      hear:'Honking taxis, street performers, music and people speaking dozens of languages.',
      touch:'Shoulder-to-shoulder crowds. Hold your bag in front of you.',
      taste:'Sweet, cinnamon-roasted nuts from a street cart!'
    },
    learn:[
      ['How it got its name','It was named in 1904 after **The New York Times** newspaper moved its headquarters here.'],
      ['Crossroads of the World','Hundreds of thousands of people pass through Times Square on a busy day.'],
      ['New Year\'s Eve','The famous ball drop has happened here since **1907**.'],
      ['Billboard rules','City rules actually REQUIRE buildings here to have big, bright signs.'],
      ['Broadway','The theaters nearby are called Broadway, home to famous musicals.'],
      ['Culture','People from all over the world visit, making it one of the most visited places on Earth.']
    ],
    wow:'Wow...Who Knew? The New Year\'s Eve ball weighs nearly 12,000 pounds and is covered in thousands of crystal triangles.'
  },
  { id:'empire', type:'find', short:true, dir:'up', cat:'Architecture', emoji:'🏙️', name:'Empire State Building',
    wiki:'Empire_State_Building', q:'empire state building from street', sound:'wind',
    call:'Look up, WAY up! See that famous pointy skyscraper?',
    senses:{
      see:'A tall Art Deco skyscraper with a pointed spire. At night its top glows in colors that change for holidays.',
      smell:'Down here, city air. Up on the observation deck, fresh, windy air.',
      hear:'Up top, the wind howls. Down here, traffic roars.',
      touch:'Its outside is covered in limestone and shiny metal strips.',
      taste:'Not for tasting, but there are snack bars inside!'
    },
    learn:[
      ['Speed builders','It was finished in **1931** after only about **13 months** of building.'],
      ['How tall?','It\'s **102 stories**, and about 1,454 feet to the tip of its antenna.'],
      ['Tallest for 40 years','It was the world\'s tallest building for nearly 40 years.'],
      ['Lightning rod','Lightning strikes it about **20 to 25 times** a year. The building is designed to take it safely.'],
      ['Art Deco','Its style is called **Art Deco**: bold lines, steps and shiny metal, popular in the 1920s and \'30s.'],
      ['Stair race','Every year, runners race up its 1,576 steps to the 86th floor.']
    ],
    wow:'Wow...Who Knew? The Empire State Building has its own ZIP code: 10118.'
  },
  { id:'fa1', type:'false', short:true, dir:'up', call:'Look up! Something swooped right over us!', reveal:'Just a flock of pigeons. New York has a LOT of them!' },
  { id:'taxi', type:'find', short:true, dir:'left', cat:'City Life', emoji:'🚕', name:'Yellow Taxi',
    wiki:'Taxicabs_of_New_York_City', q:'new york yellow taxi cab', sound:'snap',
    call:'Look left! A whole river of yellow cars!',
    senses:{
      see:'Bright yellow taxis with a light on top. If the number on the roof is lit, the cab is free.',
      smell:'Car exhaust and hot pavement.',
      hear:'HONK! New Yorkers are famous for honking.',
      touch:'Inside, a slippery back seat and a little TV screen.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Why yellow?','Yellow is easy to spot from far away, so taxi companies chose it. City rules made all official taxis yellow in the 1960s.'],
      ['How many?','There are about **13,000** official yellow cabs in the city.'],
      ['Hailing a cab','Stick your arm out at the curb. A cab with its roof light on will stop.'],
      ['The medallion','Each official cab needs a permit called a **medallion**, a metal badge on the hood.'],
      ['Green taxis','Green "boro taxis" serve neighborhoods outside Midtown.'],
      ['Culture','Yellow cabs appear in so many movies that they\'re a symbol of the city.']
    ],
    wow:'Wow...Who Knew? Taxis have been around in New York since 1907, when the first gas-powered cabs hit the streets.'
  },
  { id:'cart', type:'find', short:true, dir:'right', cat:'Food', emoji:'🥨', name:'Pretzel & Hot Dog Cart',
    wiki:'Hot_dog_stand', q:'new york street food cart pretzel hot dog', sound:'snap', prefer:'serper',
    call:'Look right. Smell that? A street food cart with giant pretzels!',
    senses:{
      see:'A silver cart with a striped umbrella, steaming hot dogs and soft pretzels hanging in the window.',
      smell:'Salty, warm pretzels, sizzling hot dogs and onions.',
      hear:'"Pretzel, two dollars! Hot dogs!" Vendors call out to customers.',
      touch:'A warm, soft pretzel with crunchy salt on top.',
      taste:'Chewy, salty pretzel, with yellow mustard if you like it New York style!'
    },
    learn:[
      ['Street food city','New York has thousands of licensed food carts and trucks.'],
      ['History','Pushcarts selling food have been part of city life since the 1800s, often run by new immigrants.'],
      ['Hot dog history','German immigrants brought sausages called "frankfurters" to New York in the 1800s.'],
      ['Food from everywhere','Today\'s carts sell halal platters, tacos, dumplings, arepas and more.'],
      ['Permits','Every cart needs a city permit, and there\'s a long waiting list to get one.'],
      ['Culture','Grabbing a quick bite from a cart is a classic New York experience.']
    ],
    wow:'Wow...Who Knew? Hot dog carts in the busiest spots near Central Park have paid the city huge sums every year just for the right to park there.'
  },
  { id:'steam', type:'find', short:true, dir:'down', cat:'City Mystery', emoji:'💨', name:'Steam from the Street',
    wiki:'New_York_City_steam_system', q:'new york steam pipe orange stack street', sound:'wind',
    call:'Look down, at that orange-and-white tube in the street. Steam is pouring out of the ground!',
    senses:{
      see:'White steam rising out of a striped orange-and-white chimney sitting in the middle of the street.',
      smell:'Warm, damp air, a little like a laundry room.',
      hear:'A soft hissing whoosh.',
      touch:'Stay back. The steam is hot!',
      taste:'Not for tasting!'
    },
    learn:[
      ['What is it?','New York has a giant system of underground pipes that carry **steam** to heat buildings.'],
      ['Biggest in America','It\'s the biggest steam system in the U.S., serving well over a thousand buildings.'],
      ['Since 1882','The steam system began in **1882**.'],
      ['Why the chimneys?','When water leaks onto hot steam pipes, it makes extra steam. Workers place the tall striped stacks to carry it up and away from people.'],
      ['Uses','The steam heats buildings, warms water and even helps run air conditioning in some buildings.'],
      ['Under the street','Below the sidewalks are tunnels for subways, water, gas, electricity and steam.']
    ],
    wow:'Wow...Who Knew? The Empire State Building is heated by the city\'s underground steam system.'
  },
  { id:'cross', type:'surprise', short:true, dir:'ahead', cat:'Street Smarts · Safety', emoji:'🚦', name:'Crossing the Street!',
    wiki:'Pedestrian_crossing', q:'new york crosswalk walk signal', prefer:'serper', sound:'snap',
    call:'Look ahead at the corner. The crowd is starting to cross… but the hand is still flashing red!',
    easyCall:'Look ahead at the crosswalk signal. Let\'s learn the city rules for crossing safely!',
    choice:{
      q:'The "Don\'t Walk" hand is flashing and everyone around you starts to cross. What do you do?',
      options:[
        {t:'Follow the crowd. They know what they\'re doing', ok:false, why:'Crowds cross against the signal all the time, and cars, bikes and delivery scooters can come fast.'},
        {t:'Wait for the walk signal, then look both ways, including the bike lane, before stepping off', ok:true, why:'Smart! In big cities, check for cars, bikes and scooters every time, even with a walk signal.'},
        {t:'Run across fast before the light changes', ok:false, why:'Running through traffic is how people get hurt. A few seconds of waiting is worth it.'}
      ]
    },
    senses:{
      see:'A glowing white walking person means GO. A flashing or solid red hand means don\'t start crossing.',
      smell:'Exhaust from idling cars at the light.',
      hear:'Honking, bike bells, and some crosswalks that beep or talk for people who can\'t see the signal.',
      touch:'Bumpy yellow panels at the curb edge warn people who are blind that the street begins.',
      taste:'Not for tasting!'
    },
    learn:[
      ['The countdown','Many signals show a countdown so you know how many seconds are left to cross.'],
      ['Bike lanes','Bikes and electric scooters ride in their own lanes, sometimes going opposite the cars.'],
      ['Blocks','In Manhattan, about 20 north-south blocks equal 1 mile.'],
      ['The grid','Most of Manhattan is laid out in a **grid**: avenues run north-south and streets run east-west.'],
      ['Talking signals','Accessible signals beep or speak to help people who are blind or have low vision.'],
      ['City walking','New Yorkers often walk miles a day. Walking can be faster than driving in traffic!']
    ],
    wow:'Wow...Who Knew? New York City has more than 13,000 traffic signals.'
  },
  { id:'subway', type:'find', dir:'down', cat:'City Life · Transit', emoji:'🚇', name:'The Subway',
    wiki:'New_York_City_Subway', q:'new york subway station entrance train', sound:'thunder',
    call:'Look down those stairs! Feel that rumble under your feet?',
    senses:{
      see:'Stairs leading underground, with green globes marking the entrance, and colorful circles with numbers and letters for each train line.',
      smell:'Warm, musty underground air.',
      hear:'A rumbling roar and squealing brakes as a train pulls in. "Stand clear of the closing doors, please!"',
      touch:'A rush of warm wind blows through the station just before a train arrives.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Since 1904','New York\'s subway opened in **1904**.'],
      ['Always open','It runs 24 hours a day, 7 days a week, one of the few big subways that never closes.'],
      ['So many stations','It has **472 stations**, among the most of any subway in the world.'],
      ['Riders','Millions of people ride it on a typical weekday.'],
      ['Color code','Each line has its own color and letter or number, like the 1 train or the A train.'],
      ['Green and red globes','Green lamps at an entrance mean it\'s open all the time. Red means exit only or limited hours.']
    ],
    wow:'Wow...Who Knew? Laid end to end, all the subway\'s track would stretch about 665 miles.'
  },
  { id:'lost', type:'surprise', dir:'behind', cat:'Street Smarts · Safety', emoji:'🧭', name:'Separated in the Crowd!',
    wiki:'Lost_child', q:'crowded new york sidewalk', prefer:'serper', sound:'snap',
    call:'Look behind you! Wait… where did your group go?!',
    easyCall:'Look behind you at the crowd. Let\'s learn what to do if you ever get separated from your group.',
    choice:{
      q:'You turn around and can\'t see your family anywhere in the crowd. What do you do?',
      options:[
        {t:'Run around looking for them everywhere', ok:false, why:'If you both keep moving, it\'s much harder to find each other.'},
        {t:'Stay where I am, or find a police officer or a worker in a store and tell them I\'m lost', ok:true, why:'Yes! Stay put so your family can find you, and ask a uniformed police officer or store worker for help.'},
        {t:'Leave with a friendly stranger who offers to help', ok:false, why:'Never go anywhere with a stranger. Ask an officer or a store employee instead.'}
      ]
    },
    senses:{
      see:'A sea of people on the sidewalk, all moving fast.',
      smell:'Coffee, perfume and food from the shops.',
      hear:'Voices everywhere. It\'s hard to hear someone calling your name.',
      touch:'People bumping past you.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Make a plan','Before going into crowds, families can pick a meeting spot, like a big landmark, just in case.'],
      ['Know your info','Memorize a parent\'s phone number, or keep it written in your pocket.'],
      ['Safe helpers','Police officers, security guards and store workers with name tags are good people to ask.'],
      ['Stay put','The rule many families use: if you\'re lost, stop moving and let them come to you.'],
      ['Big city tip','Take a photo of your group in the morning so you have a picture of what everyone is wearing.'],
      ['Stay calm','Taking deep breaths helps you think clearly.']
    ],
    wow:'Wow...Who Knew? Manhattan alone has more people per square mile than almost any other place in the United States.'
  },
  { id:'grand', type:'find', dir:'right', cat:'Architecture · History', emoji:'🚉', name:'Grand Central Terminal',
    wiki:'Grand_Central_Terminal', q:'grand central terminal main concourse ceiling', sound:'snap',
    call:'Look right, through those big doors. Wow, the ceiling is full of stars!',
    senses:{
      see:'A giant hall with a blue-green ceiling painted with gold stars and zodiac signs, and a famous golden clock in the middle.',
      smell:'Coffee and fresh bread from the food shops below.',
      hear:'Footsteps and voices echoing in the huge space, and train announcements.',
      touch:'Smooth, cool marble floors and railings.',
      taste:'The lower level has a food hall, and its oyster bar has been open since 1913.'
    },
    learn:[
      ['Opened 1913','Grand Central Terminal opened in **1913**.'],
      ['Most platforms','It has **44 platforms**, more than any other train station in the world.'],
      ['Backward sky','The star ceiling is painted backward, like looking at the sky from the outside. Some say it shows the view from heaven.'],
      ['Whispering gallery','Near the oyster bar, if you whisper into one corner of an arch, a friend in the opposite corner can hear you clearly.'],
      ['The clock','The four-sided clock above the information booth is a famous meeting spot.'],
      ['Saved!','In the 1960s and \'70s, people fought to stop it from being torn down, and won.']
    ],
    wow:'Wow...Who Knew? There\'s a dark patch left on the starry ceiling on purpose, to show how dirty it got from years of smoke before it was cleaned.'
  },
  { id:'flatiron', type:'find', dir:'left', cat:'Architecture', emoji:'📐', name:'Flatiron Building',
    wiki:'Flatiron_Building', q:'flatiron building new york', sound:'wind',
    call:'Look left. That building is shaped like a slice of pie!',
    senses:{
      see:'A tall, skinny triangle-shaped building that comes to a narrow point at the front.',
      smell:'City air and coffee from nearby cafes.',
      hear:'Wind whistling around its sharp corner.',
      touch:'Detailed carved stone and terra cotta on the outside.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Built in 1902','It was one of the first skyscrapers in New York, finished in **1902**.'],
      ['The name','Its triangle shape looks like an old-fashioned clothes iron, so people called it the Flatiron.'],
      ['Why a triangle?','It sits where Broadway cuts diagonally across Fifth Avenue, leaving a triangle-shaped piece of land.'],
      ['Skinny tip','At its narrowest point, the building is only about **6½ feet** wide.'],
      ['Steel skeleton','A steel frame inside holds it up, a new building method at the time.'],
      ['Wind legend','The corner created strong winds, and crowds supposedly gathered to watch them blow around.']
    ],
    wow:'Wow...Who Knew? When it was built, some people bet it would blow over in the wind. It\'s still standing over 120 years later.'
  },
  { id:'park', type:'find', dir:'ahead', cat:'Nature in the City', emoji:'🌳', name:'Central Park',
    wiki:'Central_Park', q:'central park new york skyline', sound:'leaves',
    call:'Look ahead! Trees, grass and a lake… right in the middle of the city!',
    senses:{
      see:'Green meadows, winding paths, rocky hills and a lake, with skyscrapers peeking over the trees.',
      smell:'Fresh-cut grass, flowers and the horse-drawn carriages nearby.',
      hear:'Birds singing, kids playing, street musicians and the clip-clop of horses.',
      touch:'Huge smooth rocks, scraped by glaciers long ago, that kids love to climb.',
      taste:'Ice cream and lemonade from the park vendors!'
    },
    learn:[
      ['Huge park','Central Park covers **843 acres**, bigger than the whole country of Monaco.'],
      ['Designed by people','It looks natural, but almost everything was planned and planted by designers **Frederick Law Olmsted** and **Calvert Vaux**, starting in 1858.'],
      ['Visitors','Tens of millions of people visit every year.'],
      ['Glacier rocks','Big rocks in the park were scratched and smoothed by **glaciers** during the Ice Age.'],
      ['Wildlife','More than 200 kinds of birds have been spotted here, stopping to rest on their migrations.'],
      ['Landmarks','It has a zoo, a castle, ice rinks, a carousel and dozens of bridges.']
    ],
    wow:'Wow...Who Knew? Central Park has its own castle, called Belvedere Castle, built as a lookout.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('nyc', {
 "times": "Why are there so many bright signs? City rules actually require big, lit-up signs here to keep Times Square glowing.",
 "empire": "Why does it have a tall spire? It was first built as a docking mast for **airships** (giant blimps)! The idea didn't work because the winds were too strong.",
 "taxi": "Why are there so many taxis? Many New Yorkers don't own cars, because parking is hard to find and very expensive.",
 "cart": "Why do pretzels have such big salt? Coarse pretzel salt doesn't melt into the dough when it bakes, so it stays crunchy on top.",
 "steam": "Why heat buildings with steam from pipes? Making steam in big central plants can be more efficient than every building running its own boiler.",
 "cross": "Why wait for the signal even with no cars coming? Bikes, scooters and turning cars can appear suddenly, and drivers expect walkers to follow the signals.",
 "subway": "Why does warm wind blow before a train arrives? The train pushes the air in the tunnel ahead of it, like a **piston** in a pump.",
 "lost": "Why stay in one place? If you both keep moving, you might keep missing each other. If you stay put, your family can retrace their steps to find you.",
 "grand": "Why is the star ceiling backward? Many believe the design was accidentally flipped when it was copied from a drawing. Others say it shows the sky as seen from above.",
 "flatiron": "Why is it shaped like a triangle? It fills a triangle-shaped piece of land where Broadway crosses Fifth Avenue at an angle.",
 "park": "Why build a giant park in the city? In the 1850s, planners wanted crowded city dwellers to have fresh air, nature and room to relax."
});
