const Eris = require("eris");
const keep_alive = require('./keep_alive.js')

console.log("Starting Discord Online Forever bot...");
console.log("Keep-alive server running on port 5000");

// Check if token exists
if (!process.env.token) {
  console.error("❌ No Discord token found in environment variables!");
  process.exit(1);
}

console.log("✓ Discord token found");
console.log("Token format:", process.env.token.substring(0, 10) + "...");

// Replace TOKEN with your bot account's token
const bot = new Eris(process.env.token);

// Add connection timeout variable
let connectionTimeout;

bot.on("ready", () => {
  if (connectionTimeout) clearTimeout(connectionTimeout);
  console.log("✅ Successfully connected to Discord!");
  console.log(`Logged in as: ${bot.user.username}#${bot.user.discriminator}`);
  console.log("Your Discord account will now appear online 24/7");

  // Log recent DMs to see who has messaged the bot
  console.log("📬 Checking for recent DMs...");
  bot.privateChannels.forEach((channel, channelId) => {
    if (channel.recipient) {
      console.log(`💬 DM channel with: ${channel.recipient.username}#${channel.recipient.discriminator} (ID: ${channel.recipient.id})`);
    }
  });

  // Start automated messaging to lonelyvibes every minute
  setInterval(async () => {
    try {
      console.log(`🔍 Searching for user 'dhiqkjdm1873_30487' among ${bot.users.size} cached users...`);

      // Find user by username (try both exact match and lowercase)
      let user = bot.users.find(u => u.username === 'dhiqkjdm1873_30487');
      if (!user) {
        user = bot.users.find(u => u.username.toLowerCase() === 'dhiqkjdm1873_30487');
      }

      if (user) {
        console.log(`✅ Found user: ${user.username}#${user.discriminator} (ID: ${user.id})`);
        const dm = await bot.getDMChannel(user.id);
        
        // Random message type selection
        const messageType = Math.random() < 0.5 ? 'insult' : 'quote';
        
        const insults = [
          "you absolute pathetic waste of human flesh disgusting vile creature worthless pile of rotting garbage complete utter failure disgraceful embarrassment to humanity mindless brain dead zombie walking disaster catastrophic mess hopeless loser total disappointment useless incompetent fool dense thick skulled moron empty headed buffoon clueless dimwit senseless nincompoop brainless wonder mental defect cognitive disaster intellectual vacuum reasoning impaired logic deficient common sense absent wisdom missing intelligence lacking understanding void comprehension failure perception error awareness blind consciousness gap mental block thought barrier cognitive fence reasoning roadblock logic obstacle wisdom hurdle intelligence barrier knowledge wall understanding blockade comprehension obstacle perception hindrance awareness impediment consciousness barrier mental stumbling block cognitive speed bump intellectual pothole reasoning sinkhole logic crater wisdom abyss intelligence void knowledge vacuum understanding absence comprehension shortage perception deficit awareness gap consciousness void mental emptiness cognitive barren intellectual sterile reasoning infertile logic impotent wisdom neutered intelligence castrated understanding spayed comprehension fixed perception declawed awareness defanged consciousness harmless mental toothless cognitive gummy intellectual soft reasoning mushy logic squishy wisdom jelly intelligence slime understanding goo comprehension ooze perception muck awareness slush consciousness mud",
          "disgusting repulsive revolting nauseating sickening abhorrent detestable loathsome despicable contemptible vile wretched miserable pathetic pitiful sorry excuse for existence shameful disgraceful embarrassing humiliating mortifying degrading demeaning belittling insulting offensive repugnant odious abominable horrible terrible awful dreadful ghastly hideous grotesque monstrous appalling shocking disturbing unsettling troubling worrying concerning alarming frightening terrifying horrifying petrifying paralyzing immobilizing incapacitating debilitating weakening devastating crushing destroying annihilating obliterating eradicating eliminating removing erasing deleting canceling voiding nullifying negating invalidating disqualifying rejecting refusing denying declining dismissing ignoring overlooking disregarding neglecting abandoning forsaking deserting leaving quitting giving up surrendering yielding submitting capitulating conceding admitting confessing acknowledging accepting recognizing realizing understanding comprehending grasping perceiving noticing observing seeing witnessing experiencing feeling sensing detecting discovering finding locating identifying pinpointing targeting focusing concentrating centering directing aiming pointing guiding leading steering controlling managing handling operating running working functioning performing executing accomplishing achieving succeeding winning conquering dominating ruling governing commanding ordering directing instructing teaching educating informing explaining clarifying",
          "absolutely worthless completely useless entirely pointless totally meaningless utterly senseless wholly ridiculous thoroughly absurd completely nonsensical entirely irrational totally unreasonable utterly illogical wholly impractical thoroughly impossible completely unrealistic entirely unfeasible totally unworkable utterly unmanageable wholly uncontrollable thoroughly unpredictable completely unreliable entirely untrustworthy totally dishonest utterly deceptive wholly fraudulent thoroughly corrupt completely immoral entirely unethical totally wrong utterly incorrect wholly mistaken thoroughly confused completely lost entirely bewildered totally perplexed utterly baffled wholly mystified thoroughly puzzled completely stumped entirely clueless totally ignorant utterly uninformed wholly uneducated thoroughly untrained completely unprepared entirely unqualified totally incompetent utterly incapable wholly unable thoroughly powerless completely helpless entirely defenseless totally vulnerable utterly exposed wholly unprotected thoroughly endangered completely threatened entirely at risk totally unsafe utterly insecure wholly unstable thoroughly unsteady completely shaky entirely wobbly totally unreliable utterly undependable wholly untrustworthy thoroughly questionable completely doubtful entirely suspicious totally sketchy utterly shady wholly dark thoroughly murky completely cloudy entirely foggy totally hazy utterly blurry wholly unclear thoroughly confusing",
          "brain damaged intellectually bankrupt mentally impoverished cognitively challenged reasoning disabled logic impaired common sense deficient wisdom absent intelligence missing understanding lacking comprehension void perception empty awareness vacant consciousness hollow mental barren cognitive sterile intellectual infertile reasoning dead logic deceased wisdom expired intelligence terminated understanding ended comprehension finished perception completed awareness concluded consciousness closed mental shut cognitive locked intellectual sealed reasoning blocked logic obstructed wisdom hindered intelligence prevented understanding stopped comprehension halted perception paused awareness suspended consciousness frozen mental paralyzed cognitive immobilized intellectual incapacitated reasoning disabled logic broken wisdom damaged intelligence hurt understanding injured comprehension wounded perception scarred awareness traumatized consciousness shocked mental stunned cognitive dazed intellectual confused reasoning bewildered logic puzzled wisdom mystified intelligence baffled understanding perplexed comprehension stumped perception clueless awareness ignorant consciousness uninformed mental uneducated cognitive untrained intellectual unprepared reasoning unqualified logic incompetent wisdom incapable intelligence unable understanding powerless comprehension helpless perception defenseless awareness vulnerable consciousness exposed mental unprotected cognitive endangered intellectual threatened reasoning at risk logic unsafe wisdom insecure intelligence unstable understanding unsteady comprehension shaky perception wobbly",
          "toxic poisonous venomous radioactive contaminated infected diseased cancerous malignant corrupted rotten decayed decomposed putrid stinking foul rank fetid rancid spoiled moldy maggot infested worm eaten parasite riddled virus carrying bacteria spreading plague bearing pestilence hosting contagion spreading epidemic causing pandemic creating chaos sowing destruction wreaking havoc unleashing mayhem fostering disaster breeding catastrophe nurturing calamity cultivating ruin developing devastation encouraging annihilation promoting obliteration advancing eradication supporting elimination backing removal endorsing deletion approving cancellation validating nullification confirming negation establishing invalidation creating disqualification generating rejection producing refusal manufacturing denial fabricating dismissal constructing ignorance building oversight developing disregard establishing neglect creating abandonment producing desertion manufacturing betrayal fabricating treachery constructing disloyalty building faithlessness developing perfidy establishing deceit creating deception producing fraud manufacturing lies fabricating falsehood constructing dishonesty building corruption developing immorality establishing unethical behavior creating wrongdoing producing misconduct manufacturing malpractice fabricating incompetence constructing ineptitude building inadequacy developing insufficiency establishing deficiency creating shortage producing lack manufacturing absence fabricating void",
          "scummy slimy grimy filthy dirty muddy dusty greasy oily sticky gooey sloppy messy cluttered chaotic disorganized scattered confused jumbled mixed up twisted warped bent broken cracked damaged ruined destroyed demolished obliterated annihilated eradicated eliminated removed erased deleted canceled voided nullified negated invalidated disqualified rejected refused denied declined dismissed ignored overlooked disregarded neglected abandoned forsaken deserted left behind forgotten lost misplaced displaced relocated transferred moved shifted changed altered modified adjusted adapted converted transformed metamorphosed mutated evolved developed grown expanded increased enlarged magnified amplified intensified strengthened reinforced fortified secured protected defended guarded shielded covered concealed hidden obscured masked veiled shrouded cloaked disguised camouflaged buried underground submerged drowned suffocated strangled choked gagged silenced muted deafened blinded paralyzed immobilized incapacitated disabled crippled maimed injured wounded hurt damaged broken shattered crushed smashed destroyed ruined demolished obliterated annihilated eradicated eliminated removed erased deleted canceled voided nullified negated invalidated disqualified rejected refused denied declined dismissed ignored overlooked disregarded neglected abandoned forsaken deserted left behind forgotten lost misplaced displaced",
          "rancid putrid fetid stinking reeking malodorous foul smelling bad odor offensive scent disgusting aroma revolting fragrance nauseating perfume sickening essence appalling bouquet repulsive redolence abhorrent emanation detestable exhalation loathsome vapor despicable fume contemptible smoke vile mist wretched fog miserable haze pathetic cloud pitiful steam sorry condensation shameful dew disgraceful moisture embarrassing wetness humiliating dampness mortifying humidity degrading saturation demeaning soaking belittling drenching insulting flooding offensive inundation repugnant submersion odious immersion abominable drowning horrible suffocation terrible strangulation awful choking dreadful gagging ghastly silencing hideous muting grotesque deafening monstrous blinding appalling paralyzing shocking immobilizing disturbing incapacitating unsettling disabling troubling crippling worrying maiming concerning injuring alarming wounding frightening hurting terrifying damaging horrifying breaking petrifying shattering paralyzing crushing immobilizing smashing incapacitating destroying debilitating demolishing weakening obliterating devastating annihilating crushing eradicating destroying eliminating annihilating removing obliterating erasing eradicating deleting eliminating canceling removing voiding erasing nullifying deleting negating canceling invalidating voiding disqualifying nullifying rejecting negating refusing invalidating denying disqualifying declining rejecting dismissing refusing ignoring denying overlooking declining disregarding dismissing neglecting ignoring abandoning overlooking forsaking disregarding deserting neglecting",
          "maggot infested worm eaten parasite riddled vermin crawling insect covered bug bitten flea ridden tick infested lice contaminated cockroach housing rat inhabited mouse occupied spider webbed snake slithered scorpion stung wasp attacked bee swarmed ant invaded termite consumed beetle devoured moth eaten butterfly crushed dragonfly squashed grasshopper stomped cricket silenced cicada deafened locust swarmed mosquito bitten fly pestered gnat annoyed midge irritated horsefly tormented deerfly harassed blackfly persecuted sandfly bothered biting midge aggravated no see um frustrated chigger inflamed tick embedded leech attached lamprey sucking vampire bat drained blood sucking parasite feeding energy draining life force stealing soul crushing spirit breaking heart shattering mind destroying consciousness obliterating awareness eradicating perception eliminating understanding removing comprehension erasing knowledge deleting intelligence canceling wisdom voiding common sense nullifying logic negating reasoning invalidating thinking disqualifying cognition rejecting mental processing refusing brain function denying neural activity declining synaptic transmission dismissing electrical impulses ignoring chemical signals overlooking neurotransmitter release disregarding hormone production neglecting enzyme synthesis abandoning protein creation forsaking cellular metabolism deserting mitochondrial respiration leaving oxygen transport behind forgetting carbon dioxide removal losing waste elimination misplacing toxin filtration displacing nutrient absorption relocating energy production transferring growth regulation moving repair mechanisms shifting maintenance functions changing protective responses altering immune system modifying defense mechanisms adjusting survival instincts adapting fight or flight converting stress responses transforming fear reactions metamorphosing anxiety patterns mutating panic attacks evolving phobic behaviors developing traumatic memories growing psychological scars expanding emotional wounds increasing mental damage enlarging cognitive impairment magnifying intellectual disability amplifying reasoning deficiency intensifying logic problems strengthening comprehension issues reinforcing understanding failures",
          "sewage dwelling cesspit swimming garbage eating trash consuming refuse devouring waste ingesting filth swallowing dirt digesting grime absorbing slime soaking muck saturating sludge permeating ooze infiltrating slush penetrating mud seeping clay leaking tar dripping oil bleeding grease weeping fat crying lard sobbing butter mourning cheese grieving milk lamenting cream sorrowing yogurt regretting ice cream feeling ashamed frozen dessert embarrassed sorbet humiliated sherbet mortified gelato degraded custard demeaned pudding belittled jello insulted mousse offended whipped cream repulsed meringue disgusted marshmallow revolted cotton candy nauseated sugar sickened candy appalled chocolate horrified cake terrified cookie frightened brownie scared muffin afraid cupcake fearful donut anxious pastry worried bread concerned roll troubled biscuit distressed cracker upset pretzel disturbed bagel unsettled english muffin agitated toast bothered sandwich annoyed burger irritated pizza pestered pasta harassed noodles tormented spaghetti persecuted macaroni plagued cheese sauce afflicted meat gravy cursed vegetable broth damned chicken stock condemned beef bouillon doomed fish sauce cursed soy sauce damned hot sauce condemned ketchup doomed mustard cursed mayonnaise damned relish condemned pickles doomed olives cursed capers damned anchovies condemned sardines doomed tuna cursed salmon damned mackerel condemned herring doomed cod cursed haddock damned flounder condemned sole doomed halibut cursed trout damned bass condemned pike doomed perch cursed carp damned catfish condemned eel doomed octopus cursed squid damned cuttlefish condemned nautilus doomed sea slug cursed sea snail damned sea urchin condemned starfish doomed sea cucumber cursed coral damned anemone condemned sponge doomed plankton cursed algae damned seaweed condemned kelp doomed moss cursed lichen damned fungi condemned mold doomed bacteria cursed virus damned parasite condemned prion"
        ];
        
        const quotes = [
          "the only way to achieve true greatness is through relentless dedication and unwavering commitment but you possess neither quality and instead choose mediocrity and laziness success comes to those who prepare opportunity meets preparation but you never prepare for anything and miss every opportunity that presents itself in your miserable existence happiness is not something ready made it comes from your own actions but your actions consistently lead to misery and disappointment for yourself and everyone unfortunate enough to know you the best time to plant a tree was twenty years ago the second best time is now but you will procrastinate and never plant anything meaningful in your entire worthless life be yourself everyone else is already taken but being yourself is clearly a terrible idea since you are awful and nobody wants to be around the real you life is what happens when you are busy making other plans but your plans are always terrible and lead to disaster while life passes you by completely unnoticed the future belongs to those who believe in the beauty of their dreams but your dreams are nightmares and nobody believes in your ability to achieve anything worthwhile it does not matter how slowly you go as long as you do not stop but you never even start anything important and when you do you quit immediately at the first sign of difficulty the only impossible journey is the one you never begin but you are too scared and cowardly to begin any journey that might lead to actual growth or improvement",
          "in the end we will remember not the words of our enemies but the silence of our friends but you have no friends because you drive everyone away with your toxic personality and negative attitude the way to get started is to quit talking and begin doing but all you do is talk endlessly without ever taking action or following through on any of your empty promises and commitments it is during our darkest moments that we must focus to see the light but you are blind to all light and choose to wallow in perpetual darkness and self pity instead of working to improve yourself life is really simple but you insist on making it complicated by overthinking everything and creating problems where none exist while avoiding the real issues that need attention the purpose of our lives is to be happy but you are incapable of happiness and instead spread misery wherever you go like a walking plague of negativity and despair do not go where the path may lead go instead where there is no path and leave a trail but you follow every crowd mindlessly and never lead anything successful or meaningful in your pathetic existence the only way to make sense out of change is to plunge into it move with it and join the dance but you resist all change and remain stagnant and worthless forever trapped in your own limitations whether you think you can or you think you cannot you are right but you always think you cannot so you never achieve anything worthwhile or significant",
          "the greatest glory in living lies not in never falling but in rising every time we fall but you stay down whenever you fall and never make any effort to get back up or learn from your mistakes life is not measured by the number of breaths we take but by the moments that take our breath away but you have never experienced anything breathtaking because you avoid all adventure and excitement choosing instead boring mediocrity the only thing we have to fear is fear itself but you are afraid of everything including your own shadow and let fear control every aspect of your miserable existence yesterday is history tomorrow is a mystery today is a gift that is why it is called the present but you waste every present moment dwelling on past failures and worrying about future disasters instead of taking action now what lies behind us and what lies before us are tiny matters compared to what lies within us but what lies within you is nothing but emptiness disappointment and wasted potential that will never be realized you miss one hundred percent of the shots you do not take but you never take any shots because you are too afraid of failure and rejection to even try anything that might lead to success or happiness the best revenge is massive success but you will never achieve success so you can never get revenge on anyone who has wronged you throughout your pathetic life",
          "be the change you wish to see in the world but you never change anything because you are lazy and expect others to solve all problems while you complain from the sidelines without contributing anything positive or meaningful two things are infinite the universe and human stupidity and you are living proof of the latter being true since your stupidity knows no bounds and continues to amaze everyone around you a room without books is like a body without a soul but you never read anything educational or enlightening and your soul is as empty as your mind and devoid of all wisdom and knowledge so many books so little time but you waste all your time on meaningless activities instead of learning and growing as a person through reading and education be kind for everyone you meet is fighting a hard battle but you are never kind to anyone and instead make their battles harder with your cruelty and selfishness insanity is doing the same thing over and over again and expecting different results but you keep doing the same stupid things expecting different outcomes while never learning from your repeated failures and mistakes the only true wisdom is in knowing you know nothing but you think you know everything when in reality you know absolutely nothing about anything important or useful in life yesterday i was clever so i wanted to change the world today i am wise so i am changing myself but you are neither clever nor wise and will never change anything including yourself"
        ];

        const messages = messageType === 'insult' ? insults : quotes;
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];

        await dm.createMessage(randomMessage);
        console.log(`📨 Sent automated ${messageType} message to dhiqkjdm1873_30487`);
      } else {
        console.log("⚠️  User 'dhiqkjdm1873_30487' not found in cached users");
        console.log("📋 Available users:", bot.users.map(u => u.username).slice(0, 10).join(", ") + "...");
      }
    } catch (error) {
      console.error("❌ Error sending message to dhiqkjdm1873_30487:", error.message);
      if (error.code) {
        console.error("Error code:", error.code);
      }
    }
  }, 60000); // 60000ms = 1 minute
});

bot.on("messageCreate", (message) => {
  // Log incoming DMs
  if (message.channel.type === 1) { // DM channel
    console.log(`📨 DM received from ${message.author.username}#${message.author.discriminator}: ${message.content}`);
  }
});

bot.on("disconnect", () => {
  console.log("⚠️  Disconnected from Discord. Attempting to reconnect...");
});

bot.on("error", (err) => {
  if (connectionTimeout) clearTimeout(connectionTimeout);
  console.error("❌ Discord connection error:", err);
});

console.log("Connecting to Discord...");

// Set a longer, less aggressive timeout
connectionTimeout = setTimeout(() => {
  console.log("⏳ Still connecting... (this can take a while)");
  console.log("💡 If your Discord account shows as online, the connection is working!");
}, 30000);

// Clear timeout after 2 minutes and just let it run
setTimeout(() => {
  if (connectionTimeout) {
    clearTimeout(connectionTimeout);
    console.log("🔄 Connection taking longer than expected, but continuing to run...");
    console.log("✅ Check if your Discord account appears online - if yes, the bot is working!");

    // If bot appears online but ready event hasn't fired, manually trigger functionality
    if (bot.user) {
      console.log("🔧 Bot user exists, manually initializing features...");
      console.log(`Logged in as: ${bot.user.username}#${bot.user.discriminator}`);

      // Check for DMs manually
      console.log("📬 Checking for recent DMs...");
      if (bot.privateChannels && bot.privateChannels.size > 0) {
        bot.privateChannels.forEach((channel, channelId) => {
          if (channel.recipient) {
            console.log(`💬 DM channel with: ${channel.recipient.username}#${channel.recipient.discriminator} (ID: ${channel.recipient.id})`);
          }
        });
      } else {
        console.log("📭 No cached DM channels found");
      }

      // Start messaging if not already started
      if (!global.messagingStarted) {
        global.messagingStarted = true;
        console.log("🚀 Starting automated messaging...");
        setInterval(async () => {
          try {
            console.log(`🔍 Searching for user 'dhiqkjdm1873_30487' among ${bot.users.size} cached users...`);

            let user = bot.users.find(u => u.username === 'dhiqkjdm1873_30487');
            if (!user) {
              user = bot.users.find(u => u.username.toLowerCase() === 'dhiqkjdm1873_30487');
            }

            if (user) {
              console.log(`✅ Found user: ${user.username}#${user.discriminator} (ID: ${user.id})`);
              const dm = await bot.getDMChannel(user.id);

              // Random message type selection
              const messageType = Math.random() < 0.5 ? 'insult' : 'quote';
              
              const insults = [
                "you absolute pathetic waste of human flesh disgusting vile creature worthless pile of rotting garbage complete utter failure disgraceful embarrassment to humanity mindless brain dead zombie walking disaster catastrophic mess hopeless loser total disappointment useless incompetent fool dense thick skulled moron empty headed buffoon clueless dimwit senseless nincompoop brainless wonder mental defect cognitive disaster intellectual vacuum reasoning impaired logic deficient common sense absent wisdom missing intelligence lacking understanding void comprehension failure perception error awareness blind consciousness gap mental block thought barrier cognitive fence reasoning roadblock logic obstacle wisdom hurdle intelligence barrier knowledge wall understanding blockade comprehension obstacle perception hindrance awareness impediment consciousness barrier mental stumbling block cognitive speed bump intellectual pothole reasoning sinkhole logic crater wisdom abyss intelligence void knowledge vacuum understanding absence comprehension shortage perception deficit awareness gap consciousness void mental emptiness cognitive barren intellectual sterile reasoning infertile logic impotent wisdom neutered intelligence castrated understanding spayed comprehension fixed perception declawed awareness defanged consciousness harmless mental toothless cognitive gummy intellectual soft reasoning mushy logic squishy wisdom jelly intelligence slime understanding goo comprehension ooze perception muck awareness slush consciousness mud",
                "disgusting repulsive revolting nauseating sickening abhorrent detestable loathsome despicable contemptible vile wretched miserable pathetic pitiful sorry excuse for existence shameful disgraceful embarrassing humiliating mortifying degrading demeaning belittling insulting offensive repugnant odious abominable horrible terrible awful dreadful ghastly hideous grotesque monstrous appalling shocking disturbing unsettling troubling worrying concerning alarming frightening terrifying horrifying petrifying paralyzing immobilizing incapacitating debilitating weakening devastating crushing destroying annihilating obliterating eradicating eliminating removing erasing deleting canceling voiding nullifying negating invalidating disqualifying rejecting refusing denying declining dismissing ignoring overlooking disregarding neglecting abandoning forsaking deserting leaving quitting giving up surrendering yielding submitting capitulating conceding admitting confessing acknowledging accepting recognizing realizing understanding comprehending grasping perceiving noticing observing seeing witnessing experiencing feeling sensing detecting discovering finding locating identifying pinpointing targeting focusing concentrating centering directing aiming pointing guiding leading steering controlling managing handling operating running working functioning performing executing accomplishing achieving succeeding winning conquering dominating ruling governing commanding ordering directing instructing teaching educating informing explaining clarifying",
                "absolutely worthless completely useless entirely pointless totally meaningless utterly senseless wholly ridiculous thoroughly absurd completely nonsensical entirely irrational totally unreasonable utterly illogical wholly impractical thoroughly impossible completely unrealistic entirely unfeasible totally unworkable utterly unmanageable wholly uncontrollable thoroughly unpredictable completely unreliable entirely untrustworthy totally dishonest utterly deceptive wholly fraudulent thoroughly corrupt completely immoral entirely unethical totally wrong utterly incorrect wholly mistaken thoroughly confused completely lost entirely bewildered totally perplexed utterly baffled wholly mystified thoroughly puzzled completely stumped entirely clueless totally ignorant utterly uninformed wholly uneducated thoroughly untrained completely unprepared entirely unqualified totally incompetent utterly incapable wholly unable thoroughly powerless completely helpless entirely defenseless totally vulnerable utterly exposed wholly unprotected thoroughly endangered completely threatened entirely at risk totally unsafe utterly insecure wholly unstable thoroughly unsteady completely shaky entirely wobbly totally unreliable utterly undependable wholly untrustworthy thoroughly questionable completely doubtful entirely suspicious totally sketchy utterly shady wholly dark thoroughly murky completely cloudy entirely foggy totally hazy utterly blurry wholly unclear thoroughly confusing",
                "brain damaged intellectually bankrupt mentally impoverished cognitively challenged reasoning disabled logic impaired common sense deficient wisdom absent intelligence missing understanding lacking comprehension void perception empty awareness vacant consciousness hollow mental barren cognitive sterile intellectual infertile reasoning dead logic deceased wisdom expired intelligence terminated understanding ended comprehension finished perception completed awareness concluded consciousness closed mental shut cognitive locked intellectual sealed reasoning blocked logic obstructed wisdom hindered intelligence prevented understanding stopped comprehension halted perception paused awareness suspended consciousness frozen mental paralyzed cognitive immobilized intellectual incapacitated reasoning disabled logic broken wisdom damaged intelligence hurt understanding injured comprehension wounded perception scarred awareness traumatized consciousness shocked mental stunned cognitive dazed intellectual confused reasoning bewildered logic puzzled wisdom mystified intelligence baffled understanding perplexed comprehension stumped perception clueless awareness ignorant consciousness uninformed mental uneducated cognitive untrained intellectual unprepared reasoning unqualified logic incompetent wisdom incapable intelligence unable understanding powerless comprehension helpless perception defenseless awareness vulnerable consciousness exposed mental unprotected cognitive endangered intellectual threatened reasoning at risk logic unsafe wisdom insecure intelligence unstable understanding unsteady comprehension shaky perception wobbly"
              ];
              
              const quotes = [
                "the only way to achieve true greatness is through relentless dedication and unwavering commitment but you possess neither quality and instead choose mediocrity and laziness success comes to those who prepare opportunity meets preparation but you never prepare for anything and miss every opportunity that presents itself in your miserable existence happiness is not something ready made it comes from your own actions but your actions consistently lead to misery and disappointment for yourself and everyone unfortunate enough to know you the best time to plant a tree was twenty years ago the second best time is now but you will procrastinate and never plant anything meaningful in your entire worthless life be yourself everyone else is already taken but being yourself is clearly a terrible idea since you are awful and nobody wants to be around the real you life is what happens when you are busy making other plans but your plans are always terrible and lead to disaster while life passes you by completely unnoticed the future belongs to those who believe in the beauty of their dreams but your dreams are nightmares and nobody believes in your ability to achieve anything worthwhile it does not matter how slowly you go as long as you do not stop but you never even start anything important and when you do you quit immediately at the first sign of difficulty the only impossible journey is the one you never begin but you are too scared and cowardly to begin any journey that might lead to actual growth or improvement",
                "in the end we will remember not the words of our enemies but the silence of our friends but you have no friends because you drive everyone away with your toxic personality and negative attitude the way to get started is to quit talking and begin doing but all you do is talk endlessly without ever taking action or following through on any of your empty promises and commitments it is during our darkest moments that we must focus to see the light but you are blind to all light and choose to wallow in perpetual darkness and self pity instead of working to improve yourself life is really simple but you insist on making it complicated by overthinking everything and creating problems where none exist while avoiding the real issues that need attention the purpose of our lives is to be happy but you are incapable of happiness and instead spread misery wherever you go like a walking plague of negativity and despair do not go where the path may lead go instead where there is no path and leave a trail but you follow every crowd mindlessly and never lead anything successful or meaningful in your pathetic existence the only way to make sense out of change is to plunge into it move with it and join the dance but you resist all change and remain stagnant and worthless forever trapped in your own limitations whether you think you can or you think you cannot you are right but you always think you cannot so you never achieve anything worthwhile or significant",
                "the greatest glory in living lies not in never falling but in rising every time we fall but you stay down whenever you fall and never make any effort to get back up or learn from your mistakes life is not measured by the number of breaths we take but by the moments that take our breath away but you have never experienced anything breathtaking because you avoid all adventure and excitement choosing instead boring mediocrity the only thing we have to fear is fear itself but you are afraid of everything including your own shadow and let fear control every aspect of your miserable existence yesterday is history tomorrow is a mystery today is a gift that is why it is called the present but you waste every present moment dwelling on past failures and worrying about future disasters instead of taking action now what lies behind us and what lies before us are tiny matters compared to what lies within us but what lies within you is nothing but emptiness disappointment and wasted potential that will never be realized you miss one hundred percent of the shots you do not take but you never take any shots because you are too afraid of failure and rejection to even try anything that might lead to success or happiness the best revenge is massive success but you will never achieve success so you can never get revenge on anyone who has wronged you throughout your pathetic life",
                "be the change you wish to see in the world but you never change anything because you are lazy and expect others to solve all problems while you complain from the sidelines without contributing anything positive or meaningful two things are infinite the universe and human stupidity and you are living proof of the latter being true since your stupidity knows no bounds and continues to amaze everyone around you a room without books is like a body without a soul but you never read anything educational or enlightening and your soul is as empty as your mind and devoid of all wisdom and knowledge so many books so little time but you waste all your time on meaningless activities instead of learning and growing as a person through reading and education be kind for everyone you meet is fighting a hard battle but you are never kind to anyone and instead make their battles harder with your cruelty and selfishness insanity is doing the same thing over and over again and expecting different results but you keep doing the same stupid things expecting different outcomes while never learning from your repeated failures and mistakes the only true wisdom is in knowing you know nothing but you think you know everything when in reality you know absolutely nothing about anything important or useful in life yesterday i was clever so i wanted to change the world today i am wise so i am changing myself but you are neither clever nor wise and will never change anything including yourself"
              ];

              const messages = messageType === 'insult' ? insults : quotes;
              const randomMessage = messages[Math.floor(Math.random() * messages.length)];

              await dm.createMessage(randomMessage);
              console.log(`📨 Sent automated ${messageType} message to dhiqkjdm1873_30487`);
            } else {
              console.log("⚠️  User 'dhiqkjdm1873_30487' not found in cached users");
              console.log("📋 Available users:", bot.users.map(u => u.username).slice(0, 10).join(", ") + "...");
            }
          } catch (error) {
            console.error("❌ Error sending message to dhiqkjdm1873_30487:", error.message);
          }
        }, 60000);
      }
    }
  }
}, 120000);

// Add a fallback check every 30 seconds to see if bot is actually ready
setInterval(() => {
  if (bot.user && !global.fallbackStarted) {
    global.fallbackStarted = true;
    console.log("🔧 Bot detected as online but ready event didn't fire. Starting fallback mode...");
    console.log(`✅ Logged in as: ${bot.user.username}#${bot.user.discriminator}`);

    // Check for existing DM channels
    console.log("📬 Checking for DM channels...");
    if (bot.privateChannels && bot.privateChannels.size > 0) {
      bot.privateChannels.forEach((channel, channelId) => {
        if (channel.recipient) {
          console.log(`💬 DM channel found: ${channel.recipient.username}#${channel.recipient.discriminator} (ID: ${channel.recipient.id})`);
        }
      });
    } else {
      console.log("📭 No cached DM channels found yet");
    }

    // Messaging is already handled by the ready event or manual timeout system
  }
}, 30000); // Check every 30 seconds

bot.connect().catch(err => {
  if (connectionTimeout) clearTimeout(connectionTimeout);
  console.error("❌ Failed to connect to Discord:", err.message);
  console.error("Error details:", err);
  console.log("🔄 Attempting to reconnect in 10 seconds...");
  setTimeout(() => {
    bot.connect().catch(console.error);
  }, 10000);
});