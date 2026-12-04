// Echochain's dictionary: common English words, three to fifteen letters,
// packed as plain text and indexed by their first two letters (and first
// letter, for Rescue Echoes) for hints and checks. Version 2 added the
// everyday words players reach for first (day, city, computer, chocolate…),
// words for the prefixes chains get stuck on (TY, CY, GY, UM, EE, OW…),
// and long golden-link words (butterfly, waterfall, thunderstorm…).
const PACKED = `
able about above absent absorb absurd abuse access accident account accuse
achieve acid across act action active actor actual adapt add address adjust
admire admit adopt advance advice advise affair afraid after again age agency
agent agree ahead aid aim air alarm album alert alike alive alley allow ally
almost alone aloud alpha also alter always amaze amber among amount amuse
anchor ancient angel angle angry animal ankle announce annual answer antique
anxiety any apart apple apply apron arch area argue arise armed armor army
around arrange arrest arrive arrow article artist ask asleep aspect assess
asset assign assist assume assure asthma athlete atlas atom attach attack
attempt attend attract auction audio audit author auto autumn avenue average
avoid awake award aware awful awkward axis baby back badge bag balance ball
band bank bar bare bargain barn barrier base basic basket bath battle bay
beach beam bean bear beat beauty become bed beef before beg begin behave
behind belief bell belong below belt bench bend benefit berry beside best
bet better beyond bicycle bid big bill bind bird birth bit bite blame blank
blast blaze blend bless blind block blood blow blue board boat body boil bold
bolt bomb bond bone book boost border borrow boss bother bottle bottom bounce
box brain branch brave bread break breath breeze brick bridge brief bright
bring brisk broad broken brook broom brother brown brush bubble bucket budget
build bulb bulk bull bullet bundle burden burn burst bus bush busy butter
button buyer cabin cable cage cake call calm camera camp canal cancel candle
canvas cap capital captain capture carbon care career carpet carry cart case
cash cast castle casual cat catch cattle cause cave ceiling cell cement
census center century chain chair chalk champion chance change chaos chapter
charge chart chase cheap check cheese chest chicken chief child chip choice
choose chop church circle citizen civil claim class claw clay clean clear
clerk clever click cliff climb clinic clock close cloth cloud coach coast
code coffee coin cold collect color column combat come comfort comic command
comment common company compare compete complain complete complex compose
concert conduct confirm congress connect consent consist contact contain
content contest context control convert cook cool cope copy cord core corn
corner correct cost cotton couch count county couple course cousin cover
crack craft crash crazy cream create credit creek crew crime crisis crisp
critic crop cross crowd crucial cruel cruise crush cry culture cup cure
curious current curtain curve custom cut cycle daily damage dance danger
dare dark data date dawn dead deal dear death debate debt decade decide
declare decline decorate deep deer defeat defend define degree delay deliver
demand dense deny depart depend deposit depth deputy derive describe desert
design desire desk detail detect develop device devote diagram dial diamond
diary dice diet differ digest dim dinner direct dirt dirty discover discuss
disease dish dismiss display distance ditch dive divide doctor dog doll
domain donate door dose double doubt dove dozen draft drag drain drama draw
dream dress drift drill drink drive drop drum dry duck due dull dump dust
duty dwarf dwell eager eagle early earn earth ease east easy eat echo edge
edit effort egg either elbow elder elect elegant element elephant elevator
elite else embark emerge emit emotion employ empty enable enact end enemy
energy engage engine english enhance enjoy enough ensure enter entire entry
equal equip era erase error erupt escape essay estate ethics evening event
every exact exam example excess exchange excite excuse exercise exist exit
expand expect expense expert explain explode export expose express extend
extra eye fabric face factor fade fail faint faith fall false fame family
famous fancy farm fashion fast fate father fault favor fear feast feather
feature february federal fee feed feel fellow fence festival fetch fever few
fiber fiction field fierce figure file fill film final finance find fine
finger finish fire firm first fiscal fish fit fitness fix flag flame flash
flat flavor flee fleet flesh flight float flock floor flour flow fluent
fluid fly focus fog foil fold folk follow food fool foot force forest forget
fork form formal format former fortune forward found frame free freeze
frequent fresh friend frog front frost fruit fuel full fun function fund
funny furnace further future gain galaxy gallery game gap garage garden
garlic garment gas gate gather gauge gaze gear gem gender gene genius genre
gentle genuine gesture ghost giant gift giggle ginger giraffe girl give glad
glance glare glass glide glimpse globe glory glove glow glue goal goat god
gold golf good goose gorgeous gossip govern gown grab grace grade grain grand
grant grape graph grasp grass grateful grave gravity gray great greed green
greet grief grin grip grocery ground group grove grow guard guess guest guide
guilt guitar gun habit habitat hail hair half hall halt hammer hamster hand
handle hang happen harbor hard harm harvest hat hate have hazard head health
hear heart heat heaven heavy hedge heel height helicopter helmet help hence
herb herd hero hidden high highway hill hint hip hire history hit hobby
hockey hold hole holiday hollow holy home honest honey honor hook hope horn
horror horse hospital host hotel hour house hover hub huge human humor hunt
hurry hurt husband hybrid ice icon idea ideal identify idle idol ignore ill
image imagine immense immune impact imply import impose improve impulse inch
income indeed index indoor infant infect inform ingredient initial inject
injury inner input insect inside insist inspire install instant instead
insult intact intake integer intend intense interact interest internal
internet interpret interval interview introduce invent invest invite involve
iron island issue item ivory jacket jaguar january jar jazz jeans jelly jewel
job join joint joke journal journey joy judge juice jump jungle junior junk
just kangaroo keen keep kernel kettle key kick kid kidney kind kingdom kiss
kit kitchen kite kitten knee knife knock know label labor lace lack ladder
lady lake lamp land lane language lap large laser last late laugh laundry
lava law lawn lawsuit layer lazy lead leaf league lean learn leather leave
lecture left leg legal legend leisure lemon lend length lens lesson let
letter level lever liberty library license lid life lift light like limb
limit line linen linger link lion liquid list listen liter little live
lizard load loan lobby lobster local locate lock lodge log lonely long look
loose lord lose loss lot loud lounge love loyal luck luggage lumber lunar
lunch lung luxury lyric machine mad magic magnet maid mail main major make
mammal man manage mango manner mansion manual maple marble march margin marine
mark market marriage mask mass master match material math matter maximum may
meadow mean measure meat medal media melon melt member memory mental mention
menu mercy merge merit merry metal meter method middle might mild mile milk
mill mimic mind minimum minor mint minute miracle mirror misery miss mistake
mix mobile mode model modest modify mom moment monitor monkey monster month
mood moon moral more morning mosquito mother motion motor mount mouse mouth
move movie much mud muffin mule muscle museum mushroom music must mutual
myself mystery myth nail name napkin narrow nasty nation native nature navy
near neck need needle negative neglect neighbor neither nerve nest net network
neutral never new news next nice night noble noise nominate noodle noon nor
normal north nose notable note nothing notice notion novel now nuclear number
nurse nut oak obey object obscure observe obtain obvious occur ocean odd off
offer office often oil old olive olympic omit once one onion online only onto
onyx open opera opinion oppose option orange orbit orchard order organ origin
other otter ought ounce our out outcome outer output outside oval oven over
owl own owner oxide oxygen oyster pace pack paddle page pain paint pair palace
pale palm panda panel panic panther paper parade parcel pardon parent park
parrot part party pass patch path patient patrol pattern pause pave paw pay
peace peach peak peanut pear pearl peasant pedal peel peer pen penalty pencil
people pepper perfect perform perhaps period permanent permit person pet phase
phone photo phrase piano pick picture piece pig pigeon pile pill pilot pin
pink pioneer pipe pitch pity pizza place plain plan plane planet plant
plastic plate play please pledge plenty plot plug plum plunge plus pocket
poem poet point polar police policy polish polite poll pond pony pool poor
popular porch port pose position possess post potato potential pottery pouch
pound pour powder power praise pray precise predict prefer premise premium
prepare present president press pretend pretty prevent price pride priest
primary prime prince print prior prison private prize problem process produce
profit program project promise prompt proof proper property prosper protect
proud prove provide public pudding pull pulp pulse pumpkin punch pupil
purchase purity purpose pursue push put puzzle pyramid quality quantum quarter
queen query quest quick quiet quilt quit quiz quote rabbit raccoon race radar
radio rail rain raise rally ramp ranch random range rapid rare rate rather
raven raw reach react read ready real realm reap reason rebel recall receive
recent recipe record recycle reduce refer reflect reform refuse region
register regular reject relax release relief rely remain remark remedy
remember remind remote remove render rent repair repeat replace reply report
represent request rescue resemble reserve resist resource respect respond
rest restore result retain retire return reunion reveal review reward rhythm
rice rich ride ridge rifle right rigid ring riot ripple risk rival river
road roast robot robust rock rocket rod role roll roof rookie room root rope
rose rotate rough round route royal rub rude rug rule run rural rush rust
ruthless sad saddle safe sail salad sale salon salt salute same sample sand
sarcasm satisfy sauce sausage save say scale scan scare scatter scene scheme
school science scissors scout scrap screen script scrub sea search season seat
second secret section secure seed seek seem segment select sell seminar send
senior sense sentence separate series serious serve session set settle seven
severe sew shade shadow shaft shake shallow share sharp shed sheep sheet
shelf shell sheriff shield shift shine ship shirt shock shoe shoot shop
shore short shot should shoulder shout show shower shred shrimp shrug shut
shy sick side sigh sight sign silent silk silly silver similar simple since
sing single sink sir sister sit site situation six size sketch ski skill skin
skirt sky slab slam sleep slice slide slight slim slip slogan slot slow
small smart smell smile smoke smooth snack snail snake snap snare snow soak
soap soccer social sock soda sofa soft solar soldier solid solution solve
some song soon sophisticated sorry sort soul sound soup source south space
spare spark speak special speed spell spend sphere spice spider spike spin
spirit split sponsor spoon sport spot spring square squash squeeze squirrel
stable stadium staff stage stair stake stamp stand star stare start state
station statue status stay steady steak steal steam steel steep steer stem
step stereo stick still sting stock stomach stone stool story stove straight
strange strap strategy stream street strength stress stretch strict strike
string strip stroke strong structure struggle student studio study stuff
stumble style subject submit suburb succeed such sudden suffer sugar suggest
suit summer summit sun super supply supreme sure surface surge surprise
surround survey survive suspect sustain swallow swear sweat sweep sweet swell
swift swim swing switch sword symbol symptom syrup system table tackle tactic
tail take tale talent talk tall tank tape target task taste tattoo taxi tea
teach team tear technical teen telescope tell temper temple tempo ten tenant
tend tennis tension tent term terrace test text thank theater theme theory
therapy there thick thief thin thing think third thirst thirty thorough
though thought thousand threat three thrill thrive throat throne through
throw thumb thunder thus ticket tide tidy tie tiger tight tile till timber
time tin tiny tip tire tissue title toast tobacco today toe together tomato
tomorrow ton tone tongue tonight tool tooth top topic torch tornado tortoise
toss total touch tough tour toward towel tower town toy trace track trade
tradition traffic tragedy trail train transfer transform translate transmit
transport trap travel tray treasure treat tree trend trial tribe trick
trigger trim trio trip troop trouble truck true truly trumpet trunk trust
truth try tube tuition tumble tuna tunnel turkey turn tutor twelve twenty
twice twin twist type typical ugly ultimate umbrella unable unaware uncle
uncover under undo unfair unfold unhappy uniform union unique unit universe
unknown unless unlike unlock until unusual update upgrade upon upper upset
urban urge usage use used useful usual utility utmost vacant vacuum vague
valid valley valve van vanish vapor variety various vary vast vault vegetable
vehicle velvet vendor venture venue verb verdict version very vessel veteran
vibrate vice victim victory video view village vintage vinyl violin virtual
virus visa visible vision visit visual vital vivid vocal voice volcano volume
vote voyage vulnerable wage wagon waist wait wake walk wall wander want war
warm warn wash waste watch water wave way weak wealth weapon wear weather web
wedding weed week weigh welcome welfare well west wet whale what wheat wheel
when where whip whisper white whole whose why wicked wide wife wild will win
wind window wine wing winner winter wipe wire wisdom wise wish wit witness
wolf woman wonder wood wool word work world worry worth wrap wreck wrestle
wrist write wrong yard year yeast yellow yesterday yield yoga yogurt young
youth zebra zero zone zoo etch eternal ethic ethnic ethos etude iron irony
iris irate ironed onyx once onset onward onlooker churn chime chisel chowder
chubby chum chump chunk churl churned chase chasm chaste chatter chatterbox
thaw thawed thicket thimble thistle thorn thorny thread thrive throne thrush
thud thug thumbprint thump thwart shack shackle shade shadowy shaft shaggy
shaken shaky shallow shaman shampoo shank shard shark sharp sharper shatter
shave shawl sheaf shear sheath shed sheen sheer sheet shelf shellfish shelve
sherry shield shift shimmer shingle shiny shipwreck shirk shiver shoal shock
shoddy shoelace shogun shone shook shoot shopkeeper shoplift shore shoreless
shorn shortcake shorten shortfall shorthand shortly shorts shot shotgun
shoulder shove shovel showbiz showcase showdown shower showroom showy shred
shrewd shriek shrill shrimp shrine shrink shrivel shroud shrub shrug shuffle
shun shunt shut shutter shuttle shyly quack quaff quail quaint quake qualm
quandary quantity quarrel quarry quart quarter quash quasi quaver quay
queasy queen queer quell quench query quest question queue quibble quicken
quiet quill quilt quintet quip quirk quite quota quote quoth exacting
example exceed except excess exchange excite excuse execute exempt exercise
exert exhale exhaust exhibit exile exist exit exotic expand expect expel
expense expert explain explode explore export expose express extend extent
extra exult exile  archer arctic ardent arena argue arise ark armada
armchair armful armistice armor armory aroma around arouse arrange arrest
arrival arrive arrogant arrow arsenal arson artichoke artifact artisan
artist artistic artwork arugula ascend ascent ashamed ashen aside askew
asleep aspect aspen asphalt assail assault assemble assent assert assess
asset assign assimilate assist associate assort assume assure asteroid
astound astray asylum atheist athlete atlas atmosphere atom atomic attach
attack attain attempt attend attic attract attribute auction audible audience
audit auditorium augment aunt aura aurora auspice austere authentic author
auto automatic autumn auxiliary avail avalanche average avert aviary avid
avoid await awake award aware awash away awe awful awkward awning awoke
axial axiom axis axle azure edible edit edition editor educate eel eerie
effect effort eggplant ego eight either eject elaborate elbow elder elect
electric elegant element elephant elevate eleven eligible elite elk elm
eloquent else elusive elude elves email embark embarrass embed ember emblem
embody embrace emerge emigrate emit emotion emperor emphasis empire employ
empower empty emulate enable enact enamel encase enchant enclose encode
encore encounter endanger endeavor endorse endure enemy energy enforce
engage engine enhance enigma enjoy enlarge enlist enrich enroll ensemble
ensure entail enter entire entity entrance entry envelope envision envy
enzyme epic epidemic episode epoch equal equip equity era eradicate erase
erect erode erosion errand erratic erupt escalate escape escort essay
essence estate esteem estimate ethics etiquette evade evaluate evasion even
evening event eventually evergreen every evict evidence evoke evolve exact
exaggerate examine example exceed excel except exchange excite exclaim
exclude excuse execute exempt exercise exert exile exist exodus exotic
expand expect expedite expel expense expert expire explain explode explore
export expose express extend extinct extra extreme exuberant exult fabric
fable fabulous face facet factor factory faculty fade faint faith falcon
fallacy fallow false falter fame famine famous fancy fangle fang farce fare
farm farrow fascist fashion fasten fatal fate fathom fatigue faucet fault
fauna favor fawn fear feast feather feature fecund federal feeble feed
feedback feel feign feint feisty fell fellow felony felt female fence fend
feral ferment fern ferry fertile fervent festival fetch fetid fever fiber
fickle fiction fiddle fidelity field fierce fiery figure filament file
filler film filter filth final finance finch find fine finger finicky
finish finite fir fire firefly fireman fireplace firewood firm first fiscal
fish fisherman fishery fishing fissure fist fit fitness fitting fix fixture
fizz fjord flabby flag flail flair flake flaky flame flank flap flare flash
flat flatter flavor flaw flax flea fled flee fleece fleet flesh flex flick
flier flight flimsy flinch fling flint flip flirt flit float flock flood
floor flop flora floss flounder flour flourish flow fluent fluff fluid fluke
flume flung flush flute flutter flux foam focal focus foe fog foggy foil
foist fold foliage folk follow folly fond food fool foot football footstep
forage foray forbid force ford forearm forecast forfeit forge forget
forgive fork forlorn formal format former formula forsake fort forte forth
fortify fortune forum forward fossil foster foul found fountain fox foxy
foyer fraction fracture fragile fragment frame framework fraud fray freak
free freedom freeze freight french frequent fresh fret friction friend
frigid frill fringe frisky fritter frock frog frolic from front frost
frown frozen fruit frustrate fry fudge fuel fulfill full fumble fume fun
function fund funeral fungus funnel funny fur furious furl furnace furor
furrow further fury fuse fusion fuss fussy futile future gadget gag gain
gala galaxy gale gallant gallery gallon gallop gamble game gamut gang gap
gape garage garb garden garlic garment garner garnish garret garrison garter
gas gash gasp gate gather gaudy gauge gaunt gauze gave gawk gaze gear gecko
geek geese gel gem gender gene general generous genius genre gentle genuine
geology germ gesture get geyser ghost ghoul giant gibber gibe gift gig
gigantic giggle gild gill gilt ginger giraffe gird girdle girl girth gist
give given glacier glad glade glamor glance gland glare glass glaze gleam
glean glee glen glib glide glimmer glimpse glint glisten glitch glitter
gloat global globe gloom glory gloss glove glow glue glum glut glyph gnarl
gnash gnat gnaw gnome goad goal goat gobble goblet goblin god goddess goes
going gold golden golf gondola gone gong good goose gorgeous gorge gorilla
gosh gospel gossip gouge gourd govern gown grab grace grade gradual grain
grand grant grape graph grasp grass grateful grave gravel gravity graze
grease great greed green greet gregarious grenade grey grid grief grill
grim grin grind grip grit groan grocer groggy groom groove grope gross grotto
grouch ground group grouse grove grow growl grown grub grudge gruel gruff
grumble grunt guarantee guard guess guest guide guild guilt guinea guitar
gulch gulf gull gully gulp gum gun gurgle guru gush gust gut gutter guy
gymnasium habit habitat hack hail hair haircut hairy half hall hallow halt
halve hammer hamper hamster hand handful handicap handle handout handshake
handsome handy hang hanger hanky happen happy harass harbor hard harden
hardly hardship hardware hare hark harm harmless harness harp harpoon harsh
harvest hash haste hasten hasty hatch hate hatred haughty haul haunt have
haven havoc hawk hazard haze hazel hazy head headache headline headlight
headlong headmaster headset headway heal health healthy heap hear heard
hearing hearse heart hearth heartless hearty heat heathen heave heaven
heavenly heavy hectic hedge heed heel hefty height heinous heir heirloom
heist helicopter hell hello helmet help helper helpful helpless hem hemp hen
hence herald herb herd here heresy heretic heritage hermit hero heroine
heron herring hesitate hew hex hey hibernate hiccup hidden hide hideous
hierarchy high highlight highway hijack hike hilarity hill hillside hilt
himself hinder hinge hint hip hire hiss history hit hitch hither hive hoard
hoarse hoax hobby hobble hockey hoe hog hoist hold hole holiday hollow
holly holy homage home homeland homeless homely homer homesick homestead
hometown homework honest honey honeymoon honor honorable hood hoof hook hoop
hoot hop hope hopeful hopeless horizon horn horrible horrid horror horse
horseshoe hose hospitable hospital host hostile hotel hound hour house
household housewife housework hovel hover how however howl hub huddle hue
huff hug huge hull human humble humidity humor hump hunch hundred hunger
hungry hunk hunt hunter hurdle hurl hurrah hurricane hurry hurt husband
hush husk husky hustle hut hutch hybrid hygiene hymn hype hyphen hypocrite
hysteric ice iceberg icon icy idea ideal ideally identify identity idle
idol idyllic igloo ignite ignore ill illegal illicit illuminate illusion
illustrate image imagine imitate immense immune impact impair impart impede
impel imperative imperial impetus implant implement imply import impose
impress imprint imprison improve impulse inane inaugurate incentive inch
incident incite incline include income incoming increase indeed index
indicate indict indifferent indignant indirect indoor induce indulge
industrial industry inert infant infect infer infinite infirm inflate
inflict influence inform infuse ingest ingredient inhabit inhale inherit
initial inject injure inland inlet inmate inner innocent input inquire
insane insect insert inside insight insist inspect inspire install instant
instead insult intact intake integer intend intense interact intercept
interest interfere interim internal interpret interrogate interrupt
interval intervene intimate intimidate intrigue introduce intrude invade
invalid invent inventory invest invite invoke involve inward irate iris
iron irony island isle isolate issue item iterate itinerary ivory ivy
jabber jack jacket jackpot jade jagged jaguar jail jam jamboree janitor
january jar jargon jasmine jaunt javelin jaw jazz jealous jeans jelly
jeopardy jerk jersey jest jet jewel jeweler jiffy jig jigsaw jingle jitter
job jockey jog join joint joke jolly jolt journal journey jovial joy
joyful jubilant judge judgment judicial jug juice juicy jukebox july jumble
jump jumper junction jungle junior junk junta jurisdiction jury just justice
justify jut juvenile kangaroo keel keen keep keg kennel kept kernel kerosene
ketch kettle key keyboard kick kid kidney kill kiln kilo  kin kind
kindle kindling kindness king kingdom kink kiosk kipper kiss kit kitchen
kite kitten kitty kiwi knack knead knee kneel knelt knew knife knight knit
knob knock knot know knowing known knuckle koala label labor labyrinth lace
lack lacquer ladder laden lady lagoon laid lain lake lamb lame lament lamp
lance land landscape lane language languish lank lap lapse larch large
largely lark larva lash lass last latch late later lathe latitude latter
laugh launch laundry laurel lava lavish law lawn lawsuit layer layman lazy
lead leader leaf league leak lean leap learn lease leash least leather leave
lecture ledger lee leek leer left leg legacy legal legend legible legion
legislate leisure lemon lemonade lend length lens lent leopard leper lesson
let lethal letter lettuce level lever levity levy lewd lexicon liability
liable liar libel liberal liberty library license lick lid lie life lifeline
lifelong lifesaver lift light lighten lighter lighthouse lightly lightning
like likely liken liking lily limb limber limit limousine limp line lineage
linen liner linger lingo lining link lion lip liquid liquor lisp list
listen listing litany liter literal literary literature little liturgy live
lively liven liver livid lizard llama load loaf loan loathe lobby lobster
local locate lock locker locket locomotive lodge loft lofty log logic
logical loin loiter lonely lonesome long longing look lookout loom loop
loose loosen loot lord lore lose loser loss lost lot lotion lottery loud
loudly lounge louse lousy lout love lovely lover loving low lower lowland
lowly loyal loyalty lucid luck lucky luggage lumber lumen lump lunar lunch
lung lunge lurch lure lurk lush lust luster lute luxury lying lymph lynch
lyre lyric macabre machine macho mad madam madden made madly madness maestro
magazine mage magic magician magisterial magnanimous magnet magnificent
magnify magnitude magpie maid mail maim main mainland mainly maintain maize
majestic major majority make maker makeup malady malaria malevolent malice
malicious malign mall mallet malnutrition malt mammal mammoth man manage
mandate mane maneuver mango mangrove mania maniac manifest manipulate
mankind manly manna manner manor mansion mantel manual manufacture manure
manuscript many map maple mar marble march mare margin marine marital
maritime mark marker market marking maroon marriage married marrow marry
marsh marshal martyr marvel mascara mascot mash mask mason masquerade mass
massacre massage massive mast master mastermind masterpiece mat match mate
material maternal math matinee matriarch matrix matter mattress mature
maul mausoleum maximize maximum may maybe mayor maze meadow meal mean
meander meaning means meantime meanwhile measure meat mechanic medal meddle
media median medicate medicine medieval mediocre meditate medium medley
meek meet melancholy mellow melodic melody melon melt member membrane
memento memo memoir memorable memorial memorize memory menace mend mental
mention mentor menu mercantile mercenary merchandise merchant merciful
merciless mercury mercy mere merge merit merry mesh mesmerize message messy
metal metaphor meteor method meticulous metro metropolis mettle mew
mezzanine mice microbe microphone microscope microwave midday middle
midnight midst midway might mighty mild mile mileage milestone milk milky
mill millennium millet million millstone mimic mince mind mine mineral
mingle miniature minimum mink minor mint minus minute miracle mirage mirror
mirth misadventure misbehave miscarriage miscellaneous mischief
mischievous misconception misconduct miser miserable misery misfit
misfortune misgiving mishap misinform misinterpret misjudge mislead
mismanage misnomer misplace misprint misquote misread misrepresent miss
missile missing mission mist mistake mister mistletoe mistreat mistress
mistrust misty misunderstand misuse mite mitigate mitten mix mixture moan
moat mob mobile mobilize mock mockery mode model modem modest modify modular
module mogul moist moisture molar mold mole molecular mollusk molt moment
momentum monarch monastery money mongoose mongrel monitor monk monkey
monogram monolith monologue monopoly monsoon monster montage month monument
mood moody moon moonlight moonlit moonscape moor moose mop moral morale
morality morbid more moreover morning moron morose morph mortal mortar
mortgage mortify mortuary mosaic mosque mosquito moss most motel moth
mother motion motivate motive motor motto mound mount mountain mourn mouse
moustache mouth mouthful movable move movement movie mow mower much mucus
mud muddle muddy muff muffin muffle mug mulberry mulch mule mulish mull
multimedia multiple multiply multitude mum mumble mummy munch mundane
municipal mural murder murk murmur muscle museum mushroom music musical
musician must mustard muster musty mutate mute mutilate mutiny mutter mutual
muzzle myopia myriad myself mysterious mystery mystic myth mythical nab
nail naive naked name namely namesake nap nape napkin nappy narcotic narrate
narrative narrow nasal nasty nation national native nativity natural
naturally nature naughty nausea nautical naval navel navigate navy near
nearby nearly neat neaten nebula necessary necessitate neck necklace
nectar need needle needless needy negate negative neglect negotiate
neighbor neighboring neither nemesis neon nephew nerve nervous nest nestle
net nettle network neural neutral never nevertheless new newcomer newer
newly news newspaper newsworthy next nice nicely niche nick nickname
niece nifty night nightmare nightly nimble nine nineteen ninety ninth
nipple nitrogen noble nobleman nobody nocturnal nod node noise noisy nomad
nominal nominate nominee none nonetheless nonsense nonsensical noodle noon
noose nor norm normal normally north northeast northern northwest nose
nostalgia nostril nosy notable notably note notebook noted nothing notice
notion notorious notwithstanding noun nourish nourishment novel novelty
novice now nowadays nowhere noxious nozzle nuance nuclear nucleus nude
nudge nuisance null numb number numeral numerous nun nurse nursery nursing
nurture nut nutmeg nutrient nutrition nutshell nutty nylon oak oasis oat
oath oatmeal obdurate obedience obedient obey obituary object objection
objective obligate oblige oblique obliterate oblivion oblivious oblong
obnoxious obscure observance observant observation observe obsessed
obsession obsolete obstacle obstinate obstruct obtain obtuse obvious
occasion occasional occupant occupation occupy occur ocean octagon octane
octave october octopus odd oddball oddity odds odious odium odor odyssey
off offal offbeat offence offend offender offense offensive offer offering
office officer official officiate officious offset offshoot offshore
offside offspring often ogle ogre oil oily ointment old olden olive olympic
omelet omen ominous omission omit omnipotent omnivore once oncoming one
oneself ongoing onion online onlooker only onset onslaught onto onus onward
onyx ooze opal opaque open opener opening openly opera operate operation
operative operator opiate opinion opponent opportune oppose opposite
oppress optic optimal optimism optimistic optimum option opulent oracle
orange oration orb orbit orchard orchestra ordain ordeal order orderly
ordinance ordinary ore organ organic organism organization organize orgasm
orgy orient orientation origin original originate ornament ornate orphan
orthodox orthography osmosis osprey ossify ostensible ostentatious ostracize
other others otherwise otter ought ounce our ours ourselves oust out
outage outbreak outburst outcast outcome outcry outdated outdo outdoor
outer outfit outflank outfox outgo outgrow outhouse outing outlandish outlast
outlaw outlet outline outlive outlook outlying outmoded outnumber outpost
outrage outrageous outright outrun outsell outset outshine outside outsider
outskirts outsmart outsource outspoken outstanding outstretch outstrip
outvote outward outweigh outwit oval ovary ovation oven over overall
overboard overbook overcast overcome overcrowd overdo overdue overeat
overexpose overflow overhang overhaul overhead overhear overheat overjoy
overlap overlay overlook overnight overpass overpay overpower overprint
overrate overreach override overripe overrule overrun overshadow overshoot
oversight oversleep overspend overstay overstep overtake overthrow overtime
overture overturn overview overwhelm overwork overwrought ovum owe owl own
owner ownership ox oxide oxidize oxygen oyster ozone pace pacemaker pacer
pacesetter pachyderm pacific pacifier pacify pack package pact paddle
paddock padlock paean pagan page pageant pain painful painless painstaking
paint painter painting pair palace palatial pale palette palm palmist
palpable palpitate palsy pamper pamphlet pan panacea panache pancake pancreas
panda pandemonium panel panic panorama panther panties pantry papal paper
paperback paperwork papyrus par parable parachute parade paradigm paradise
paradox paraffin paragraph parallel paralysis paralyze paramount paramour
parapet paraphrase parasite parasol parcel parch parchment pardon pare
parent parental parenthesis parish parity park parka parking parliament
parlor parody parole paroxysm parquet parrot parry parse parsimony parson
part partial participate particle particular partition partner partnership
party pass passage passenger passion passive passport password past paste
pastel pastor pasture pasty patch patent path pathetic pathos patience
patient patriarchy patrician patriot patrol patron patronage patronize
pattern pause pavement pavilion paw pawn pay payable paycheck payday payee
payment payroll payslip peace peaceful peach peak peal peanut pear pearl
peasant pebble peck peculiar pedal pedantic peddle pedestal pedestrian
pedicure pedigree pediment peel peep peer peerless peeve peg pelican pelt
pen penalize penalty penance pence penchant pencil pendant pending
pendulum penetrate penguin penicillin peninsula penis pennant penny pension
pensive penthouse penultimate people pep pepper perceive percent perception
perch percolate percussion perdition perennial perfect perfection perforate
perform performance perfume perhaps peril perilous period periodic
peripheral periphery perish perjury perk permanent permeate permit
permutation perpendicular perpetrate perpetual perpetuate perplex persecute
persevere persist person personal personality personnel perspective
perspiration perspire persuade pert pertain pertinent perturb peruse
pervade perverse pervert pesky pessimism pessimist pest pester pesticide
pestilence pet petal petition petrify petty petulant pewter phantom phase
phenomenon phial philanthropy philharmonic philosopher philosophy phlegm
phobia phoenix phone phonetic phonograph phony phosphate photo photograph
photographer photography phrase phraseology physical physician physicist
physics physiognomy physiology physique piano pianist pick picket pickle
pickpocket picnic pictorial picture picturesque pie piece pier pierce piety
pig pigeon piggy piglet pigment pile pilgrim pilgrimage pill pillar
pillow pilot pimp pin pinch pine pineapple pinion pink pinnacle pinpoint
pint pioneer pious pipe pipeline piper pipette pique piracy pirate pirouette
piscine piss pistol piston pit pitch pitcher pitfall pith pitiful pitiless
pity pivot pixel pixie pizza placard placate place placement placid plague
plain plaintiff plan plane planet planetary plank plant plantation plaster
plastic plate plateau platform platinum platitude platoon platter plaudit
plausible play player playful playground playhouse playing playmate playoff
plaything playwright plaza plea plead pleasant please pleasing pleasure
pleat pledge plenary plentiful plenty plethora plexus pliers plight plinth
plod plodding plot plow ploy pluck plug plum plumage plumb plume plummet
plump plunder plunge plural plus plush pluto ply pneumatic pneumonia poach
pocket pod podium poem poet poetic poetry poignant point pointed pointer
pointless poise poison poisonous poke poker polar polarity polarize pole
polecat polemic police policeman policy polish polite politeness political
politician politics poll pollen pollinate pollster pollute pollution polo
poltergeist polygamy polygraph polymer polyp pomp pomposity pond ponder
pontiff pontoon pony pooch poodle pool poor poorly pop popcorn pope poplar
poppy popular populate population populous porcelain porch porcupine pore
pork pornography porous porpoise porridge port portable portal portend
porter portfolio porthole portion portly portrait portray pose position
positive possess possession possessive possibility possible possibly post
postage postal postcard poster posthumous postman postmark postmortem
postpone postscript posture pot potato potent potential potion potsherd
potter pottery potty pouch poultice pounce pound pour pout powder power
powerful powerless pox practicable practical practice practitioner praise
prance prank prattle prawn pray prayer preach precarious precaution precede
precedence precedent precept precinct precious precipice precipitate precise
precision preclude precocious preconception precursor predatory predecessor
predicament predicate predict prediction predilection predispose predominant
predominate preeminent preempt preen preexist prefabricate preface prefer
preference preferential prefix pregnancy pregnant prejudice preliminary
prelude premature premeditate premise premium preoccupy prepare prepay
preponderance preposition prepossess preposterous prerequisite prerogative
presage prescribe prescription presence present presentation preservative
preserve preset preside president presidential press pressure pressurize
prestige prestigious presume presumption presumptuous presuppose pretend
pretender pretense pretentious pretext pretty prevail prevalent prevaricate
prevent prevention preview previous prey price prick prickle pride priest
priestess priesthood prim primary primate prime primer primeval primitive
primordial prince princess principal principle print printer printing
prior priority prism prison prisoner pristine privacy private privation
privilege privy prize prizefight probability probable probably probation
probe problem problematic procedure proceed process procession processor
proclaim proclamation proclivity procrastinate procreate procure prod
prodigal prodigious prodigy produce producer product production productive
productivity profane profess profession professional professor proficiency
profile profit profitable profiteer profound profundity profuse profusion
progeny prognosis program programmer programming progress progression
progressive prohibit prohibition project projectile projection projector
proletariat proliferate prolific prologue prolong prominence prominent
promiscuous promise promissory promontory promote promoter promotion prompt
promulgate prone prong pronounce pronunciation proof propaganda propagate
propel propeller propensity proper property prophecy prophesy prophet
prophetic prophylactic propitiate proportion proportional proposal propose
proposition propound proprietary proprietor propriety propulsion prose
prosecute prosecutor proselytize prospect prospective prospectus prosper
prosperity prosperous prostate prostitute prostrate protagonist protect
protection protective protein protest protestant protestation protocol
proton protoplasm prototype protozoan protract protrude protuberance proud
prove proverb provide providence provident provider province provincial
provision provisional provocation provocative provoke provost prow prowl
prowess proximity proxy prudence prudent prudery prudish prune prurient pry
psalm pseudo pseudonym psyche psychiatry psychic psychoanalysis
psychological psychologist psychology psychopath psychosis psychosomatic
psychotherapy pub puberty public publication publicist publicity publicize
publish publisher pucker pudding puddle puerile puff puffin puffy pug
pugilist pugnacious puke pull pullet pulley pulp pulpit pulsate pulse
pulverize puma pumice pummel pump pumpkin pun punch punctual punctuate
puncture pundit pungent punish punishment punitive punk punster punt puny
pupil puppet puppy purchase pure purely purgatory purge purify purist
puritan purity purloin purple purport purpose purposeful purposely purr
purse pursue pursuit push pushcart pushover pushy pusillanimous put putrid
putt putter putty puzzle puzzler pygmy pyjamas pyramid pyre python quack
quackery quadrangle quadrant quadrilateral quadruped quadruple quaff quagmire
quail quaint quake qualification qualified qualify quality qualm quandary
quantitative quantity quantum quarantine quarrel quarrelsome quarry quart
quarter quarterly quartet quarto quartz quash quasi quaver quay queasy queen
queer quell quench querulous query quest question questionnaire queue
quibble quick quicken quickly quicksand quid quiescent quiet quieten quietude
quill quilt quim quinine quintessence quintet quintuple quip quirk quirky
quisling quit quite quiver quiz quizzical quoit quota quotation quote
quotidian quotient rabbet rabbi rabbit rabble rabid raccoon race racecourse
racehorse racetrack racial raciness racing racism racist rack racket
raconteur racy radar radial radiance radiant radiate radiation radiator
radical radio radioactive radiology radium radius raffish raffle raft
rafter rag rage ragged ragout raid raider rail railing raillery railroad
railway raiment rain rainbow raincoat rainfall rainforest rainmaker
rainstorm rainy raise raisin raison rake rakish rally ram ramadan ramble
rambling ramify ramp rampage rampant rampart ramrod ranch rancid rancor
rancorous random range ranger rank rankle ransack ransom rant rapacious
rape rapid rapier rapine rapport rapprochement rapt rapture rare rarefied
rarely rareness rarity rascal rash rasp raspberry rat ratchet rate rather
ratify rating ratio ration rational rationale rationality rationalize
rationing rattle rattlesnake rattling ratty raucous raunchy ravage rave
ravel raven ravenous ravenously raver ravine raving ravish ravishing raw
rawhide rawly rawness ray rayon raze razor razzle reach react reaction
reactionary reactive reactor read readability readable reader readiness
reading readjust readjustment ready reagent real realism realist realistic
reality realization realize realm ream reap reaper reappear rear rearward
reason reasonable reasoning reassemble reassess reassurance reassure rebar
rebate rebel rebellion rebellious rebirth rebound rebuff rebuild rebuke
rebut rebuttal recalcitrant recall recant recap recapitulate recapture
recede receipt receivable receive receiver recent recently receptacle
reception receptionist receptive recess recessed recession recessive
recharge recidivist recipe recipient reciprocal reciprocate recital
recitation recite reciter recklessness reckon reckoning reclaim reclamation
recline  recluse reclusive recognition recognize recoil recollect
recollection recommend recommendation reconcile reconciliation recondite
recondition reconnaissance reconnoiter reconsider reconstruct
reconstruction reconvene record recorder recording recount recoup recourse
recover recovery recreate recreation recriminate recruit 
recruitment rectangle rectangular rectify rectilinear rectitude rector
rectory rectum recumbent recuperate recur recurrence recurrent recycle
redact redden reddish redeem redemption redevelop redirect rediscover
redistribute redo redoubtable redound redraw redress reduce reduction
redundancy redundant reed reedy reef reek reel reenact reenter reentry reeve
ref refer referee reference referendum referral refine refinement refinery
reflect reflection reflective reflector reflex reflexive reform
reformation reformer refract refractory refrain refresh refreshing
refreshment refrigerant refrigerate refrigerator refuge refugee refund
refurbish refusal refuse refute regain regal regale regalia regard
regardless regatta regency regenerate regeneration regent reggae regime
regimen regiment region regional register registrant registration registry
regress regression regret regretful regrettable regular regularity
regularize regulate regulation regulator regurgitate rehabilitate
rehabilitation rehearsal rehearse reheat reign reigning reimburse
reimbursement rein reincarnate reincarnation reindeer reinforce
reinforcement reinstate reinstatement reinsure reinterpret reinvent
reiterate reiteration reject rejection rejoice rejoicing rejoin rejoinder
rejuvenate rejuvenation rekindle relapse relate relation relationship
relative relativity relax relaxation relaxed relaxin relay release
relegation relentless relevance relevant reliability reliable reliance
reliant relic relief relieve relieved religion religious religiosity
relinquish relish relocate relocation reluctant reluctantly rely remade
remain remainder remaining remains remake remark remarkable remarkableness
remarks remedy remember remembrance remind reminder reminisce reminiscence
reminiscent remiss remission remit remittance remnant remodel remonstrance
remonstrate remorse remorseful remote remotely remoteness removable removal
remove remunerate remuneration renaissance renal render rendering rendezvous
rendition renegade renegotiate renew renewal renounce renouncement renovate
renovation renown renowned rent rental renter renunciation reopen reopening
reorder reorganization reorganize repack repair reparable reparation
repartee repast repay repayment repeal repeat repeater repeating repel
repellent repent repentance repentant repercussion repertoire repertory
repetition repetitive replace replacement replay replenish replete replica
replicate reply report reportage reported reporter repose repository
repossess reprehend reprehensible represent representation representative
repress repression repressive reprieve reprimand reprint reprisal reproach
reproachful reprobate reproduce reproduction reproductive reproof reprove
reptile reptilian republic republican repudiate repudiation repugnance
repugnant repulse repulsion repulsive reputable reputation repute reputed
request require requirement requisite requisition requite reread reroute
rerun reschedule rescind rescue researcher resemblance resemble resent
resentful resentment reservation reserve reserved reservist reservoir reset
resettle resettlement reshuffle reside residence resident residential
residual residue resign resignation resilient resilience resin resinous
resist resistance resistant resister resistivity resolute resolution resolve
resonance resonant resonate resort resound resource resourceful respect
respectable respectful respective respectively respiration respirator
respiratory respire respite resplendent respond respondent response
responsibility responsible responsive rest restart restaurant restate
restatement restful restitution restive restiveness restless restlessness
restock restoration restorative restore restrain restraint restrict
restriction restrictive restructure restructuring result resultant resume
resumption resurface resurgence resurgent resurrect resurrection resuscitate
resuscitation retail retailer retain retainer retaliate retaliation retard
retardation retarded retch retention retentive rethink reticence reticent
reticulate reticule retina retinue retire retiree retirement retiring
retort retrace retract retraction retractile retreat retrench retrenchment
retrial retribution retributive retrieval retrieve retriever retroactive
retrograde retrogress retrogression retrogressive retrospect retrospective
retry return returnee reunion reunite reunited revamp reveal revelation
revel reveler revelry revenge revenue reverberate reverberation revere
reverence reverend reverent reverential reverie reversal reverse
reversibility reversible reversion revert review reviewer revise revision
revisionism revival revive revivify revocable revocation revoke revolt
revolting revolution revolutionary revolutionize revolve revolver reward
rewarding rewind rewire reword rework rewrite rewriting rhapsodize rhapsody
rhetoric rhetorical rheumatism rheumatic rhinestone rhinoceros rhododendron
rhombus rhonchus rhubarb rhyme rhymester rhythm rhythmic rib ribald
ribaldry ribbed ribbon ribcage riboflavin ribose ribosome  
rice rich richness rick rickety rickshaw ricochet rid riddance ridden riddle
riddler riddling ride rider ridge ridicule ridiculous ridiculously riding
rife riffle riffraff rifle rifleman rifling rift rig rigging right
rightful rightfully rightist rightly rightness righto rights rigid rigidity
rigidly rigor rigorous rigorously rigour rigout urge urgent urgently urine
urn urban urchin urinate usher utensil utility utmost utter utterance usurp
usable usage eye eyeball eyebrow eyelash eyelid eyesight eyewitness eyeful
etch etcher etched etches eternal eternally ethic ethical ethics ethnic
ethos etiquette etude llama llano ooze oodles oolong tzar tsar rhythm
rhythmic rye cinder dolphin indigo juniper tundra umpire willow yonder canyon
cabinet orchid quiver delta harbour lantern compass orchard zephyr desert
island journey igloo inkwell islet ivory
day country government fact business service car city community information
art research boy teacher education computer website banana chocolate sunshine
birthday weekend bedroom bathroom flower turtle butterfly dragon wizard
waterfall people time way man thing woman life child world school state
family student group problem hand part place case week company system
program question work number night point home water room mother area money
story month lot right study book eye job word issue side kind head house
friend father power hour game line end member law name team minute idea
body back parent face level office door health person war history party
result change morning reason girl moment force love human nature phone
music market video photo camera coffee pizza elephant giraffe kangaroo
library mountain ocean rainbow winter summer spring autumn holiday evening
kitchen window tree bird fish cat dog horse monkey tiger lion bear wolf
fox rabbit knight pirate treasure beach jungle volcano adventure moonlight
starlight fireworks snowflake thunderstorm lightning rainbow unicorn mermaid
castle kingdom princess prince queen crown jewel diamond emerald ruby
sapphire crystal golden silver copper bronze iron steel wooden plastic
glass paper cotton leather silk wool velvet satin linen denim
typhoon tycoon typical type typo tyrant tyre tyke typing typist
umbrella umbilical umbra umlaut umpire umpteen ultra ultimate ulcer ulna
ulterior ultrasound ululate eel eerie eery nylon nymph nyala
cycle cyber cyclone cylinder cymbal cynic cypress cyberspace ice icon icy
icicle icing iconoclast llama llano owl owner owing owlet owlish zebra zen
zero zeal zest zenith zealot zenana apex apricot apathy apollo apparition
item itch itinerary italic itchy epoch epic epidermis epilogue epiphany
dye dyer dying dynamo dynamic dynasty dynamite dyslexia gym gypsy gyrate
gyroscope gymnasium gypsum okapi okay okra akimbo aardvark aerial aeroplane
azure azimuth ozone ewe ewer aorta eon iodine ion oyster
avocado avid avenue average avocadoes even event ever evening evidence
ivy ivory over oven oval ovation upon upper upset uproar uphold upstairs
ebony ebb ibex obey object obtain obvious occasion occupy occur ocean
octopus odd offer office often ogle ogre ohm oink oil ointment old olive
omen omit once one onion only open opera opinion opponent opportunity
option orange orbit orchard order organ origin other otter ounce outcome
outdoor outline output outside oval oven over owl own oxide oxygen oxen
axe axis axiom axle exit extra exam example exile exist expand expect
expert explain explode explore export expose express extend extinct
extraordinary eye eyeball eyebrow eyelid eyesight eyewitness
ghost ghetto ghostly ghoul rhythm rhubarb rhyme rhymester rhythmic
lyric lynx lymph lyricist myth mystery myrtle mythology pyramid python
pyjamas pajamas symbol system symptom synonym syndrome byline bygone bye
hymn hyphen hybrid hygiene xylem xylophone xenon xeric
gnome gnaw gnat gnu mnemonic knee kneel knife knight knock knot know
psychology psychic psychiatry psalm pseudo tsunami tsar tzar
eager eagle ear early earn earth ease easily east easy eat echo ecology
economy edge edit editor educate eel effort egg ego eight either elbow
elder elect elegant elephant elevator elite else email embark emerge
emotion empire employ empty enable enact encounter end enemy energy
engine enjoy enormous enough ensure enter entire entry envelope episode
equal equip era erase erect error escape essay essential establish estate
estimate ethics ethnic ethos etiquette etude evacuate evaluate even event
every evidence evil evoke evolve exact exam exceed exchange excite excuse
execute exercise exhibit exile exist expand expect expense expert explain
explode explore export expose express extend extra eye fabric face fact
factory fade fail fair faith fall false fame family famous fancy farm
fashion fast fate father fault favour favorite fear feather feature
february federal fee feed feel fellow fence festival fetch fever few
fiction field fierce figure file fill film final finance find fine finger
finish fire firm first fish fit fitness fix flag flame flash flat flavour
flee fleet flesh flight float flood floor flour flow fluent fly focus fog
fold folk follow food fool foot force forest forget fork form formal former
fortune forward foster found fountain fox fraction frame free freeze frequent
fresh friend frog from front frost fruit fuel full fun function fund funny
furniture further future gadget gain galaxy gallery game gap garage garden
garlic garment gas gate gather gaze gear gem gender general genius gentle
genuine gesture ghost giant gift giggle ginger giraffe girl give glad
glance glare glass glide glimpse globe glory glove glow glue goal goat
goblet god gold golf good goose gorgeous gossip govern grab grace grade
grain grand grant grape graph grasp grass grateful grave gravity great
green greet grief grin grip grocery ground group grow growth guard guess
guest guide guilty guitar gun habit habitat hail hair half hall hand handle
hang happen happy harbour hard harm harvest hat hate have hazard head heal
health heart heat heaven heavy heel height helicopter hell hello helmet
help hence herb hero hesitate hidden high highway hill hint hip hire
history hit hobby hockey hold hole holiday hollow home honest honey honour
hook hope horizon horn horrible horse hospital host hotel hour house hover
huge human humour hunt hurry hurt husband ice icon idea ideal identify
idle igloo ignore ill image imagine immense immune impact import impose
impress improve impulse inch include income increase index indicate indoor
industry infant inform ingredient initial injure inner innocent input insect
inside insist inspect inspire install instant instead instrument insure
intact integer intend intense interact interest internal international
internet interpret interrupt interval interview introduce invent invest
invite involve iron island issue item ivory jacket jaguar jail jam january
jazz jealous jeans jelly jewel job join joint joke journal journey joy
judge juice jump jungle junior junk just kangaroo keen keep kettle key
kick kid kidney kind kingdom kiss kit kitchen knee knife knock know koala
label labour lack ladder lady lake lamp land landscape lane language lap
large laser last late laugh laundry lava law lawn lawsuit layer lazy lead
leaf league lean learn leather leave lecture left leg legal legend leisure
lemon lend length lens lesson letter level liberty library licence license
lid life lift light lightning like limb limit line linen link lion liquid
list listen little live lizard load loan lobster local locate lock log
lonely long look loose lord lose loss loud lounge love loyal luck luggage
lumber lunar lunch luxury lyric machine magic magnet mail main maintain
major make mammal manage manner mansion manual maple marble march margin
marine mark market marriage mask mass master match material math matter
maximum maybe meadow meal mean measure meat mechanism medal media melody
melt member memory mental mention menu mercy mere merge merit merry metal
method middle midnight might mild mile milk mill mind mine minimum minor
mint minute miracle mirror miss mission mistake mix mobile model modern
modest moisture moment monitor monkey monster month mood moon moral more
morning mosquito mother motion motor mount mouse mouth move movie much
mud muscle museum mushroom music must mutual mystery myth nail naked name
narrow nasty nation native natural nature near neat necessary neck need
negative neglect negotiate neighbour neither nephew nerve nest net network
neutral never new news next nice night noble nobody nod noise nomination
none noodle normal north nose notable note nothing notice notion novel
now nuclear number nurse nut oak obey object obscure observe obtain
obvious occasion ocean october octopus odd offer office often oil okay
old olive olympic omen omit once onion online only open opera opinion
opponent opportunity oppose option orange orbit orchard order ordinary
organ origin original other otter ought ounce outcome outdoor outer outline
output outside oven over overcome owe owl own owner oxygen oyster pace
pack package page pain paint pair palace palm panda panel panic paper
parade parent park part partner party pass passage passenger passion past
patch path patience patient patrol pattern pause pay peace peach peak peanut
pearl peasant pedal peel peer pen pencil people pepper perfect perform
perfume perhaps period permanent permit person pet phase phone photo phrase
piano pick picnic picture piece pig pigeon pile pilot pine pink pioneer
pipe pirate pitch pizza place plain plan plane planet plant plastic plate
play please pleasure plenty plot plus pocket poem poet point poison polar
pole police policy polish polite poll pond pony pool poor popular portion
pose position possess possible post pot potato potential pound pour powder
power praise pray precise predict prefer prepare present president press
pressure pretend pretty prevent price pride priest primary prince princess
principal print prior prison private prize problem process produce product
profession professor profile profit program progress project promise proof
proper property proposal prospect protect proud prove provide public pudding
pull pulse pumpkin pupil purchase pure purpose pursue push puzzle pyramid
quality quantum quarter queen question quick quiet quit quite quiz quote
rabbit raccoon race radar radio rail rain raise rally ramp ranch random
range rank rapid rare rate rather ratio raven raw reach react read ready
real reason rebel recall receive recent recipe record recycle reduce refer
reflect reform refuse region register regret regular reject relax release
relief rely remain remark remember remind remote remove rent repair repeat
replace reply report represent republic request rescue research resemble
reserve resist resort resource respect respond responsible rest restaurant
restore restrict result resume retail retain retire return reunion reveal
revenge revenue review reward rhinoceros rhythm rib rice rich rid ride
ridge rifle right rigid ring riot ripple rise risk rival river road roar
roast robot rock rocket rogue role roll roof rookie room root rope rose
rough round route royal rub rude rug rule run rural rush rust ruthless
sacred sad saddle safe sail salad salary sale salmon salon salt same sample
sand sandwich sapphire sarcasm satellite satisfy sauce save scale scan
scare scatter scene schedule school science scissors score scout scrap
scratch screen script sculpt sea search season seat secret section secure
seed seek seem segment select self sell semester send senior sense sentence
separate sequence series serious serve session set settle seven severe
sew shade shadow shaft shake shallow shame shape share shark sharp shave
sheep sheet shelf shell sheriff shield shift shine ship shirt shock shoe
shoot shop shore short shot should shoulder shout show shower shrimp shut
shy sick side sigh sight sign signal silence silk silly silver similar
simple sin sing single sink sir sister sit site situation six size sketch
ski skill skin skirt sky slave sleep slice slide slight slim slip slope
slow small smart smile smoke smooth snake snap snow soap soccer social
sock sofa soft software soil solar soldier solid solution solve some son
song soon sophisticated sorry sort soul sound soup source south space spare
spark speak special species speech speed spell spend sphere spill spin
spirit split spoil sponsor spoon sport spot spring square squeeze stability
stable staff stage stain stair stake stamp stand star stare start state
statement station statue stay steady steak steal steam steel steep steer
stem step stick still sting stock stomach stone stop store storm story
stove straight strain strange strategy stream street strength stress stretch
strict strike string strip stroke strong structure struggle student studio
study stuff style subject submit suburb succeed such sudden suffer sugar
suggest suit summer summit super supply support supreme sure surface
surprise surround survey survive suspect sustain swallow swear sweat sweep
sweet swift swim swing switch symbol symptom system table tackle tail take
tale talent talk tall tank tape target task taste tattoo taxi tea teach
team tear technical technique technology teen telephone telescope tell
temperature temple tempo tempt ten tennis tension tent term terrible test
text thank theatre their theme theory therapy therefore thick thief thin
thing think third thirst thirty thorough thought thousand threat three
thrill throat through throw thumb thunder ticket tide tiger tight tile
till timber time tiny tip tired tissue title toast today toddler toe
together toilet token tomato tomorrow tone tongue tonight tool tooth top
topic torch tornado tortoise toss total touch tough tour toward towel
tower town toy trace track trade tradition traffic trail train transfer
transform translate transport trap travel tray treasure treat tree trend
trial tribe trick trigger trim trip triumph troop trouble truck true truly
trunk trust truth try tube tuna tune tunnel turkey turn turtle tutor
twelve twenty twice twin twist two type typical ugly ultimate umbrella
unable unaware uncle uncover under undergo uniform union unique unit
united universe unknown unlock until unusual update upgrade upon upper
upset urban urge usage use used useful usual utility utmost utter vacant
vacuum vague valley valuable value vanish vapour variety various vary
vast vegetable vehicle velvet vendor venture verb verdict version very
vessel veteran via vibrate victim victory video view village vintage
violin virtual virus visible vision visit visual vital vivid vocal voice
volcano volume vote voyage wage waist wait wake walk wall wander want
war warm warn wash waste watch water wave way weak wealth weapon wear
weather weave web wedding weekend weekly weigh weird welcome welfare well
west wet whale what wheat wheel when where whisper white who whole whose
why wicked wide widow wife wild will win wind window wine wing winner
winter wipe wire wisdom wise wish witch with withdraw witness wolf woman
wonder wood wool word work world worry worth would wound wrap wreck
wrist write wrong yard yarn year yell yellow yesterday yet yield yoga
yoghurt yolk young youth zebra zenith zero zone zoo zoom
gemstone gemstones isle islet island islander isolate isolated isolation
isobar isotope isometric isthmus issue issued issuer issuers
`;

/** Every dictionary word, uppercase, de-duplicated (the packed list above
 *  intentionally overlaps: common words, tricky-prefix words and themed
 *  words were added in layers, and each word should count only once). */
export const WORDS = [...new Set(PACKED.split(/\s+/).filter(Boolean).map((w) => w.toUpperCase()))];

/** Fast membership test for validation. */
export const WORD_SET = new Set(WORDS);

/** Words grouped by their first two letters, for hints and coverage checks. */
const BY_PREFIX = new Map();
const BY_LETTER = new Map();
for (const word of WORDS) {
  const key = word.slice(0, 2);
  if (!BY_PREFIX.has(key)) BY_PREFIX.set(key, []);
  BY_PREFIX.get(key).push(word);
  const letter = word[0];
  if (!BY_LETTER.has(letter)) BY_LETTER.set(letter, []);
  BY_LETTER.get(letter).push(word);
}

/** All dictionary words beginning with a two-letter prefix. */
export function wordsStartingWith(prefix) {
  return BY_PREFIX.get(prefix.toUpperCase()) ?? [];
}

/** All dictionary words beginning with one letter (Rescue Echoes). */
export function wordsStartingWithLetter(letter) {
  return BY_LETTER.get(letter.toUpperCase()) ?? [];
}

/**
 * Opening words for a chain: each ends in letters with plenty of continuations,
 * so a fresh game never starts in a dead end.
 */
export const STARTERS = [
  'PLANET', 'GARDEN', 'SILVER', 'HARBOR', 'MEADOW', 'LETTER', 'CABINET',
  'VELVET', 'ORCHID', 'THUNDER', 'MARBLE', 'CANDLE', 'RIVER', 'CASTLE',
  'ANCHOR', 'BASKET', 'CINDER', 'DOLPHIN', 'EMBER', 'FALCON', 'GLACIER',
  'INDIGO', 'JUNIPER', 'KETTLE', 'LAGOON', 'MAGNET', 'NECTAR', 'OCTOPUS',
  'PENGUIN', 'QUIVER', 'RIDGE', 'SADDLE', 'TUNDRA', 'UMPIRE', 'VOYAGE',
  'WILLOW', 'YONDER', 'ZEBRA', 'BRIDGE', 'CANYON', 'DELTA', 'ENGINE',
  'FOREST', 'GOBLET', 'HORIZON', 'IRIS', 'JOURNAL', 'KINDLE',
];

