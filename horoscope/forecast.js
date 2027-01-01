/* ---------- the long forecast. Topics: "stars out of 5|text", two versions each ---------- */
const FULL={
aries:{year:`Saturn sits in your sign all year, which is like having a hall monitor live in your car. Mars, your planet, goes backward from January 10 to April 1, so the year starts slow and you take it personally. From April on you are faster than your own good judgment.`,
love:[`4|Someone likes you because you text back in nine seconds. Try not to propose in ten.`,`2|You will win every argument and sleep on a very supportive couch. Ask one question before you answer it.`],
work:[`5|You volunteer first, finish first, and read the instructions third. Somehow it gets you promoted.`,`3|Your boss calls you "a lot of energy." It goes in your review twice, in two different tones.`],
money:[`2|You will buy a kayak in one click. You live four hours from water.`,`4|You ask for a raise at full volume and get it, mostly so the meeting can end.`],
body:[`4|You stretch for the first time since 2019 and tell everyone about your hips.`,`3|You join a gym to beat one specific man. He does not know you exist. Great cardio.`],
best:['sagittarius',`You both say "let's just go" and nobody asks where.`],worst:['cancer',`You say "I'm fine" and mean it. They say "I'm fine" and it's a 90-minute event.`]},
taurus:{year:`Uranus finally leaves you alone after seven years of surprise furniture moving. 2027 wants you to rest, and you have been training for this. The only thing in your way is an alarm clock and a cousin who says "road trip."`,
love:[`5|Your person brings snacks without being asked. Lock the door. Keep them.`,`3|A date suggests a sunrise hike. This is how you learn you are allowed to leave.`],
work:[`3|You do four hours of work in four hours and eight hours of sitting. Nobody can prove a thing.`,`4|Everyone panics in March. You eat a sandwich. By April you are in charge.`],
money:[`4|You save a lot by not going anywhere. You spend it on a blanket with a name.`,`3|Your food delivery app sends you a birthday card. It knows too much.`],
body:[`5|You sleep nine hours and become unbearable about it at brunch.`,`2|Your step counter asks if you are okay. Walk to the good bakery. That counts.`],
best:['virgo',`They make the plan. You make the couch. Nobody has to talk.`],worst:['aquarius',`They want to sell everything and live in a van. You just bought the good pillows.`]},
gemini:{year:`Uranus spends the whole year in your sign, so expect new hair, new opinions and a new email address. You will have nine big ideas by February and tell eleven people. Two of the ideas are good. Nobody knows which two.`,
love:[`4|You fall for someone who can finish your sentences. Finally, some help.`,`2|You are texting three people the same joke. In June all three are at the same party.`],
work:[`4|You know everything that happens at work before it happens. Somebody starts calling that leadership.`,`3|You have 90 tabs open and one of them is your job. Find it by Friday.`],
money:[`3|You cancel six subscriptions and start seven. The seventh one tracks subscriptions.`,`4|A side hustle you started as a joke pays for a real vacation.`],
body:[`3|You start meditating and narrate it out loud the entire time.`,`2|You sleep like a phone at 4%. Put the other phone down too.`],
best:['libra',`They can't decide and you have already decided twice. It's a system.`],worst:['scorpio',`You share everything. They share nothing. They now have everything.`]},
cancer:{year:`The July 18 eclipse is right across the sky from you, so clear your calendar and buy the soft tissues. Before that, the year is mostly you hosting people and being hurt by how they load your dishwasher. By fall you have boundaries. You cry while setting them, but they hold.`,
love:[`5|Someone remembers a tiny thing you said in March. You are done for. Pick a venue.`,`3|You will reread one "ok" for two days. It meant ok.`],
work:[`3|You are the office parent now. They come to you with printer problems and divorces.`,`4|You finally say no to a meeting. Three coworkers clap. One cries. It's you.`],
money:[`4|You find $60 in a winter coat and treat it like a pension.`,`2|You keep buying gifts for people you are mad at. Your bank would like a word.`],
body:[`3|Soup fixes more than it should this year. Do not ask how. Keep making soup.`,`4|You take one real day off. Nobody dies. Write that down somewhere.`],
best:['pisces',`You both tear up at the same commercial. No one has to explain.`],worst:['aries',`They forgot the fight by lunch. You have the transcript.`]},
leo:{year:`Jupiter, the lucky one, stays in your sign until July 26, so the first half of the year is basically your press tour. Then there's a total solar eclipse in Leo on August 2. The sun itself leaves the room so people can look at you.`,
love:[`5|Someone takes good photos of you without being told the angle. This is the one.`,`3|You want a grand gesture. You get a charged phone and a full gas tank. Learn to clap for that.`],
work:[`5|You get the credit you deserve, plus about 15% of somebody else's. Share it back.`,`3|You will present one slide for forty minutes. People will remember the jacket.`],
money:[`3|You pick up a check to be seen picking up a check. Worth it. Once.`,`2|The outfit was an investment. So were the other eleven.`],
body:[`4|You start running because of the outfit and continue because of the applause.`,`3|You rest like a celebrity: sunglasses, silence, and one person fanning.`],
best:['aries',`They start the chaos. You take the bow. Perfect division of labor.`],worst:['capricorn',`You said "look at me." They said "after this spreadsheet."`]},
virgo:{year:`Mars walks backward through your sign at the start of the year, moving things you had already put away. Hold on until July 26, when Jupiter arrives for a full year and the universe starts using your label maker. You were right about everything. Try to act surprised.`,
love:[`4|Someone loads the dishwasher correctly on the first try. You need to sit down.`,`2|You sent them notes on their apology. They were good notes. Do not send the second draft.`],
work:[`5|You fix a process nobody knew was broken. Now it's your job forever.`,`4|You catch a typo that saves the company. You will bring it up until 2031.`],
money:[`5|Your budget has a budget. Somewhere a banker is smiling and doesn't know why.`,`3|You spend $140 on containers to organize the containers.`],
body:[`3|You have tracked your sleep so closely that it's keeping you up.`,`4|You drink enough water to comment on everyone else's. Please just drink it.`],
best:['taurus',`They stay where you put them.`],worst:['sagittarius',`They packed for the trip at the airport. From the gift shop.`]},
libra:{year:`Saturn is across the sky from you all year with its arms crossed, waiting for an answer. 2027 is about choosing: the job, the person, the appetizer. You'll make one huge decision in October and then ask nine people if it was the right one.`,
love:[`4|Two people like you. You will make a list. The list will be tied.`,`3|You say "whatever you want" and then look sad about tacos. Just say pasta.`],
work:[`3|You make peace between two departments and both of them now think you're on their side.`,`4|Your taste gets noticed. You are put in charge of the new couch. It takes four months.`],
money:[`2|You could not choose between two coats. You have two coats.`,`4|You return eleven things in one afternoon and feel like a hedge fund.`],
body:[`4|You find the one workout class with good lighting. Attendance is perfect.`,`3|You balance a salad with a cake. That is literally your sign.`],
best:['gemini',`They talk enough for four people, so you never have to pick a side.`],worst:['virgo',`You asked "which one looks better?" They brought a scoring sheet.`]},
scorpio:{year:`Mercury starts going backward in your sign on October 7, which means old names will light up your phone. You won't answer. You will, however, read it from the lock screen, twice. The rest of the year you simply know things, and people find it upsetting.`,
love:[`4|You let one person see the real you. They bring snacks. Revenge is postponed.`,`2|You solved a relationship mystery that turned out to be a dentist appointment.`],
work:[`5|You say one sentence per meeting and it ends the meeting. HR has questions. Nobody asks them.`,`3|A coworker takes your idea. You smile. They give it back.`],
money:[`4|You cancel a free trial on day six. Nobody has ever beaten the system like this.`,`3|You say you don't care about money. You also know everyone's rent.`],
body:[`3|You relax your jaw for the first time since middle school. New face. Who is that?`,`4|You try yoga for the silence and stay for the staring.`],
best:['pisces',`They tell you their dreams. You were already in them.`],worst:['leo',`They want the whole room to look. You were already looking.`]},
sagittarius:{year:`Uranus across the sky keeps offering you plans, and you keep saying yes before the end of the sentence. You'll see more airports than family this year. In September you come home, sit on your own bed and ask who lives here.`,
love:[`3|You fall in love in an airport lounge. Exchange numbers before the boarding group.`,`4|Someone finally says "I'll come with you" and has already packed. Check if they're real.`],
work:[`3|Your out-of-office message has more personality than your whole department.`,`4|You talk your way into a project you know nothing about. By week two you are the expert.`],
money:[`1|The flight was $49. The bag was $80. You call this saving.`,`3|You find a great deal on a tent. That is now your savings account.`],
body:[`4|You walk 22,000 steps because you got lost with confidence.`,`3|Your back would like to discuss the red-eye. Your back has a list.`],
best:['aries',`Two people, zero maps, one very good story.`],worst:['taurus',`You said "spontaneous." They heard "threat."`]},
capricorn:{year:`The July 18 lunar eclipse lands in your sign, and it's about the one thing you never schedule: a day off. You spend January finishing your goals for January 2028. By summer someone hides your laptop out of love.`,
love:[`3|You sent a calendar invite for date night. They accepted. Honestly, that's the dream.`,`4|Someone makes you laugh during work hours. You log it as a meeting.`],
work:[`5|You get the title, the office and the plant. The plant reports to you.`,`4|You are the first one in and the last one out. The security guard came to your birthday.`],
money:[`5|You have a savings account for your savings account. It's doing great. Say hi to it.`,`4|You will explain compound interest at a wedding. During the vows.`],
body:[`2|You call standing up "cardio." Your watch has contacted your family.`,`3|You take a nap by accident and wake up with a better personality. Repeat weekly.`],
best:['virgo',`Your first date has an agenda. You both finish early.`],worst:['libra',`You need an answer by five. They need to sit with it until spring.`]},
aquarius:{year:`The February 6 solar eclipse opens the year in your sign, and you'll say you felt it in your router. Pluto is still visiting, so you keep becoming a slightly stranger person, and it's working. In August one of your weird theories turns out to be correct. Be gracious. Or don't.`,
love:[`3|You told them love is a chemical event. Then they wore that sweater.`,`4|You meet someone in a comment section. They brought sources.`],
work:[`4|You automate half your job and spend the free time explaining how.`,`3|Your idea is ten years early. Say it again slower, and with a chart.`],
money:[`3|You don't trust banks, so your money is in a place. You have forgotten the place.`,`2|You back a smart toaster online. It ships in 2031.`],
body:[`3|You sleep with seven devices in the room and wonder who's buzzing. It's you.`,`4|You invent your own diet. It's lunch. You invented lunch.`],
best:['gemini',`You bring the theory. They bring it to 400 people by dinner.`],worst:['taurus',`You said "what if chairs are a scam." They were sitting.`]},
pisces:{year:`Saturn and Neptune both moved out of your sign, and the silence is wonderful. Mercury starts going backward in Pisces on February 9, so you'll lose your keys, your train of thought and one shoe. You find all three in the fridge by spring.`,
love:[`5|You meet someone who listens to the whole dream. Even the part with the escalator.`,`3|You have planned a wedding with a person from the bus. Say hello first.`],
work:[`3|You stare out the window for an hour and return with the best idea of the quarter.`,`4|A creative thing you did for free gets noticed. Charge for the second one.`],
money:[`2|You tipped 40% because the waiter looked like he had a story.`,`3|You forget about $200 in an old account. Future you will weep with joy.`],
body:[`4|You take a bath so long that it counts as a move.`,`3|You cry, you nap, you feel amazing. Doctors call it Tuesday.`],
best:['cancer',`They bring a blanket. You bring a playlist called "rain, but hopeful."`],worst:['gemini',`You were telling them about your dream. They had posted it.`]}};
/* the same twelve months for everybody, seven lines each */
const YEAR=`Your resolution lasts until the 9th. That's a personal record. Frame it.
You buy a planner and write "buy planner" in it, then cross it off.
Everyone at the gym is new, including you. Nobody knows how the rope works.
You write 2026 on things until the 26th. So does your bank.
Dry January ends on the 11th, with a speech.
You declare a fresh start and then sit very still for three weeks.
You clean one drawer and talk about it like a divorce.
Valentine's dinner costs $140 and comes with a violin you did not order.
The shortest month somehow contains four birthdays and a work retreat.
You watch the big game for the dip. The dip wins.
An ex texts "hey stranger." Stay a stranger.
You buy half-price chocolate on the 15th. Best decision of the quarter.
You get very into one hobby for eleven days.
A candle you bought for the mood sets off the smoke alarm. Great mood.
The clocks change and you lose an hour. You talk about it for forty.
Your bracket dies on day one to a school you thought was a law firm.
You wear shorts on the first warm day. It is not a warm day.
You start spring cleaning and find a you from 2014. Same jeans.
You say "I'm Irish" on the 17th with no supporting documents.
A coworker brings back a tan and 300 photos. You will see all of them.
You plant basil. Say goodbye now, while it can hear you.
You finish your taxes at 11:58 p.m. and expect a parade.
Someone pranks you on the 1st and you carry it until the 30th.
It rains on the one day you washed the car. You apologize to the farmers.
You get a refund and spend it, in your head, nine different ways.
Allergies arrive. You look like you've been crying at work, which helps.
You say "we should do a picnic." You are now in charge of a picnic.
You try an outdoor desk. A bee takes the meeting.
Three weddings, one outfit, zero regrets. Avoid being in the group photos.
You call your mom on the right day. She asks why you sound weird.
Memorial Day grill duty falls to you. You have watched one video.
A graduation speech makes you quit something. It was a podcast.
You buy a bike. The bike now lives in your hallway and judges you.
You say "summer body" and then order for the table.
You meet a dog so good that you cancel your plans to follow it.
Your neighbor gets a pool. You get a neighborly personality.
You miss three emails and one exit. Blame the planet.
You take a "quick" beach trip. There is sand in your car until 2029.
Someone hands you a baby at a barbecue and leaves for a while.
You discover your sunscreen has a date on it, and that date has passed.
Longest day of the year, and you spend it looking for parking.
A kid at the lake calls you "sir or ma'am." You lie down.
You are put in charge of fireworks. The word "allegedly" enters your life.
Your air conditioner quits on the hottest day. You move in with a grocery store.
You say "we're just having a few people over." Thirty-one arrive.
Your tan line is in the shape of a decision.
You go camping and learn that the ground is the ground.
A seagull takes your sandwich and keeps eye contact the whole time.
You try cold soup. You do not finish the cold soup.
You start every sentence with "before summer ends." Summer ends.
Your vacation rental has "character." The character is a wasp.
You buy school supplies. You do not have a child. Great pens, though.
You return from vacation and need a vacation from the airport.
It is too hot to argue, so you save up a few for fall.
You meet someone at a wedding and never learn which side they were on.
A road trip playlist ends a friendship, then saves it.
You become a fall person on the 1st. It is 91 degrees. You wear the boots.
Everyone is "circling back." You hide in a pumpkin.
Your fantasy team has a great name and no other qualities.
You sign up for a class. The class has homework. Nobody warned you.
You light a candle called Library and read eleven text messages.
You reorganize your whole life on a Sunday. By Tuesday it's back.
A stranger compliments your jacket. You will now be buried in it.
Your costume needs explaining. You explain it for five hours.
You eat the trick-or-treat candy on the 12th and buy more on the 13th. Again.
You pay $28 to pick your own apples. The store had been doing it for you.
An old message sends itself. You consider moving to Portugal.
A haunted house employee asks if you are okay.
You carve a pumpkin. It looks like your landlord.
You say "sweater weather" and nobody can stop you.
You host Thanksgiving. The turkey is frozen until Saturday.
An uncle begins a sentence with "I'm just saying." Go check on the pie.
You get an hour of sleep back and spend it on your phone.
You stand in line for a TV and come home with four towels.
You are seated at the kids' table. Best conversation of the year.
Somebody asks what's new. You panic and say "gravy."
You start holiday shopping early and buy six things for yourself.
Secret Santa gives you a mug. You are now a person with nineteen mugs.
Your package was "left in a secure location." So secure.
You dance at the office party. There is footage. It's honestly good.
You mail cards this year. Two come back. One has notes.
You make a list of everything you did in 2027. It starts with "survived February."
You eat cookies meant for Santa, a neighbor, and a school.
You wrap one gift beautifully and the other fourteen in the bag they came in.`.split('\n');
const BEST=`Everything lands. You find the good parking spot, twice, and somebody saw it.
Three good things happen in one week. You check for cameras.
Somebody finally says "you were right." Get it in writing.
Your hair does the thing for 22 days straight. Book every photo now.
An old favor comes back to you, with interest and a casserole.
You say yes to one strange invitation and it becomes your best story of 2027.
The line you pick moves faster. All of them. For a whole month.
You get good news in a boring envelope. Open your mail.
Plans get canceled exactly when you wanted them to. Universe: thank you.
People laugh at your joke, and then repeat it, and say your name.
You finish something you started in 2023. You need to lie down from pride.`.split('\n');
const SKY={1:'Mercury retrograde from Feb 9',5:'Mercury retrograde from Jun 10',7:'Total solar eclipse Aug 2',9:'Mercury retrograde Oct 7 to 28'};
const LUCK={
'Lucky number':['4, but only out loud','7. Everyone has 7. Act natural','11:11, a.m. only','23, in parking lots','0.5','38, and not a penny more','2, like a normal person','404','16, in any elevator','9 and a half','1,000, in theory'],
'Lucky color':['Hotel towel white','Gas station blue','The green from that one couch','Burnt toast','Highlighter yellow','Airport carpet','Lipstick you can’t return','Traffic cone orange','Expensive beige','Swimming pool at night','Mustard, on purpose','Receipt white','Cherry red, slightly chipped'],
'Lucky snack':['Somebody else’s fries','Cold pizza, standing up','The free bread','One olive','Cheese, unsupervised','Gas station peanuts','Cake from a stranger’s birthday','The broken chips at the bottom','A burrito you can’t finish but will','Cereal for dinner','Samples. All of them'],
'Lucky excuse':['“My phone was in the other room.”','“I thought that was next Tuesday.”','“It went to spam.”','“I’m on a train.”','“I have a thing.”','“My dog looked at me funny.”','“I’m about to go into a tunnel.”','“I was being polite.”','“Mercury.”','“I already ate.”','“The app logged me out.”','“I’m not from here.”','“My horoscope said no.”']};
