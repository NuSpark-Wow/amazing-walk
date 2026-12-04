/* An Amazing Walk — TOKYO, JAPAN (Shibuya and beyond) */
registerWalk({
  id:'tokyo',
  askExample:'Why is Tokyo so clean if there are hardly any trash cans?',
  scene:{kind:'city', style:'tokyo', landmark:'tokyotower', palette:['#cfd3d8','#b9c0c8','#e3e6ea','#9aa3ad','#d7d0c4'], farColor:'#aab4c0', sidewalk:'#c7c7c7', trees:true, treeColor:'#f2b8c6'},
  briefing:`<b>Konnichiwa!</b> (kohn-nee-chee-WAH, "hello") Welcome to <b>Tokyo</b>, Japan! The greater Tokyo area is home to around 37 million people, the biggest city area in the world. Yet it's famous for being clean, calm and polite. We're starting in busy Shibuya. Eyes open!`,
  weather:['Clear and sunny, 70°F','Cloudy and mild, 64°F','Light spring rain, 59°F'],
  events:[
  { id:'shibuya', type:'find', short:true, dir:'ahead', cat:'City Life', emoji:'🚸', name:'Shibuya Scramble Crossing',
    wiki:'Shibuya_Crossing', q:'shibuya scramble crossing crowd', sound:'snap',
    call:'Look ahead! The light just turned green and people are crossing in EVERY direction at once!',
    senses:{
      see:'A giant intersection where all the cars stop and hundreds, even thousands, of people cross every which way, even diagonally.',
      smell:'City air and food from the nearby shops.',
      hear:'Giant video screens, music, and a chime that tells you it\'s time to cross.',
      touch:'A swirl of people, yet somehow almost nobody bumps into anyone.',
      taste:'Not for tasting!'
    },
    learn:[
      ['What is a scramble?','A **scramble crossing** stops all traffic so people can cross in every direction, including diagonally.'],
      ['How many?','At busy times, up to about **3,000 people** cross at once!'],
      ['Polite crowds','People flow smoothly because everyone waits for the signal and walks carefully.'],
      ['Movie star','The crossing appears in tons of movies, shows and video games.'],
      ['Shibuya Station','It sits outside one of the busiest train stations in the world.'],
      ['Say it','"Sumimasen": "soo-mee-mah-SEN." It means "Excuse me," and you\'ll use it a lot in a crowd!']
    ],
    wow:'Wow...Who Knew? People wait patiently for the walk signal in Tokyo even when there are no cars coming at all.'
  },
  { id:'hachiko', type:'find', short:true, dir:'left', cat:'History · Animals', emoji:'🐕', name:'Hachikō Statue',
    wiki:'Hachikō', q:'hachiko statue shibuya', sound:'snap',
    call:'Look left, near the station. A bronze statue of a dog, and people are lining up to take pictures with it!',
    senses:{
      see:'A bronze statue of a fluffy Akita dog sitting patiently, looking toward the station.',
      smell:'Flowers that people sometimes leave at the statue.',
      hear:'Crowds meeting friends: "Meet me at Hachikō!"',
      touch:'Smooth bronze, rubbed shiny in spots by visitors.',
      taste:'Not for tasting!'
    },
    learn:[
      ['A loyal dog','Hachikō met his owner, Professor Ueno, at Shibuya Station every day after work.'],
      ['Waiting','After the professor died suddenly in 1925, Hachikō kept coming back to wait for him every day for nearly **10 years**.'],
      ['Famous friend','Newspapers told his story, and he became a symbol of loyalty across Japan.'],
      ['The statue','A statue was put up in **1934**. The one here today replaced it after World War II.'],
      ['Meeting spot','Today it\'s Tokyo\'s most famous meeting place.'],
      ['Akita dogs','Akitas are a Japanese dog breed known for being loyal and brave.']
    ],
    wow:'Wow...Who Knew? A 2009 American movie told Hachikō\'s story, starring Richard Gere.'
  },
  { id:'fa1', type:'false', short:true, dir:'up', call:'Look up! Something big and black just landed above us!', reveal:'Just a crow! Tokyo\'s crows are big and clever, and they\'re everywhere.' },
  { id:'vending', type:'find', short:true, dir:'right', cat:'City Life · Technology', emoji:'🥤', name:'Vending Machines',
    wiki:'Vending_machines_in_Japan', q:'japan vending machine street', sound:'snap',
    call:'Look right! Another vending machine… and another… they\'re everywhere!',
    senses:{
      see:'Bright, glowing machines on almost every street corner, packed with dozens of colorful drinks.',
      smell:'Nothing, but some machines sell hot corn soup!',
      hear:'Beep, clunk! Some machines even talk and say "Arigatō!"',
      touch:'Some cans come out cold, and some come out HOT, from the same machine.',
      taste:'Try green tea, a fizzy soda called **Ramune** or a warm canned coffee.'
    },
    learn:[
      ['So many!','Japan has millions of vending machines, roughly one for every 30 or so people.'],
      ['Hot and cold','Drinks with **red** labels come out hot. **Blue** labels mean cold.'],
      ['Why so many?','Low crime means machines can sit outside safely, and busy people love quick drinks.'],
      ['Weird stuff','Some machines sell soup, ice cream, umbrellas, eggs and even fresh fruit.'],
      ['Disaster helpers','Some machines give out free drinks during earthquakes and emergencies.'],
      ['Say it','"Arigatō gozaimasu": "ah-ree-GAH-toh go-ZAI-mahss." It means "Thank you very much."']
    ],
    wow:'Wow...Who Knew? Some vending machines in Tokyo train stations use a camera to guess your age and suggest a drink just for you.'
  },
  { id:'ramen', type:'find', short:true, dir:'left', cat:'Food · Culture', emoji:'🍜', name:'Ramen Shop',
    wiki:'Ramen', q:'tokyo ramen shop counter', sound:'snap',
    call:'Look left, into that tiny shop. Everyone is slurping noodles… LOUDLY!',
    senses:{
      see:'A narrow counter with stools, steaming bowls of noodles, and a ticket machine by the door.',
      smell:'Rich, salty broth, garlic and roasted pork.',
      hear:'SLURRRP! Everyone slurps their noodles, and that\'s polite here!',
      touch:'A hot, heavy bowl and chopsticks.',
      taste:'Savory, salty broth with chewy noodles, a soft-boiled egg and green onions.'
    },
    learn:[
      ['Slurping is polite','Slurping cools the hot noodles and shows the chef you\'re enjoying them.'],
      ['Ticket machines','At many shops, you choose your meal on a machine by the door, pay, and hand the ticket to the cook.'],
      ['From China','Ramen noodles came to Japan from China and became a Japanese favorite.'],
      ['Many styles','Popular broths include **shoyu** (soy sauce), **miso**, **shio** (salt) and **tonkotsu** (pork bone).'],
      ['Instant ramen','Instant noodles were invented in Japan in **1958** by Momofuku Ando.'],
      ['Say it','"Itadakimasu": "ee-tah-dah-kee-MAHSS." People say it before eating, like "Let\'s eat, thank you for this food."']
    ],
    wow:'Wow...Who Knew? There\'s a whole museum about instant noodles in Japan, where you can design your own cup of noodles.'
  },
  { id:'quake', type:'surprise', short:true, dir:'down', cat:'Earth Science · Safety', emoji:'🌏', name:'Earthquake!',
    wiki:'Earthquakes_in_Japan', q:'japan earthquake drill school', prefer:'serper', sound:'thunder',
    call:'Look down! The ground is… shaking?! Phones all around you just buzzed with an alert!',
    easyCall:'Look down at the sidewalk. Let\'s learn why Japan has so many earthquakes and how people stay safe.',
    choice:{
      q:'Phones blare an earthquake alert and the ground starts shaking. You\'re near a building. What do you do?',
      options:[
        {t:'Run into the street right away', ok:false, why:'Running during shaking is dangerous. Glass, signs and tiles can fall from buildings.'},
        {t:'Drop down, cover your head and neck, and hold on. Stay away from windows and falling objects', ok:true, why:'Yes! "Drop, Cover, Hold On." Japanese kids practice this in school drills.'},
        {t:'Stand in a doorway', ok:false, why:'Experts now say doorways aren\'t the safest spot. Drop, Cover and Hold On is better.'}
      ]
    },
    senses:{
      see:'Hanging signs swaying and people calmly crouching down.',
      smell:'Nothing changes. Earthquakes come without warning signs you can smell.',
      hear:'Phones blaring a special alarm a few seconds before strong shaking arrives.',
      touch:'The ground rolling or jolting under your feet.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Why so many?','Japan sits where several of Earth\'s giant moving **plates** meet and grind against each other.'],
      ['How many?','Japan feels around **1,500** earthquakes a year, though most are small.'],
      ['Early warning','Sensors detect the first shake and send alerts to phones, sometimes seconds before strong shaking arrives.'],
      ['Earthquake-proof buildings','Tokyo skyscrapers are built to sway and some sit on giant shock absorbers.'],
      ['Drill day','Every **September 1**, Japan holds Disaster Prevention Day drills, remembering the 1923 Great Kanto Earthquake.'],
      ['Ready kits','Many families keep an emergency backpack with water, food and a flashlight.']
    ],
    wow:'Wow...Who Knew? Tokyo Skytree\'s design was inspired by old Japanese pagodas, which have survived earthquakes for centuries.'
  },
  { id:'tower', type:'find', dir:'up', cat:'Landmark · Engineering', emoji:'🗼', name:'Tokyo Tower',
    wiki:'Tokyo_Tower', q:'tokyo tower orange white', sound:'wind',
    call:'Look up, over the buildings. Is that the Eiffel Tower… in orange?!',
    senses:{
      see:'A tall lattice tower painted bright orange and white, glowing at night.',
      smell:'Up top, fresh air high above the city.',
      hear:'Wind whistling through the steel frame.',
      touch:'Up top, a glass floor lets you look straight down!',
      taste:'Not for tasting!'
    },
    learn:[
      ['Opened 1958','Tokyo Tower opened in **1958** to broadcast TV signals.'],
      ['Eiffel look-alike','It was inspired by the Eiffel Tower and is a bit taller, about **1,092 feet**.'],
      ['Why orange?','Its orange and white colors are required by aviation rules so airplanes can see it.'],
      ['Even taller neighbor','**Tokyo Skytree**, opened in 2012, is about **2,080 feet** tall, the tallest tower in the world.'],
      ['Lit up','At night it glows in different colors for holidays and special events.'],
      ['Say it','"Sugoi!": "SOO-goy!" It means "Amazing!"']
    ],
    wow:'Wow...Who Knew? Some of the steel used to build Tokyo Tower came from old U.S. Army tanks from the Korean War.'
  },
  { id:'sakura', type:'find', dir:'up', cat:'Nature · Culture', emoji:'🌸', name:'Cherry Blossoms',
    wiki:'Cherry_blossom', q:'tokyo cherry blossom hanami', sound:'leaves',
    call:'Look up! Pink petals are drifting down like snow!',
    senses:{
      see:'Trees covered in clouds of pale pink flowers, with petals floating down onto the sidewalk.',
      smell:'A very light, sweet scent.',
      hear:'Happy picnics underneath the trees, with laughing and music.',
      touch:'Petals so soft and light they float on the breeze.',
      taste:'Look for cherry-blossom flavored snacks, drinks and pink treats in spring!'
    },
    learn:[
      ['Sakura','Cherry blossoms are called **sakura** in Japanese, and they\'re a symbol of spring.'],
      ['Short and sweet','The blossoms last only about **one to two weeks**, a reminder to enjoy beautiful moments.'],
      ['Hanami','People hold picnic parties under the trees, called **hanami** ("flower viewing").'],
      ['Blossom forecast','News stations track the "cherry blossom front" as blooms move north across Japan.'],
      ['Gift to America','In **1912**, Tokyo gave Washington, D.C., about **3,000** cherry trees, which still bloom there every spring.'],
      ['Say it','"Kirei": "KEE-ray." It means "beautiful."']
    ],
    wow:'Wow...Who Knew? Some people in Japan reserve the best picnic spots under cherry trees early in the morning, waiting all day for friends to arrive.'
  },
  { id:'manhole', type:'find', dir:'down', cat:'Art · City Design', emoji:'🎨', name:'Art Manhole Cover',
    wiki:'Manhole_cover', q:'japan decorative manhole cover', prefer:'serper', sound:'snap',
    call:'Look down! Even the manhole cover is a work of art!',
    senses:{
      see:'A manhole cover decorated with a colorful picture of flowers, landmarks or cartoon characters.',
      smell:'Just city sidewalk.',
      hear:'Footsteps of people hurrying by.',
      touch:'Textured metal designs you can trace with your shoe.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Art underfoot','Cities and towns across Japan decorate manhole covers with local symbols and scenes.'],
      ['Why?','In the 1980s, officials started decorating covers to make people interested in the sewer system.'],
      ['Thousands of designs','There are thousands of different designs around Japan.'],
      ['Collectors','Fans travel to collect free trading cards that feature each town\'s manhole cover.'],
      ['Tokyo symbols','Tokyo covers often show cherry blossoms, ginkgo leaves or Tokyo landmarks.'],
      ['Grip design','The raised patterns also help stop people from slipping when it rains.']
    ],
    wow:'Wow...Who Knew? Japan even has a "manhole summit," where fans and cities celebrate their favorite manhole cover designs.'
  },
  { id:'trash', type:'surprise', dir:'right', cat:'Culture · Manners', emoji:'🗑️', name:'Where Are the Trash Cans?',
    wiki:'Waste_management_in_Japan', q:'japan clean street no trash', prefer:'serper', sound:'snap',
    call:'Look right. And left. And ahead. You finished your snack, but there\'s not a single trash can anywhere!',
    easyCall:'Look right at how clean the street is. Let\'s learn how Tokyo stays so clean with so few trash cans.',
    choice:{
      q:'You have an empty snack wrapper and can\'t find a trash can anywhere. What do you do?',
      options:[
        {t:'Drop it on the sidewalk. Someone will clean it up', ok:false, why:'Littering is a big no-no in Japan, and anywhere else!'},
        {t:'Keep it in my bag and throw it away at the hotel or a convenience store bin', ok:true, why:'Yes! In Japan, people carry their trash home. Many carry a small bag just for trash.'},
        {t:'Leave it on a bench', ok:false, why:'That\'s still littering. Carry it with you until you find the right bin.'}
      ]
    },
    senses:{
      see:'Spotless streets, with almost no litter and very few public trash cans.',
      smell:'Clean city air.',
      hear:'Street sweepers early in the morning, but mostly people just keep things clean themselves.',
      touch:'A crinkly wrapper in your pocket, waiting for the right bin.',
      taste:'Not for tasting!'
    },
    learn:[
      ['Few trash cans','Many public trash cans were removed in the 1990s for safety, and people got used to carrying trash home.'],
      ['Sorting rules','At home, trash gets sorted into burnable, plastics, cans, bottles and more, each picked up on certain days.'],
      ['Kids clean too','Japanese students help clean their own classrooms and schools every day.'],
      ['Respect','Keeping public places clean is seen as respecting everyone who shares them.'],
      ['Sports fans','Japanese soccer fans have become famous for cleaning up the stadium after big games.'],
      ['Say it','"Gomi": "GOH-mee." It means "trash."']
    ],
    wow:'Wow...Who Knew? In some Japanese towns, trash is sorted into more than 30 different categories.'
  },
  { id:'torii', type:'find', dir:'ahead', cat:'Culture · Religion', emoji:'⛩️', name:'Torii Gate',
    wiki:'Torii', q:'meiji shrine torii gate', sound:'wind',
    call:'Look ahead! A giant wooden gate standing all by itself at the edge of a forest!',
    senses:{
      see:'A huge gate made of two posts and two crossbeams, marking the path into a peaceful forest shrine.',
      smell:'Fresh trees and gravel paths.',
      hear:'The city noise fades away. You hear crunching gravel and birds.',
      touch:'Smooth, ancient wood.',
      taste:'Not for tasting!'
    },
    learn:[
      ['What is it?','A **torii** marks the entrance to a **Shinto shrine**, a sacred place in Japan\'s traditional religion.'],
      ['Ordinary to sacred','Walking through the gate means leaving the everyday world and entering a special, sacred space.'],
      ['Manners','Many people bow once before walking through.'],
      ['Walk on the side','The center of the path is traditionally for the **kami** (spirits), so visitors walk along the sides.'],
      ['Washing up','At the shrine, visitors rinse their hands and mouth at a water basin to purify themselves.'],
      ['Meiji Shrine','Near Shibuya, **Meiji Shrine** sits in a forest of about 100,000 trees, all planted by people.']
    ],
    wow:'Wow...Who Knew? The trees of Meiji Shrine\'s forest were donated from all over Japan in the 1910s and planted by volunteers.'
  },
  { id:'konbini', type:'find', dir:'right', cat:'Food · City Life', emoji:'🏪', name:'Konbini (Convenience Store)',
    wiki:'Convenience_stores_in_Japan', q:'japanese convenience store onigiri', sound:'snap',
    call:'Look right! A convenience store… with amazing food inside!',
    senses:{
      see:'A bright, spotless store with shelves of rice balls, sandwiches, hot foods and drinks.',
      smell:'Fried chicken and steamed buns warming by the register.',
      hear:'A cheerful jingle as the door opens, and staff calling "Irasshaimase!" ("Welcome!").',
      touch:'A triangle rice ball wrapped in plastic with numbered tabs.',
      taste:'Try an **onigiri** (rice ball) with salmon or tuna inside, wrapped in crispy seaweed.'
    },
    learn:[
      ['Konbini','Convenience stores are called **konbini** in Japan, and there are more than 50,000 of them!'],
      ['Real meals','People buy fresh, tasty meals here, not just snacks.'],
      ['The rice ball trick','Pull tab 1, then 2 and 3, and the plastic separates the seaweed so it stays crispy.'],
      ['Everything store','You can pay bills, ship packages, print documents and buy concert tickets at a konbini.'],
      ['Open all night','Most are open 24 hours a day, 7 days a week.'],
      ['Say it','"Irasshaimase": "ee-rah-shy-mah-SEH." It means "Welcome!" (You don\'t need to answer.)']
    ],
    wow:'Wow...Who Knew? Some Japanese convenience stores bring out new seasonal snacks every single week.'
  }
  ]
});
/* ❓ Why? tab */
addWhy('tokyo', {
 "shibuya": "Why let people cross diagonally? Stopping all cars at once lets huge crowds cross faster in every direction, instead of waiting at two lights.",
 "hachiko": "Why did Hachikō keep waiting? Dogs form strong bonds and routines, and he kept returning to the spot where he last saw his owner.",
 "vending": "Why are there so many vending machines? Low crime keeps them safe outdoors, space is tight, and people love quick convenience.",
 "ramen": "Why slurp your noodles? Slurping cools hot noodles and pulls in more flavor, and in Japan it shows you're enjoying the meal.",
 "quake": "Why does Japan have so many earthquakes? It sits on the **Ring of Fire**, where several of Earth's giant plates meet and push against each other.",
 "tower": "Why is it painted orange and white? Aviation safety rules require very tall structures to be easy for pilots to see.",
 "sakura": "Why do the blossoms last such a short time? The trees bloom all at once in a burst to attract pollinators, and the delicate petals fall quickly in wind and rain.",
 "manhole": "Why decorate manhole covers? To get people interested in the sewer system and to show off each town's local pride.",
 "trash": "Why is Tokyo so clean with so few trash cans? People carry their trash home and feel responsible for keeping shared spaces clean.",
 "torii": "Why are many torii painted orange-red? The bright color is traditionally believed to keep away evil, and the paint protects the wood.",
 "konbini": "Why are convenience stores everywhere? Busy city workers want fresh, quick food and services at any hour of the day or night."
});
