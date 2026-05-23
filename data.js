// ===== FLASHCARDS DATA =====
const flashcardsData = [

// Politiska ideologier
{front: "Vad beslutades vid Wienkongressen 1815?", back: "Att aterstalla den gamla ordningen i Europa efter franska revolutionen och Napoleonkrigen. Man ville att de traditionella makthavarnas auktoritet skulle besta.", category: "ideologier"},
{front: "Vilka tre politiska ideologier vaxte fram under 1800-talet?", back: "Liberalism, konservatism och socialism. De uttryckte olika satt att forhalla sig till forandringarna fran franska och industriella revolutionen.", category: "ideologier"},
{front: "Vad betyder ordet 'liberalism'?", back: "Kommer fran latinets 'liber' som betyder fri. Ideologin betonar individens frihet, yttrandefrihet och ratt att fatta egna beslut.", category: "ideologier"},
{front: "Vilka stodde liberalismen?", back: "Den nya medelklassen av affärsmän, akademiker och tjänstemän som missgynnades i det gamla ståndssamhället.", category: "ideologier"},
{front: "Vad ansag liberalerna om rosträtt?", back: "De ville att riksdagen skulle ha makten, inte kungen. Men fa gick sa langt att de kravde allman rostratt - man ansag att fattiga och kvinnor kunde fatta oförnuftiga beslut.", category: "ideologier"},

{front: "Vem var Adam Smith och vad ansag han?", back: "Brittisk nationalekonom som i 'Nationernas vålstånd' (1776) kritiserade statliga regleringar som tullar och skråsystem. Förordade fri konkurrens - 'den osynliga handen' skulle leda till vålstånd.", category: "ideologier"},
{front: "Vad menade Adam Smith med 'den osynliga handen'?", back: "Att vars och ens strävan efter vinst, genom fri konkurrens på marknaden, som genom en osynlig hand skulle leda till ökad rikedom för hela samhället.", category: "ideologier"},
{front: "Vem grundlade det konservativa tänkandet?", back: "Edmund Burke genom sin bok 'Tankar om revolutionen i Frankrike' (1790).", category: "ideologier"},
{front: "Vad ansag konservativa om samhällsföräandring?", back: "Man bör se samhället som en planta som långsamt måste mogna. Snabba förändringar är farliga. Man måste värna traditionen och låta det nya smälta in i det gamla.", category: "ideologier"},
{front: "Hur sag konservativa på samhället?", back: "Som en familj där alla har sin bestämda plats. Barnet lyder fadern, fadern ansvarar för barnet. Kungen, adeln och kyrkan hade 'faderns' roll.", category: "ideologier"},

{front: "Vilka stodde konservatismen?", back: "Det gamla samhällets makthavare: kung, adel och kyrka.", category: "ideologier"},
{front: "Vad ansag socialisterna?", back: "De sag sig som företrädare för arbetarklassen. Verklig frihet kräver jämlikhet - skillnaden mellan rik och fattig måste försvinna. Målet var gemensamt ägande av jord, maskiner och fabriker.", category: "ideologier"},
{front: "Vilka skrev det Kommunistiska manifestet (1848)?", back: "Karl Marx och Friedrich Engels. De presenterade sin teori om att kampen mellan kapitalister och arbetare skulle leda till revolution.", category: "ideologier"},
{front: "Vad ar socialliberalism?", back: "En strömning inom liberalismen som tog intryck av socialisternas kritik. Man ansåg att staten måste ingripa så att starka inte utnyttjar svaga, och att sociala reformer behövs för jämlika möjligheter.", category: "ideologier"},
{front: "Vad ar socialdemokrati?", back: "Socialister som ansåg att en våldsam revolution kunde undvikas genom fredliga överenskommelser och demokratiska reformer.", category: "ideologier"},
{front: "Vad ar socialkonservatism?", back: "En konservativ inriktning som ville lindra nöden i industrisamhället genom sociala reformer, men utan att rubba de etablerade maktförhållandena. Man ville hindra socialismens spridning.", category: "ideologier"},
{front: "Vad hade liberaler och konservativa gemensamt?", back: "Båda försvarade den privata äganderätten mot socialisternas krav på gemensamt ägande.", category: "ideologier"},
{front: "Vad hade liberaler och socialister gemensamt?", back: "Båda var mot det gamla ståndssamhället där en liten grupp med särskilda privilegier bestämde.", category: "ideologier"},

// Nationalism
{front: "Vad ar nationalism?", back: "Tanken att varje nation (folkgrupp med gemensamt språk, historia och kultur) borde ha rätten att bilda en egen stat - en nationalstat.", category: "nationalism"},
{front: "Hur spred sig nationalismen?", back: "Genom två huvudvägar: 1) Folk i mångkulturella välden ville bryta sig fria. 2) Folk som levde splittrade i olika riken ville slå sig samman.", category: "nationalism"},
{front: "Ge exempel på mångkulturella välden", back: "Kejsarriket Österrike (tyskar, tjecker, ungrare, polacker m.fl.), Tsarens Ryssland och det Osmanska riket.", category: "nationalism"},
{front: "Vem var Giuseppe Garibaldi?", back: "Italiensk nationshjälte som med sina 'rödskjortor' erövrade Neapel 1860 och bidrog till Italiens enande.", category: "nationalism"},
{front: "Hur enades Italien?", back: "På 1860-talet genom att kungariket Sardinien-Piemonte lade under sig halvön genom krig, diplomati och med stöd av Garibaldi och hans rödskjortor.", category: "nationalism"},
{front: "Vem var Otto von Bismarck?", back: "Preussens rikskansler, konservativ politiker med adlig bakgrund. Använde nationalism som verktyg för att ena Tyskland ovanifrån genom 'järn och blod'.", category: "nationalism"},
{front: "Hur enades Tyskland?", back: "Genom tre snabba krig 1864-1871 under Bismarcks ledning: mot Danmark, Österrike och Frankrike. 1871 utropades kejsardömet vid ceremoni i Versailles.", category: "nationalism"},

{front: "Vad var panslavismen?", back: "En rörelse som ville samla alla slaviska folk (ryssar, serber, polacker m.fl.).", category: "nationalism"},
{front: "Vad var skandinavismen?", back: "En rörelse som ville ena de nordiska länderna.", category: "nationalism"},
{front: "Hur anvandes folkskolan for nationalism?", back: "Barnen fick lära sig att de var danskar, svenskar eller fransmän, läsa om hjältar i landets historia, och lära sig om det egna landets geografi och litteratur.", category: "nationalism"},
{front: "Vad var den 'amerikanska drömmen'?", back: "Tron på USA som frihetens och möjligheternas land - där alla hade chansen att lyckas oavsett bakgrund.", category: "nationalism"},
{front: "Vad hande med ursprungsbefolkningen i USA?", back: "De tvingades bort från sina marker, in i reservat (ofta fattiga ökenområden). Hela kulturer med språk och traditioner slogs i spillror.", category: "nationalism"},
{front: "Vad orsakade amerikanska inbordeskriget (1861-1865)?", back: "Spänningar mellan nord (industri, mot slaveri, ville ha tullar) och syd (plantager, slaveri, ville ha frihandel). Lincoln valdes 1860 och sydstater bröt sig ur.", category: "nationalism"},
{front: "Vad blev resultatet av amerikanska inbordeskriget?", back: "Nordstaterna vann 1865. Slaveriet förbjöds. Men frigivna slavar fick ingen jord, levde som daglönare under rasförtryck i ytterligare 100 år till 1960-talet.", category: "nationalism"},

// Sverige
{front: "Hur sag Sverige ut i borjan av 1800-talet?", back: "Ett bondeland med små städer. De flesta bodde på landsbygden. Ett ståndssamhälle med adel, präster, borgare och bönder med olika rättigheter.", category: "sverige"},
{front: "Vad hande 1809 i Sverige?", back: "Sverige förlorade Finland till Ryssland. Kung Gustav IV avsattes. Ny regeringsform antogs. Adelns privilegier minskades.", category: "sverige"},
{front: "Vem var Karl XIV Johan?", back: "Jean Baptiste Bernadotte, en general i Napoleons armé som blev Sveriges kung. Trots sin bakgrund i revolutionens Frankrike förde han konservativ politik.", category: "sverige"},
{front: "Vad var skiftet (enskifte/laga skifte)?", back: "Jordreformer (1803/1827) där byns mark omfördelades så varje gård fick sin mark samlad i ett stycke. De gamla byarna upplöstes och ensamgårdar uppstod.", category: "sverige"},
{front: "Vilka jordbruksforbattringar skedde?", back: "Redskap i järn istället för trä, nya foderväxter (klöver, timotej), potatis slog igenom, skiftet samlade markerna. Sverige gick från import till export av spannmål.", category: "sverige"},
{front: "Hur fördubblades Sveriges befolkning 1800-1870?", back: "Från 2,3 till 4,2 miljoner. Orsaker: fred, bättre hälsa, bättre mat. Särskilt grupper utan egen gård (torpare, statare, backstugusittare) växte.", category: "sverige"},
{front: "Vad var torpare, statare och backstugusittare?", back: "Torpare: arrenderade jord, betalade med dagsverken. Statare: årsanställda på jordbruk, fick lön i natura. Backstugusittare: bodde på annans mark, lägst status.", category: "sverige"},

{front: "Vad var hemindustri?", back: "Tillverkning i hemmet som komplement till jordbruk. T.ex. textilslöjd i Sjuhäradsbygden, ståltråd i Gnosjö, moraklockor vid Siljan.", category: "sverige"},
{front: "Vad var Bergslagen kand for?", back: "Järntillverkning sedan medeltiden - Sveriges främsta exportnäring. Byggde på skog (träkol) och malm. Stångjärn exporterades via Stockholm och Göteborg.", category: "sverige"},
{front: "Vad hande med jarnindustrin under industriella revolutionen?", back: "England lärde sig göra järn med stenkol istället för träkol, så Sverige förlorade sin konkurrensfördel. Istället växte efterfrågan på svenska trävaror.", category: "sverige"},
{front: "Nar oppnades forsta jarnvagen i Sverige?", back: "1854 beslöt riksdagen om stambanor. Linjen Göteborg-Stockholm stod klar 1862. Järnvägen bröt bygdernas isolering och var avgörande för industrin.", category: "sverige"},
{front: "Vad var det liberala genombrottet i Sverige?", back: "Från 1840-talet: folkskolan (1842), näringsfrihet (1847/1864), konventikelplakatet avskaffades (1858), riksdagsreform (1865).", category: "sverige"},
{front: "Vad innebar folkskolereformen 1842?", back: "Varje församling skulle ha en skola för alla barn 7-13 år. Syftet: stärka individen, utveckla näringslivet, uppfostra de fattiga rätt.", category: "sverige"},
{front: "Vad innebar naringsfrihet 1864?", back: "Alla svenskar, män och kvinnor, fick samma rätt att driva företag. Skråtvånget avskaffades. Borgarståndets privilegier försvann i praktiken.", category: "sverige"},

{front: "Vad innebar riksdagsreformen 1865?", back: "Ståndsriksdagen ersattes av tvåkammarriksdag. Första kammaren: rika fick fler röster. Andra kammaren: alla män med viss inkomst/egendom fick en röst. Bara 25% av männen fick rösta.", category: "sverige"},
{front: "Vem var Louis de Geer?", back: "Försiktig liberal adelsman som var statsminister när riksdagsreformen 1865 drevs igenom.", category: "sverige"},
{front: "Vad var Sveriges industriella genombrott?", back: "På 1890-talet: modernisering av malm/skogsindustri + nya 'snilleindustrier' baserade på svenska uppfinningar (LM Ericsson m.fl.).", category: "sverige"},
{front: "Vad var Thomasprocessen?", back: "Ny metod att framställa smidbart stål från fosforhaltig järnmalm, vilket det fanns gott om i Lappland och Dalarna. Malmexporten mångdubblades.", category: "sverige"},
{front: "Vilka var de tre stora folkrorelserna i Sverige?", back: "1) Frikyrkorna (efter 1858), 2) Nykterhetsrörelsen, 3) Arbetarrörelsen (från 1890-talet). De hade sammanlagt en halv miljon medlemmar kring 1900.", category: "sverige"},
{front: "Vad var LM Ericsson?", back: "Lars Magnus Ericsson startade 1876 en verkstad för telegrafapparater. Utvecklade första handmikrofonen 1884. Blev stor exportkoncern inom telefoni.", category: "sverige"},

// Kvinnor & jämställdhet
{front: "Hur var kvinnans ställning fore 1800-talet?", back: "Omyndig med förmyndare (far eller man). Kunde inte köpa/sälja jord, skriva kontrakt eller låna pengar utan tillstånd. Fick inte välja make själv.", category: "kvinnor"},
{front: "Vad var hemgift?", back: "Jord, djur, pengar eller redskap som kvinnans familj överlämnade till paret vid vigseln. Viktigt startkapital - utan tillräcklig hemgift var det svårt att bli gift.", category: "kvinnor"},
{front: "Vad innebar 'hemmets ängel'?", back: "Medel/överklassideal där kvinnans uppgift var att vara hemmets känslomässiga centrum och moraliska förebild, medan mannen verkade i den yttre världen.", category: "kvinnor"},
{front: "Vilka reformer forbattrade kvinnors ställning under 1800-talet?", back: "1845: lika arvsrätt. 1860-tal: ogifta kvinnor myndiga + kommunal rösträtt. 1870-tal: gifta kvinnor fick förfoga över egen inkomst.", category: "kvinnor"},
{front: "Vad handlar Ibsens 'Ett dockhem' om?", back: "En kvinna (Nora) i borgerligt äktenskap som upplever sig som en docka. Hon bryter sig loss och lämnar man och barn. Premiär 1879, väckte enorm debatt.", category: "kvinnor"},
{front: "Vem var Sophie Adlersparre?", back: "Drivande kraft bakom Föreningen för gift kvinnas äganderätt (1873) - Sveriges första feministiska organisation.", category: "kvinnor"},
{front: "Nar fick kvinnor full rostratt i Sverige?", back: "1919 (beslutet). 1921 tillämpades det första gången. Gifta kvinnor blev myndiga 1919 (i nya äktenskap).", category: "kvinnor"},
{front: "Vad var enforsorjaridealet?", back: "Att kvinnan skulle försörjas av mannen så hon kunde ägna sig åt hem och barn. Präglade förhållandena fram till andra halvan av 1900-talet.", category: "kvinnor"},
{front: "Vem var Elfrida Andree?", back: "Sveriges första kvinnliga organist (1862) och telegrafist (1864). Kämpade envetet mot förbud för kvinnor i statliga tjänster. Blev även framstående kompositör.", category: "kvinnor"},

// Minoriteter
{front: "Vilka ar Sveriges nationella minoriteter?", back: "Samer, tornedalingar, sverigefinnar, romer och judar. Erkändes officiellt 1999 genom Europarådets konvention.", category: "minoriteter"},
{front: "Vad var Judereglementet 1782?", back: "Lag som begränsade judars rättigheter: fick bara bo i Stockholm, Göteborg, Norrköping. Fick inte gifta sig med svenskar eller konkurrera med skråhantverket.", category: "minoriteter"},
{front: "Vad var den svenska judeemancipationen?", back: "1838-1870 avskaffades lagarna som gjort judar till andra klassens medborgare. De fick bosätta sig var de ville, gifta sig fritt och delta i val.", category: "minoriteter"},
{front: "Vilka var ostjudarna?", back: "Judar från polska områden i Ryssland som talade jiddisch, kom till Sverige efter 1864. Ofta fattiga gårdfarihandlare, ortodox tro. Skiljde sig från de gamla reformjudarna.", category: "minoriteter"},
{front: "Vilka ar tornedalingarna?", back: "Finsktalande befolkning i östra Norrbotten som bott där sedan urminnes tid. Deras språk kallas meänkieli.", category: "minoriteter"},
{front: "Vad var forsvenskningspolitiken?", back: "Ca 1860-1960 förbjöds meänkieli i skolan (också på rasterna) i Tornedalen. Svenska blev enda tillåtna undervisningsspråk. Liknande politik mot samerna.", category: "minoriteter"},
{front: "Vilka ar romerna i Sverige?", back: "Resande (sedan 1512, talare av svensk romani) och kalderash (kom sent 1800-tal från Rumänien). Båda grupperna har utsatts för svår diskriminering.", category: "minoriteter"},

{front: "Hur behandlades romerna i Sverige?", back: "Hindrades från försörjning, bostad, skola och att skaffa barn (sterilisering). 1914 förbjöds romer att resa in. Barn kunde omhändertas. Vitbok 2014 dokumenterade övergreppen.", category: "minoriteter"},
{front: "Vad var 'lapp ska va lapp'-politiken?", back: "Att samerna rasmässigt bara lämpade sig för renskötsel. Man hindrade dem att bli bofasta, ge barnen bra utbildning, eller ta till sig svenska seder. Gällde ca 1895-1930-tal.", category: "minoriteter"},
{front: "Vad hande med samernas marker?", back: "Svenska nybyggare tog mark, äganderätten urholkades. 1919 förlorades sommarbeten i Norge, familjer tvångsförflyttades söderut. Konflikter och språkförlust följde.", category: "minoriteter"},
{front: "Vad ar steriliseringslagarna?", back: "Gällde 1934-1975. Skulle hindra personer med 'oönskade egenskaper' att få barn. Resanderomer drabbades oproportionerligt hårt.", category: "minoriteter"},
{front: "Vilka ord i svenskan kommer fran romani?", back: "T.ex. tjej, lattjo, pucko, bäng, gola, gullig, haja, tjack, nobba, mucka, hispig, jiddra, tuttar.", category: "minoriteter"},
{front: "Hur anvandes folkskolan mot minoriteter?", back: "Tornedalingar/samer: verktyg för assimilering (göra dem svenska). Romer: verktyg för exkludering (stänga ute dem från samhället genom att neka skolplats).", category: "minoriteter"},

// Imperialism
{front: "Vad ar imperialism?", back: "Erövringspolitik där europeiska stormakter lade stora delar av världen under sitt styre i slutet av 1800-talet. Drevs av ekonomi, nationalism och rasism.", category: "imperialism"},
{front: "Vilka drivkrafter lag bakom imperialismen?", back: "1) Råvaror och marknader. 2) Tekniskt försprång (kulspruta, ångbåt, telegraf, kinin). 3) Nationalism och statusjakt. 4) Rasbiologiska idéer (socialdarwinism).", category: "imperialism"},
{front: "Vad ar socialdarwinism?", back: "Missbruk av Darwins teorier - tanken att det mellan mänskliga 'raser' pågår en kamp där de mest livsdugliga segrar. Användes för att legitimera kolonialism.", category: "imperialism"},
{front: "Vad menades med 'den vita mannens borda'?", back: "En 'anständig' motivering för kolonialism - att erövringarna var en uppoffring européerna gjorde för att hjälpa 'primitiva' folk. I praktiken hyckleri.", category: "imperialism"},
{front: "Vad hande i Kongo under Leopold II?", back: "Befolkningen utnyttjades som tvångsarbetare. Händer avhuggna som straff. Folkmängden halverades från 20 till 10 miljoner (1885-1908). Ett av historiens värsta brott.", category: "imperialism"},
{front: "Vad var Opiumkriget (1839)?", back: "Krig mellan Storbritannien och Kina. Britterna sålde indiskt opium i Kina. När Kina försökte stoppa handeln attackerade britterna med kanonbåtar och vann.", category: "imperialism"},
{front: "Hur undvek Japan kolonisering?", back: "Genom Meiji-restaurationen 1867: statskupp av yngre adelsmän, intensiv modernisering med japanska delegationer utomlands. Japan blev själv imperialistisk stormakt.", category: "imperialism"},
{front: "Vilket afrikanskt land bevarade sin sjalvständighet?", back: "Etiopien, som 1896 besegrade en italiensk invasionsstyrka.", category: "imperialism"},

// Första världskriget
{front: "Vad orsakade forsta varldskriget?", back: "Skärpt konkurrens mellan stormakter, aggressiv nationalism, allianssystem (Tyskland+Österrike mot Frankrike+Ryssland+Storbritannien), och gnistan: mordet i Sarajevo 1914.", category: "ww1"},
{front: "Vad hande i Sarajevo 28 juni 1914?", back: "Österrikes tronföljare Franz Ferdinand och hans hustru mördades av serbiska terrorister (Svarta Handen). Österrike ställde hårda krav på Serbien, som vägrade.", category: "ww1"},
{front: "Vad var 'svarta veckan'?", back: "De sju dagar då hela allianssystemet aktiverades: Österrike vs Serbien, Ryssland vs Österrike, Tyskland vs Ryssland+Frankrike, Storbritannien vs Tyskland.", category: "ww1"},
{front: "Hur sag kriget ut pa vastfronten?", back: "Ställningskrig i skyttegravar genom norra Frankrike. Kulsprutor gjorde försvar lätt men anfall dödligt. Fronten rörde sig knappt på flera år.", category: "ww1"},
{front: "Varfor gick USA med i kriget 1917?", back: "Tyskland trappade upp u-båtskriget: 169 amerikanska skepp sänktes våren 1917. USA förklarade krig mot Tyskland.", category: "ww1"},
{front: "Hur slutade forsta varldskriget?", back: "1918: Tysk offensiv misslyckades, västmakterna med 1,5 miljon amerikaner + stridsvagnar drev tyskarna tillbaka. Myteri, strejker. Kejsaren abdikerade. Kapitulation 11 november.", category: "ww1"},
{front: "Hur manga dog i forsta varldskriget?", back: "Ca 10 miljoner soldater + 2 miljoner civila dödades. Ytterligare 5-6 miljoner dog av svält och försämrade villkor.", category: "ww1"},
{front: "Vad innebar Versaillesfreden 1919?", back: "Tyskland förlorade kolonier och landområden, fick betala enormt skadestånd, förbjöds ha flotta/flygvapen, armé max 100 000 man. En hård fred som skapade bitterhet.", category: "ww1"},

{front: "Vad var Wilsons 14 punkter?", back: "USA:s president Wilsons program för freden: demokrati, internationellt samarbete och nationellt självbestämmande. Han ville en mild fred, men Frankrike ville hårda villkor.", category: "ww1"},
{front: "Vad var spanska sjukan?", back: "Influensapandemi 1918 som dödade 20-50 miljoner människor världen över. Spreds från fåglar till människor. Drabbade främst unga 20-40 år. 40 000 svenskar dog.", category: "ww1"},
{front: "Vad var julfreden 1914?", back: "Soldater på väst- och östsidan av fronten vid Ypres slutade skjuta, sjöng julsånger, bytte gåvor och spelade fotboll. Generalerna förbjöd det nästa år.", category: "ww1"},
// Ryska revolutionen
{front: "Hur var Ryssland fore revolutionen?", back: "Tsaren styrde enväldigt, ortodoxa kyrkan stödde honom. Bönderna var fattiga (livegna till 1861). Industrierna få, medelklassen liten. Opposition riskerade Sibirien.", category: "ryssland"},
{front: "Vilka var bolsjevikerna?", back: "Revolutionär grupp under Lenin som ansåg att tsarväldet bara kunde störtas genom väpnat uppror av bönder och arbetare. Till skillnad från mensjevikerna som ville fredlig reform.", category: "ryssland"},
{front: "Vad hande i februari 1917?", back: "Strejkande arbetare och soldater (som vägrade skjuta mot folket) tog kontroll över St. Petersburg. Bildade sovjeter. Tsaren tvingades abdikera efter en vecka.", category: "ryssland"},
{front: "Vad hande i oktober 1917?", back: "Lenin och bolsjevikerna stormade Vinterpalatset, tog makten med våld. Inledde fredsförhandlingar med Tyskland och lovade bönderna godsägarnas jord.", category: "ryssland"},
{front: "Vad hande efter oktoberrevolutionen?", back: "Bolsjevikerna fick bara 25% i val, upplöste församlingen, införde diktatur. Inbördeskrig följde. All opposition slogs ner. 1922 utropades Sovjetunionen.", category: "ryssland"},

// Industrialisering & andra industriella revolutionen
{front: "Vad var den andra industriella revolutionen?", back: "Decennierna kring sekelskiftet 1900: elektricitet, förbränningsmotorn, billigt stål (Bessemerprocessen). Nya produkter: bil, telefon, flygplan, cykel, glödlampa.", category: "industri"},
{front: "Vad var Bessemerprocessen?", back: "Metod att framställa billigt stål genom att blåsa luft genom järnsmälta för att reglera kolhalten. Uppfunnen av Henry Bessemer. Gjorde stål till billig massprodukt.", category: "industri"},
{front: "Vad var aktiebolag och varfor var de viktiga?", back: "Bolag där vem som helst kunde köpa andelar (aktier). Man förlorade bara aktiernas värde vid konkurs. Gjorde att fler vågade satsa pengar - företag kunde växa snabbare.", category: "industri"},
{front: "Vad var karteller?", back: "Samarbete mellan stora företag som delade upp marknaden och satte gemensamma priser. Satte den fria konkurrensen ur spel.", category: "industri"},
{front: "Vad orsakade jordbrukskrisen runt 1880?", back: "Billig spannmål från USA:s präriejordar transporterades med järnväg och ångfartyg till Europa. Länderna svarade med höga tullar.", category: "industri"},
{front: "Vad var push- och pullfaktorer for emigration?", back: "Push: dåliga tider, brist på jord, förtryck i hemlandet. Pull: löften om jord, höga löner, frihet i USA. Också billigare/snabbare resa (ångbåt: 3 veckor istället för 3 månader).", category: "industri"},
{front: "Hur manga europeeer emigrerade till USA?", back: "40 miljoner européer 1850-1930. Från Sverige: över 1 miljon.", category: "industri"},
// Demokrati
{front: "Nar inforde Frankrike allman rostratt forsta gangen?", back: "1792, under franska revolutionen. Men det blev kortvarigt. Återinfördes 1848, sedan permanent efter 1870.", category: "demokrati"},

{front: "Hur utvecklades demokratin i Storbritannien?", back: "Parlamentet hade makten sedan 1680, men bara rika hade rösträtt. Reformer 1867 (30% av män), 1884 (60%). Hemliga val infördes. Full rösträtt för män 1918, kvinnor 1928.", category: "demokrati"},
{front: "Vilka var suffragetterna?", back: "Brittiska kvinnor som kämpade för rösträtt med dramatiska metoder: kedjade fast sig, gjorde motstånd mot polis, hungerstrejkade i fängelser.", category: "demokrati"},
{front: "Hur sag demokratikampen ut i Sverige?", back: "1907: de flesta män fick rösträtt till 2:a kammaren. 1:a kammaren förblev reserverad för rika. 1917: liberal+socialdemokratisk regering. 1919: allmän och lika rösträtt för alla.", category: "demokrati"},
{front: "Vad var bondetaget 1914?", back: "30 000 konservativa bönder och godsägare marscherade till slottet. Kungen höll tal mot liberala regeringen och krävde upprustning. Ses som manifestation mot demokrati.", category: "demokrati"},
{front: "Varfor accepterade hogern till slut allman rostratt 1918?", back: "Revolutioner i Europa (Ryssland, Tyskland) skrämde. Kungen fruktade att bli störtad som tyske kejsaren. Storföretagare uppmanade till eftergifter för att dämpa oron.", category: "demokrati"},
{front: "Vad var det forsta kollektivavtalet i Sverige?", back: "Muraravtalet 1869 i Stockholm. Murare strejkade för bättre betalt och fick alla byggmästare att skriva under ett gemensamt avtal.", category: "demokrati"},
{front: "Nar bildades LO och SAF?", back: "LO (Landsorganisationen, arbetar) 1898. SAF (Svenska Arbetsgivareföreningen) 1902.", category: "demokrati"},
{front: "Vad var storstrejken 1909?", back: "300 000 arbetare i strejk/lockout. Blev ett nederlag för LO, men fackföreningarna och kollektivavtalen bestod.", category: "demokrati"},
{front: "Vilka partier bildades i Sverige kring sekelskiftet?", back: "Socialdemokraterna 1889 (arbetare), Liberalerna 1902 (medelklass/bönder), Högern 1904 (överklass + bönder/medelklass).", category: "demokrati"},
{front: "Vad var Finlands inbordeskrig 1918?", back: "Röda (arbetare, socialistisk inriktning) mot vita (borgerliga, militärer + tyska soldater). Vita segrade, tog oförsonlig hämnd - tiotusentals avrättades eller dog i fångläger.", category: "demokrati"},
];


// ===== QUIZ DATA =====
const quizData = [
// Ideologier
{question: "Vilken ideologi förespråkade fri konkurrens och 'den osynliga handen'?", options: ["Konservatism", "Liberalism", "Socialism", "Nationalism"], correct: 1, category: "ideologier"},
{question: "Vem skrev 'Nationernas välstånd' 1776?", options: ["Karl Marx", "Edmund Burke", "Adam Smith", "John Stuart Mill"], correct: 2, category: "ideologier"},
{question: "Vilken ideologi jämförde samhället med en familj?", options: ["Liberalism", "Socialism", "Nationalism", "Konservatism"], correct: 3, category: "ideologier"},
{question: "Vad publicerade Marx och Engels 1848?", options: ["Nationernas välstånd", "Kommunistiska manifestet", "Tankar om revolutionen", "Om arternas uppkomst"], correct: 1, category: "ideologier"},
{question: "Vilken samhällsklass stödde liberalismen främst?", options: ["Adeln", "Arbetarklassen", "Medelklassen", "Bönderna"], correct: 2, category: "ideologier"},

{question: "Vad ansåg socialisterna om liberalismens frihet?", options: ["Den var perfekt", "Den var bara frihet för dem med pengar", "Den var för radikal", "Den ledde till anarki"], correct: 1, category: "ideologier"},
{question: "Vilken ideologi grundlades av Edmund Burke?", options: ["Liberalism", "Socialism", "Konservatism", "Socialdemokrati"], correct: 2, category: "ideologier"},
{question: "Vad ville socialisterna att samhället skulle äga gemensamt?", options: ["Bara fabrikerna", "Jorden, maskinerna och fabrikerna", "Bara jorden", "Ingenting"], correct: 1, category: "ideologier"},
{question: "Vad kallades liberaler som tog intryck av socialisternas kritik?", options: ["Socialkonservativa", "Kommunister", "Socialliberaler", "Reformkonservativa"], correct: 2, category: "ideologier"},
{question: "Vem anses vara socialliberalismens främste lärofader?", options: ["Adam Smith", "John Stuart Mill", "Karl Marx", "Edmund Burke"], correct: 1, category: "ideologier"},
// Nationalism
{question: "Hur enades Italien på 1860-talet?", options: ["Genom folkomröstning", "Genom Sardinien-Piemontes krig och Garibaldis rödskjortor", "Genom Österrikes godkännande", "Genom Frankrikes invasion"], correct: 1, category: "nationalism"},
{question: "Vem ledde Tysklands enande?", options: ["Kaiser Wilhelm ensam", "Giuseppe Garibaldi", "Otto von Bismarck", "Napoleon III"], correct: 2, category: "nationalism"},

{question: "Vilka tre krig ledde till Tysklands enande 1864-1871?", options: ["Mot Frankrike, England, Ryssland", "Mot Danmark, Österrike, Frankrike", "Mot Ryssland, Österrike, Italien", "Mot Polen, Danmark, Frankrike"], correct: 1, category: "nationalism"},
{question: "Var utropades det tyska kejsardömet 1871?", options: ["Berlin", "Frankfurt", "Versailles", "Wien"], correct: 2, category: "nationalism"},
{question: "Vad var panslavismen?", options: ["Rörelsen att ena alla nordiska folk", "Rörelsen att ena alla slaviska folk", "Rörelsen att ena alla germanska folk", "Rörelsen att ena alla romanska folk"], correct: 1, category: "nationalism"},
{question: "Vad orsakade det amerikanska inbördeskriget?", options: ["Religiösa konflikter", "Spänningar om slaveri, tullar och ekonomiska intressen", "Invasion från Mexiko", "Indiankrig"], correct: 1, category: "nationalism"},
{question: "När fick den svarta befolkningen i USA fulla rättigheter?", options: ["1865", "1900", "1919", "1960-talet"], correct: 3, category: "nationalism"},
{question: "Hur många invånare hade USA 1900 jämfört med 1800?", options: ["7 till 40 miljoner", "7 till 80 miljoner", "20 till 60 miljoner", "10 till 100 miljoner"], correct: 1, category: "nationalism"},
// Sverige
{question: "Vad förlorade Sverige 1809?", options: ["Norge", "Skåne", "Finland", "Gotland"], correct: 2, category: "sverige"},
{question: "Vad innebar laga skifte (1827)?", options: ["Ny skattelag", "Ny armélag", "Sammanslagning av jordlotter", "Ny handelslag"], correct: 2, category: "sverige"},

{question: "Vilken var den första järnvägslinjen i Sverige?", options: ["Stockholm-Malmö", "Göteborg-Stockholm", "Stockholm-Uppsala", "Malmö-Göteborg"], correct: 1, category: "sverige"},
{question: "Vad beslutades 1842 i Sverige?", options: ["Allmän rösträtt", "Folkskolan", "Näringsfrihet", "Religionsfrihet"], correct: 1, category: "sverige"},
{question: "Vad avskaffades 1858?", options: ["Ståndsriksdagen", "Konventikelplakatet", "Skråtvånget", "Livegenskapen"], correct: 1, category: "sverige"},
{question: "Hur stor andel av männen fick rösta efter 1865 års reform?", options: ["10%", "25%", "50%", "75%"], correct: 1, category: "sverige"},
{question: "Vad var Sveriges främsta exportnäring sedan medeltiden?", options: ["Trä", "Järn", "Fisk", "Textil"], correct: 1, category: "sverige"},
{question: "Vem var Karl XIV Johan?", options: ["En dansk prins", "En general i Napoleons armé", "En rysk adelsman", "En brittisk diplomat"], correct: 1, category: "sverige"},
{question: "Varför minskade svensk järnexport under industriella revolutionen?", options: ["Gruvorna tog slut", "England lärde sig använda stenkol", "Krig hindrade exporten", "Kvaliteten sjönk"], correct: 1, category: "sverige"},
// Kvinnor
{question: "Vad fick döttrar 1845?", options: ["Rösträtt", "Samma arvsrätt som söner", "Rätt att studera", "Rätt att äga mark"], correct: 1, category: "kvinnor"},
{question: "Vad handlar 'Ett dockhem' av Henrik Ibsen om?", options: ["En fattig familj", "En kvinna som bryter sig ur äktenskapet", "En mans karriär", "Barnarbete"], correct: 1, category: "kvinnor"},

{question: "Vem grundade Sveriges första feministiska organisation?", options: ["Elfrida Andrée", "Sophie Adlersparre", "Fredrika Bremer", "Selma Lagerlöf"], correct: 1, category: "kvinnor"},
{question: "När blev det olagligt att säga upp kvinnor pga giftermål?", options: ["1865", "1919", "1938", "1960"], correct: 2, category: "kvinnor"},
{question: "Vad var enförsörjaridealet?", options: ["Att alla i familjen arbetade", "Att mannen försörjde familjen", "Att staten försörjde alla", "Att barnen arbetade"], correct: 1, category: "kvinnor"},
{question: "Hur stor andel gifta kvinnor var hemmafruar på 1940-50-talen?", options: ["50%", "65%", "80%", "95%"], correct: 2, category: "kvinnor"},
// Minoriteter
{question: "När erkändes Sveriges nationella minoriteter officiellt?", options: ["1945", "1975", "1999", "2010"], correct: 2, category: "minoriteter"},
{question: "Vad kallas tornedalingarnas språk?", options: ["Samiska", "Romani", "Meänkieli", "Jiddisch"], correct: 2, category: "minoriteter"},
{question: "Vad innebar 'lapp ska va lapp'-politiken?", options: ["Samerna fick extra rättigheter", "Samerna skulle bara vara renskötare", "Samerna fick bli bofasta", "Samerna fick bättre skolor"], correct: 1, category: "minoriteter"},
{question: "Vilket år förbjöds romer att resa in i Sverige?", options: ["1882", "1914", "1934", "1945"], correct: 1, category: "minoriteter"},
{question: "Vad var nomadskolorna?", options: ["Skolor med hög kvalitet för samer", "Särskilda skolor med sämre undervisning för samiska barn", "Vanliga skolor i Norrland", "Skolor för romer"], correct: 1, category: "minoriteter"},

// Imperialism
{question: "Vilket afrikanskt land bevarade sin självständighet?", options: ["Kongo", "Sydafrika", "Etiopien", "Egypten"], correct: 2, category: "imperialism"},
{question: "Vad var opiumkriget?", options: ["Krig mellan Kina och Japan", "Krig mellan Storbritannien och Kina om narkotikahandel", "Krig i Indien", "Krig i Afrika"], correct: 1, category: "imperialism"},
{question: "Hur halverades befolkningen i Kongo?", options: ["Krig", "Tvångsarbete under Leopold II", "Sjukdomar", "Svält"], correct: 1, category: "imperialism"},
{question: "Varför kunde européerna erövra Afrika så snabbt?", options: ["Afrikanerna ville det", "Tekniskt försprång: kulspruta, ångbåt, telegraf, kinin", "Det var inga som bodde där", "De hade fler soldater"], correct: 1, category: "imperialism"},
{question: "Vad publicerade Darwin 1859?", options: ["Kommunistiska manifestet", "Nationernas välstånd", "Om arternas uppkomst", "Tankar om revolutionen"], correct: 2, category: "imperialism"},
{question: "Hur expanderade Ryssland imperialistiskt?", options: ["Genom kolonier i Afrika", "Genom att ta angränsande landområden", "Genom handel", "Genom sjöfart"], correct: 1, category: "imperialism"},
{question: "Vad kallades Indien i det brittiska imperiet?", options: ["Kronjuvelen", "Juvelen i kronan", "Pärlörat", "Diamanten"], correct: 1, category: "imperialism"},
// WWI
{question: "Vilka stod på samma sida i första världskriget?", options: ["Tyskland och Frankrike", "Ryssland och Österrike", "Tyskland och Österrike-Ungern", "Storbritannien och Tyskland"], correct: 2, category: "ww1"},

{question: "Vad kännetecknade skyttegravskriget?", options: ["Snabba rörelser", "Stillastående fronter med kulsprutor och taggtråd", "Krig till sjöss", "Gerillakrig"], correct: 1, category: "ww1"},
{question: "Vilket nytt vapen bröt skyttegravskrigets dödläge?", options: ["Giftgas", "Flygplan", "Stridsvagnar", "U-båtar"], correct: 2, category: "ww1"},
{question: "Hur många dog av spanska sjukan?", options: ["1-5 miljoner", "5-10 miljoner", "20-50 miljoner", "100 miljoner"], correct: 2, category: "ww1"},
{question: "Vad hände med Österrike-Ungern efter kriget?", options: ["Det blev starkare", "Det upphörde att existera - nya stater bildades", "Det blev kommunistiskt", "Det behölls intakt"], correct: 1, category: "ww1"},
{question: "Vilket land förklarade sig självständigt från Ryssland 1917?", options: ["Polen", "Finland", "Ukraina", "Estland"], correct: 1, category: "ww1"},
// Ryska revolutionen
{question: "Vad var livegenskapen i Ryssland?", options: ["Frihet att resa", "Bönder bundna till godset som ägarens egendom", "Militärtjänst", "Skuldarbete"], correct: 1, category: "ryssland"},
{question: "Vad var Lenins paroller 1917?", options: ["Frihet, jämlikhet, broderskap", "Fred, bröd, jord, all makt åt sovjeterna", "Arbete, hem, trygghet", "Demokrati och rättvisa"], correct: 1, category: "ryssland"},
{question: "Vad hände när bolsjevikerna förlorade valet 1918?", options: ["De accepterade förlusten", "De upplöste den valda församlingen", "De utlyste nytt val", "De avgick"], correct: 1, category: "ryssland"},
{question: "Vilket år utropades Sovjetunionen?", options: ["1917", "1918", "1922", "1924"], correct: 2, category: "ryssland"},
// Demokrati
{question: "När bildades Socialdemokraterna i Sverige?", options: ["1869", "1889", "1902", "1911"], correct: 1, category: "demokrati"},

{question: "Vem var Hjalmar Branting?", options: ["Konservativ ledare", "Liberal statsminister", "Socialdemokraternas ledare", "Kung"], correct: 2, category: "demokrati"},
{question: "Vad hände vid bondetåget 1914?", options: ["Bönder krävde jord", "30 000 konservativa marscherade mot demokrati", "Arbetare strejkade", "Kvinnor krävde rösträtt"], correct: 1, category: "demokrati"},
{question: "Varför bröt det ut protester i Sverige våren 1917?", options: ["Krav på republik", "Brist på mat under kriget", "Strejk för högre löner", "Protest mot kungen"], correct: 1, category: "demokrati"},
{question: "Vad var en lockout?", options: ["Arbetsgivarnas konfliktvapen - utestänga anställda", "Arbetarnas strejk", "Regeringens förbud", "Polisens ingripande"], correct: 0, category: "demokrati"},
{question: "Vem var Karl Staaf?", options: ["Konservativ rikskansler", "Liberal statsminister", "Socialdemokratisk ledare", "Kung"], correct: 1, category: "demokrati"},
{question: "Vilka två länder gav kvinnor rösträtt före 1914?", options: ["Sverige och Danmark", "Finland och Norge", "England och Frankrike", "Tyskland och Österrike"], correct: 1, category: "demokrati"},
// Industri
{question: "Vad var den stora folkförflyttningen under 1800-talet?", options: ["Från stad till land", "Från land till stad och emigration till Amerika", "Från nord till syd", "Från öst till väst"], correct: 1, category: "industri"},
{question: "Hur ökade Europas befolkning under 1800-talet?", options: ["100 till 200 milj", "180 till 400 milj", "200 till 500 milj", "300 till 600 milj"], correct: 1, category: "industri"},
{question: "Vad revolutionerade elektriciteten?", options: ["Bara industrin", "Bara hemmen", "Industri kunde läggas var som helst, förlängde dygnet", "Bara transporterna"], correct: 2, category: "industri"},
{question: "Hur försörjde sig de svenska emigranterna i USA?", options: ["Bara jordbruk", "Bara industri", "Ofta som bönder på prärien eller med hantverk/jobb i städer", "Bara handel"], correct: 2, category: "industri"},
];


// ===== TIMELINE DATA =====
const timelineData = [
{year: 1776, event: "Adam Smith publicerar 'Nationernas välstånd'"},
{year: 1789, event: "Franska revolutionen börjar"},
{year: 1790, event: "Edmund Burke skriver 'Tankar om revolutionen i Frankrike'"},
{year: 1809, event: "Sverige förlorar Finland. Gustav IV avsätts. Ny regeringsform."},
{year: 1815, event: "Wienkongressen - försök att återställa gamla ordningen"},
{year: 1827, event: "Laga skifte beslutas i Sverige"},
{year: 1839, event: "Opiumkriget mellan Storbritannien och Kina"},
{year: 1842, event: "Folkskolan införs i Sverige"},
{year: 1845, event: "Döttrar får samma arvsrätt som söner i Sverige"},
{year: 1848, event: "Kommunistiska manifestet. Revolutioner i Europa. Demokratiparlament i Frankfurt."},
{year: 1853, event: "Amerikansk flotta hotar Japan - landets isolering bryts"},
{year: 1857, event: "Sepoyupproret i Indien mot brittiskt styre"},
{year: 1858, event: "Konventikelplakatet avskaffas i Sverige"},
{year: 1859, event: "Darwin publicerar 'Om arternas uppkomst'"},
{year: 1861, event: "Amerikanska inbördeskriget börjar. Livegenskapen avskaffas i Ryssland."},
{year: 1862, event: "Järnvägen Göteborg-Stockholm klar"},
{year: 1864, event: "Full näringsfrihet i Sverige. Elfrida Andrée blir telegrafist."},
{year: 1865, event: "Ståndsriksdagen ersätts av tvåkammarriksdag. Inbördeskriget i USA slutar."},
];

const timelineData2 = [
{year: 1867, event: "Meiji-restaurationen i Japan. Österrike delas i österrikisk och ungersk rikshalva."},
{year: 1869, event: "Första kollektivavtalet i Sverige (murarna). Suezkanalen öppnas."},
{year: 1871, event: "Tyska kejsardömet utropas i Versailles. Frankrike blir republik."},
{year: 1873, event: "Föreningen för gift kvinnas äganderätt bildas (Sophie Adlersparre)"},
{year: 1876, event: "LM Ericsson startar sin verkstad"},
{year: 1879, event: "Ibsens 'Ett dockhem' har premiär"},
{year: 1882, event: "Judereglementet i Sverige helt avskaffat (judeemancipationen klar 1870)"},
{year: 1889, event: "Socialdemokraterna bildas. Världsutställning i Paris med Eiffeltornet."},
{year: 1895, event: "Japan erövrar Taiwan från Kina"},
{year: 1896, event: "Etiopien besegrar Italien och bevarar sin självständighet"},
{year: 1898, event: "LO bildas. Slaget vid Omdurman i Sudan. USA får kolonier."},
{year: 1902, event: "Liberalerna bildar parti. SAF bildas."},
{year: 1904, event: "Högern bildar parti. Rysk-japanska kriget."},
{year: 1907, event: "Rösträttsreform: de flesta män får rösträtt till andra kammaren"},
{year: 1909, event: "Storstrejken i Sverige"},
{year: 1914, event: "Bondetåget. Första världskriget börjar (28 juni: mordet i Sarajevo). Romer förbjuds resa in i Sverige."},
{year: 1917, event: "Ryska revolutionen (februari + oktober). USA med i kriget. Hungerkravaller i Sverige."},
{year: 1918, event: "Kriget slutar 11 nov. Spanska sjukan. Finlands inbördeskrig. Allmän rösträtt beslutas i Sverige (dec)."},
{year: 1919, event: "Versaillesfreden. Formellt beslut om allmän rösträtt i Sverige. Samernas sommarbeten i Norge försvinner."},
{year: 1921, event: "Första valet med allmän rösträtt i Sverige"},
{year: 1922, event: "Sovjetunionen utropas"},
];
// Merge timelines
const fullTimeline = [...timelineData, ...timelineData2].sort((a,b) => a.year - b.year);


// ===== CONCEPTS DATA =====
const conceptsData = [
{term: "Wienkongressen", definition: "Möte 1815 där Europas ledare försökte återställa den gamla ordningen efter Napoleonkrigen.", category: "Politik"},
{term: "Liberalism", definition: "Ideologi som betonar individens frihet, yttrandefrihet, fri marknad och motstånd mot ståndsprivilegier. Stöd i medelklassen.", category: "Ideologier"},
{term: "Konservatism", definition: "Ideologi som värnar tradition, stabilitet och gradvis förändring. Samhället som en familj. Stöd bland kung, adel, kyrka.", category: "Ideologier"},
{term: "Socialism", definition: "Ideologi som kräver jämlikhet och gemensamt ägande. Företräder arbetarklassen. Kampen mellan kapital och arbete.", category: "Ideologier"},
{term: "Socialliberalism", definition: "Liberal strömning som accepterar statliga ingripanden och sociala reformer för att ge jämlika möjligheter.", category: "Ideologier"},
{term: "Socialdemokrati", definition: "Socialistisk riktning som tror på fredlig förändring genom demokratiska reformer istället för revolution.", category: "Ideologier"},
{term: "Socialkonservatism", definition: "Konservativ riktning som vill mildra nöd genom sociala reformer, men bevara maktförhållandena.", category: "Ideologier"},
{term: "Nationalism", definition: "Tanken att varje folk med gemensamt språk och kultur har rätt till en egen stat.", category: "Ideologier"},
{term: "Panslavism", definition: "Rörelse för att ena alla slaviska folk.", category: "Ideologier"},
{term: "Socialdarwinism", definition: "Missbruk av Darwins teorier - påstående att en 'kamp mellan raser' pågår där svaga ska ge vika.", category: "Ideologier"},
{term: "Imperialism", definition: "Politik att erövra och kontrollera andra länder och folk. Drevs av ekonomi, nationalism och rasism.", category: "Politik"},
{term: "Parlamentarism", definition: "Princip att regeringen måste ha stöd i riksdagen/parlamentet.", category: "Politik"},

{term: "Ståndssamhälle", definition: "Samhällsordning där man har olika rättigheter beroende på samhällsgrupp: adel, präster, borgare, bönder.", category: "Samhälle"},
{term: "Ståndsprivilegier", definition: "Särskilda rättigheter kopplade till ett visst stånd, t.ex. adelns skattefrihet.", category: "Samhälle"},
{term: "Nationalstat", definition: "Stat som motsvarar en nation - ett folk med gemensamt språk, kultur och historia.", category: "Politik"},
{term: "Skiftet (enskifte/laga skifte)", definition: "Jordreformer i Sverige där varje gårds mark samlades i ett stycke. Upplöste gamla byar.", category: "Ekonomi"},
{term: "Hemindustri", definition: "Tillverkning i hemmet som komplement till jordbruk, t.ex. vävning och metallslöjd.", category: "Ekonomi"},
{term: "Förlagssystem", definition: "System där förläggare köpte råvaror och lät bönder förädla dem hemma till färdiga produkter.", category: "Ekonomi"},
{term: "Näringsfrihet", definition: "Alla har rätt att driva företag utan skråtvång eller ståndstillhörighet. Infördes i Sverige 1864.", category: "Ekonomi"},
{term: "Konventikelplakatet", definition: "Lag från 1726 som förbjöd religiösa sammankomster utanför statskyrkan. Avskaffades 1858.", category: "Religion"},
{term: "Folkrörelser", definition: "Breda medborgarrörelser: frikyrkorna, nykterhetsrörelsen och arbetarrörelsen i Sverige.", category: "Samhälle"},
{term: "Fackförening", definition: "Organisation av arbetare som kämpar gemensamt för bättre löner och villkor genom kollektivavtal.", category: "Arbete"},
{term: "Kollektivavtal", definition: "Gemensamt avtal om löne- och arbetsvillkor mellan fackförening och arbetsgivare.", category: "Arbete"},
{term: "Lockout", definition: "Arbetsgivarnas konfliktvapen: utestänga anställda från arbete och lön.", category: "Arbete"},
{term: "Strejk", definition: "Arbetarnas konfliktvapen: vägra arbeta för att tvinga arbetsgivaren till förhandling.", category: "Arbete"},

{term: "Suffragetter", definition: "Brittiska kvinnor som kämpade för rösträtt med dramatiska metoder som fastkedjning och hungerstrejk.", category: "Demokrati"},
{term: "Judeemancipation", definition: "Processen (1838-1870 i Sverige) där judar fick fulla medborgerliga rättigheter.", category: "Minoriteter"},
{term: "Assimilering", definition: "Process där en minoritet absorberas i majoritetssamhället och förlorar sin kultur/språk.", category: "Minoriteter"},
{term: "Exkludering", definition: "Att stänga ute en grupp från samhällsgemenskapen.", category: "Minoriteter"},
{term: "Rasbiologi/Rasism", definition: "Föreställningen att folkslag kan rangordnas biologiskt. Användes för att legitimera kolonialism och diskriminering.", category: "Ideologier"},
{term: "Antisemitism", definition: "Hat och fördomar riktade mot judar.", category: "Minoriteter"},
{term: "Den osynliga handen", definition: "Adam Smiths begrepp: genom fri konkurrens leder individers egennytta till ökat välstånd för alla.", category: "Ekonomi"},
{term: "Push- och pullfaktorer", definition: "Push: orsaker att lämna (fattigdom). Pull: orsaker att komma (möjligheter). Används om emigration.", category: "Samhälle"},
{term: "Kartell", definition: "Samarbete mellan stora företag som delar marknader och sätter priser gemensamt.", category: "Ekonomi"},
{term: "Aktiebolag", definition: "Företagsform där ägarna bara riskerar sitt insatta kapital. Möjliggjorde stora investeringar.", category: "Ekonomi"},
{term: "Meänkieli", definition: "Tornedalingarnas finskbesläktade språk i östra Norrbotten.", category: "Minoriteter"},
{term: "Romani chib", definition: "Romernas språk med rötter i Indien. Flera varianter i Sverige.", category: "Minoriteter"},
{term: "Den vita mannens börda", definition: "Motivering för kolonialism: européerna 'hjälpte' primitiva folk. I praktiken hyckleri.", category: "Imperialism"},
{term: "Bolsjeviker", definition: "Revolutionär rysk rörelse under Lenin som tog makten 1917 och införde kommunistisk diktatur.", category: "Politik"},
{term: "Sovjet", definition: "Ryska för 'råd' - arbetare- och soldatråd som bildades under ryska revolutionen.", category: "Politik"},
];


// ===== CONNECTIONS DATA =====
const connectionsData = [
{title: "Ideologiernas likheter och skillnader", content: `
<table class="comparison-table">
<tr><th></th><th>Liberalism</th><th>Konservatism</th><th>Socialism</th></tr>
<tr><td><strong>Syn på förändring</strong></td><td>Positiv till franska & industriella rev.</td><td>Negativ - snabb förändring farlig</td><td>Positiv - men kapitalismen måste störtas</td></tr>
<tr><td><strong>Samhällssyn</strong></td><td>Individen i centrum</td><td>Samhället som familj</td><td>Klasser i kamp</td></tr>
<tr><td><strong>Ekonomi</strong></td><td>Fri marknad, privat ägande</td><td>Privat ägande, skydd av tradition</td><td>Gemensamt ägande</td></tr>
<tr><td><strong>Stöd från</strong></td><td>Medelklass</td><td>Kung, adel, kyrka</td><td>Arbetarklass</td></tr>
<tr><td><strong>Nyckelord</strong></td><td>Frihet, individ</td><td>Tradition, stabilitet</td><td>Jämlikhet, revolution</td></tr>
<tr><td><strong>Nyckelperson</strong></td><td>Adam Smith / J.S. Mill</td><td>Edmund Burke</td><td>Karl Marx</td></tr>
</table>`},
{title: "Nationalism - Två vägar", content: `
<div class="connection-box">
<h4>1. Fria sig från stora riken</h4>
<p>Folkslag i mångkulturella imperier ville bli självständiga:</p>
<ul><li>Grekland, Bulgarien, Rumänien, Serbien bröt sig från Osmanska riket</li>
<li>Ungern fick självstyre inom Österrike (1868)</li>
<li>Finland blev självständigt från Ryssland (1917)</li></ul>
<h4>2. Slå samman splittrade folk</h4>
<p>Folkslag splittrade i småstater ville enas:</p>
<ul><li>Italien: Sardinien-Piemonte + Garibaldi (1860-tal)</li>
<li>Tyskland: Bismarck + tre krig (1864-1871)</li></ul>
</div>`},

{title: "Sveriges liberala genombrott - reformkedjan", content: `
<div class="connection-box">
<ol class="reform-chain">
<li><strong>1842 - Folkskolan:</strong> Alla barn 7-13 fick gå i skola → bildade medborgare</li>
<li><strong>1845 - Arvsrätt:</strong> Döttrar = söner</li>
<li><strong>1847/1864 - Näringsfrihet:</strong> Skråtvång bort → alla fick driva företag</li>
<li><strong>1858 - Konventikelplakat bort:</strong> Religiös frihet → frikyrkorna växer</li>
<li><strong>1865 - Riksdagsreform:</strong> Ståndsriksdag → tvåkammarriksdag</li>
</ol>
<p><em>Gemensamt: Alla reformer utgår från liberala idéer om individens rättigheter och frihet.</em></p>
</div>`},
{title: "Orsaker till WWI - flernivåanalys", content: `
<div class="connection-box">
<h4>Långsiktiga orsaker:</h4>
<ul><li>Kapplöpning om kolonier och marknader</li>
<li>Aggressiv nationalism</li>
<li>Allianssystemen (trippelententen vs centralmakterna)</li>
<li>Kapprustning (särskilt flottan)</li></ul>
<h4>Kortsiktig utlösande orsak:</h4>
<ul><li>Mordet på Franz Ferdinand i Sarajevo 28 juni 1914</li></ul>
<h4>Konsekvenser:</h4>
<ul><li>10+ miljoner döda</li>
<li>Kejsardömen föll (Ryssland, Österrike, Tyskland, Osmanska)</li>
<li>Demokratins genombrott i Västeuropa</li>
<li>Nya stater bildas i Östeuropa</li>
<li>Ryska revolutionen och kommunismen</li>
<li>Versaillesfreden skapar bitterhet → väg till WWII</li></ul>
</div>`},

{title: "Demokratins väg i Sverige", content: `
<div class="connection-box">
<div class="timeline-mini">
<p><strong>1865:</strong> Tvåkammarriksdag - bara 25% av män röstar</p>
<p><strong>1889:</strong> Socialdemokraterna bildas - kräver allmän rösträtt</p>
<p><strong>1902:</strong> Liberalerna bildar parti - också för rösträtt</p>
<p><strong>1907:</strong> De flesta män får rösta till 2:a kammaren (högerns kompromiss)</p>
<p><strong>1914:</strong> Bondetåget - konservativ motreaktion</p>
<p><strong>1917:</strong> Hungerkravaller → liberal+socialdemokratisk regering</p>
<p><strong>1918:</strong> Revolutioner i Europa skrämmer högern → de ger efter</p>
<p><strong>1919:</strong> Allmän och lika rösträtt för alla, män och kvinnor</p>
<p><strong>1921:</strong> Första valet med nya reglerna</p>
</div>
</div>`},
{title: "Minoritetspolitik - assimilering vs exkludering", content: `
<div class="connection-box">
<table class="comparison-table">
<tr><th>Grupp</th><th>Strategi</th><th>Verktyg</th></tr>
<tr><td>Tornedalingar</td><td>Assimilering (göra svenska)</td><td>Förbud mot meänkieli i skolan</td></tr>
<tr><td>Samer</td><td>"Lapp ska va lapp" + assimilering</td><td>Nomadskolor, tvångsförflyttning</td></tr>
<tr><td>Romer</td><td>Exkludering (stänga ute)</td><td>Nekades skolplats, sterilisering</td></tr>
<tr><td>Judar</td><td>Emancipation (1838-1870)</td><td>Medborgerliga rättigheter</td></tr>
</table>
<p><em>Liberalt genombrott → bättre för judar. Nationalism → sämre för samiska/finska grupper.</em></p>
</div>`},
{title: "Kvinnorörelsens tre faser", content: `
<div class="connection-box">
<h4>Fas 1: Rättsliga reformer (1800-talets mitt)</h4>
<ul><li>Arvsrätt, myndigförklaring, rätt till egen inkomst</li></ul>
<h4>Fas 2: Politiska rättigheter (sekelskiftet 1900)</h4>
<ul><li>Kampen för rösträtt (suffragetter, Landsföreningen)</li>
<li>Seger 1919 i Sverige</li></ul>
<h4>Fas 3: Ekonomisk jämställdhet (1900-talet)</h4>
<ul><li>Enförsörjaridealet dominerar till 1960-talet</li>
<li>Dagis, föräldraförsäkring, lika lön</li></ul>
</div>`},
];


// ===== SUMMARY DATA =====
const summaryData = [
{title: "Politiska ideologier", icon: "&#128218;", content: `
<p>Genom upplysningen och revolutionerna föddes den moderna politiska debatten. Tre ideologier växte fram:</p>
<ul>
<li><strong>Liberalism:</strong> Frihet, individens rättigheter, fri marknad, mot ståndsprivilegier. Adam Smith, J.S. Mill. Stöd: medelklass.</li>
<li><strong>Konservatism:</strong> Tradition, stabilitet, samhället som familj, långsam förändring. Edmund Burke. Stöd: kung, adel, kyrka.</li>
<li><strong>Socialism:</strong> Jämlikhet, gemensamt ägande, arbetarklassens frigörelse. Karl Marx. Stöd: arbetare.</li>
</ul>
<p>Ideologierna påverkade varandra: socialliberalism, socialdemokrati och socialkonservatism uppstod.</p>
`},
{title: "Nationalism & nationsbyggen", icon: "&#127758;", content: `
<p>Under 1800-talet växte tanken att varje folk med gemensamt språk/kultur har rätt till egen stat.</p>
<ul>
<li><strong>Italien:</strong> Enades genom Sardinien-Piemonte + Garibaldi (1860-tal)</li>
<li><strong>Tyskland:</strong> Enades ovanifrån av Bismarck genom tre krig (1864-71)</li>
<li><strong>Balkan:</strong> Grekland, Serbien m.fl. bröt sig från Osmanska riket</li>
<li><strong>USA:</strong> Nationsbygge genom västexpansion, inbördeskrig (1861-65), 'amerikanska drömmen'</li>
</ul>
<p>Folkskolan blev ett viktigt verktyg för att skapa nationell identitet.</p>
`},
{title: "Sverige moderniseras", icon: "&#127480;&#127466;", content: `
<p>Efter förlusten av Finland 1809 övergick Sverige från krigarnation till fredligt uppbyggnadsarbete:</p>
<ul>
<li><strong>Jordbruket:</strong> Skiftet, bättre redskap, potatis → spannmålsexport</li>
<li><strong>Befolkning:</strong> Fördubbling 1800-1870 (2,3→4,2 milj)</li>
<li><strong>Transporter:</strong> Ångbåtar, Göta kanal, järnvägar (1862)</li>
<li><strong>Liberalt genombrott:</strong> Folkskola, näringsfrihet, riksdagsreform</li>
<li><strong>Industriellt genombrott (1890-tal):</strong> Stål, pappersmassa, snilleindustrier</li>
<li><strong>Folkrörelser:</strong> Frikyrkorna, nykterhetsrörelsen, arbetarrörelsen</li>
</ul>
`},

{title: "Kvinnans ställning", icon: "&#9792;", content: `
<p>Från omyndighet till medborgarskap - en lång kamp:</p>
<ul>
<li>Före 1800-talet: omyndig, förmyndare (far/man) bestämmer, hemgift krävs</li>
<li>'Hemmets ängel': borgerligt ideal där kvinnan = hem, mannen = arbete</li>
<li>Reformer: 1845 arvsrätt, 1860-tal myndig (ogift), 1870-tal egen inkomst</li>
<li>Ibsens 'Ett dockhem' (1879) - debatt om äktenskapet</li>
<li>Kvinnorörelsen: Sophie Adlersparre (1873), rösträttsrörelsen</li>
<li>1919: Rösträtt + gifta kvinnor myndiga</li>
<li>Enförsörjarideal dominerar till 1960-talet, sedan tvåförsörjarfamilj</li>
</ul>
`},
{title: "Minoriteter i Sverige", icon: "&#127757;", content: `
<p>Sveriges fem nationella minoriteter: samer, tornedalingar, sverigefinnar, romer, judar.</p>
<ul>
<li><strong>Judar:</strong> Judereglementet (1782) → emancipation (1838-70) → östjudar och antisemitism</li>
<li><strong>Samer:</strong> 'Lapp ska va lapp', nomadskolor, tvångsförflyttningar, förlorade marker</li>
<li><strong>Tornedalingar:</strong> Försvenskningspolitik ca 1860-1960, meänkieli förbjudet i skolan</li>
<li><strong>Romer:</strong> Resande (sedan 1512) + kalderash (sent 1800-tal). Svår diskriminering, sterilisering</li>
</ul>
<p>Assimilering (tornedalingar/samer) vs exkludering (romer). Vitbok 2014.</p>
`},
{title: "Imperialismen", icon: "&#127759;", content: `
<p>1870-1914: Europeiska stormakter delade upp Afrika och södra Asien.</p>
<ul>
<li><strong>Drivkrafter:</strong> Råvaror, marknader, nationalism, rasism (socialdarwinism)</li>
<li><strong>Teknik:</strong> Kulspruta, ångbåt, telegraf, kinin</li>
<li><strong>Afrika:</strong> Nästan helt uppdelat. Kongo-katastrofen. Etiopien enda fria.</li>
<li><strong>Asien:</strong> Indien 'juvelen i kronan', opiumkriget mot Kina, Japan moderniseras</li>
<li><strong>USA:</strong> Ekonomisk imperialism utan formella kolonier (Latinamerika)</li>
</ul>
<p>Legitimering: 'Den vita mannens börda' och socialdarwinism.</p>
`},
{title: "Första världskriget", icon: "&#128163;", content: `
<p>1914-1918: Europas katastrof.</p>
<ul>
<li><strong>Orsaker:</strong> Allianser, nationalism, kolonialkonkurrens, kapprustning</li>
<li><strong>Utlösande:</strong> Mordet i Sarajevo 28 juni 1914 → 'svarta veckan'</li>
<li><strong>Västfronten:</strong> Skyttegravskrig, kulsprutor, giftgas. Knappt rörlig.</li>
<li><strong>Vändpunkt:</strong> USA med 1917, stridsvagnar 1918</li>
<li><strong>Slut:</strong> 11 november 1918. 10+ miljoner soldater döda.</li>
<li><strong>Fred:</strong> Versailles 1919. Hårda villkor för Tyskland.</li>
<li><strong>Konsekvenser:</strong> Kejsardömen föll, demokrati spreds, nya stater, kommunism i Ryssland</li>
</ul>
`},
{title: "Ryska revolutionen", icon: "&#9773;", content: `
<p>Från tsarvälde till kommunistisk diktatur:</p>
<ul>
<li>Ryssland: ålderdomligt, tsar styr enväldigt, fattiga bönder, liten opposition</li>
<li>WWI: nederlag efter nederlag, svält, desertering</li>
<li><strong>Februari 1917:</strong> Arbetare + soldater → tsar abdikerar → liberal regering</li>
<li><strong>Oktober 1917:</strong> Lenin/bolsjevikerna stormar Vinterpalatset, tar makten</li>
<li>Löften: fred, bröd, jord. Men förlorar valet → upplöser parlament → diktatur</li>
<li>Inbördeskrig 1918-22 → Sovjetunionen utropas 1922</li>
</ul>
`},
{title: "Demokratins genombrott", icon: "&#9878;", content: `
<p>Från privilegierade till allmän rösträtt:</p>
<ul>
<li><strong>Frankrike:</strong> 1792 (kortvarigt), 1848, permanent efter 1870</li>
<li><strong>Tyskland:</strong> 1871 - alla män, men kejsaren styr ändå</li>
<li><strong>Storbritannien:</strong> Gradvis utvidgning 1867, 1884. Hemliga val.</li>
<li><strong>Sverige:</strong> 1865 (25% män), 1907 (flesta män), 1919 (alla)</li>
<li><strong>Kvinnor:</strong> Finland & Norge före 1914. Övriga efter WWI.</li>
</ul>
<p>Arbetarrörelsen (fackföreningar + partier) var avgörande drivkraft.</p>
`},
];
