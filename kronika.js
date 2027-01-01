/* Rakovník v čase | Správa pohlednic
   Nový článek vložte na začátek pole. Prvních pět patří do úvodní řady,
   všechny další do archivu. Každý záznam má vlastní, neměnné id.
   U obrázku použijte klíč ze sady snímků nebo cestu k souboru ze hry
   (např. '/nova-ulice.webp'). Nadpis má 2 až 4 slova, popisek 2 až 3 věty.
   V poli text jsou volitelné odstavce pro celý článek. */
const pohlednice = [
  {
    id:'okruh', obrazek:'den', obdobi:'Dnes', nadpis:'Setkání u Moráku',
    alt:'Husovo náměstí s Mariánským sloupem, zvonicí a kostelem svatého Bartoloměje',
    popisek:'U Mariánského sloupu na vás čeká kronikářka Ludmila. První stopa vede ke kostelu svatého Bartoloměje.',
    text:['Mariánskému sloupu na Husově náměstí se v Rakovníku říká Morák. Vydejte se od něj ke kostelu a projděte Pražskou bránou. Z ochozu Vysoké brány pak uvidíte, kudy jste šli.']
  },
  {
    id:'tanec', obrazek:'sal', obdobi:'1985', nadpis:'Poslední tanec',
    alt:'Taneční páry a kapela na pódiu ve velkém sále Dělnického domu',
    popisek:'V Dělnickém domě hraje kapela a na parketu se tančí. Po plese se vydáte za sousedy zjistit, co se té noci stalo.',
    text:['Filmová scéna vás zavede do sálu, který už v Rakovníku nenajdete. V misi pomůžete muzikantům odnést nástroje k sokolovně a vyslechnete lidi z okolních domů.']
  },
  {
    id:'povoden', obrazek:'water9', obdobi:'1872', nadpis:'Velká voda',
    alt:'Zaplavené náměstí při herní rekonstrukci povodně v květnu 1872',
    popisek:'Potok se vylil z břehů. Stihnete varovat obyvatele čtyř domů a dovést je do suchého kouta náměstí?',
    text:['Kudy se voda dostala do města? Po návratu k Lubenské bráně vyznačíte, kam až hladina vystoupala. Hra ukazuje odhad rozsahu povodně. Osudy lidí, které potkáte, patří k příběhu.']
  },
  {
    id:'kostel', obrazek:'fire8', obdobi:'1422', nadpis:'Kdo zapálil kostel?',
    alt:'Hořící střecha kostela a dřevěné opevnění v herní scéně z roku 1422',
    popisek:'Nad kostelem svatého Bartoloměje stoupá dým. Tři svědci popisují požár každý jinak. Čí výpověď zapíšete do kroniky?',
    text:['Než začnete pátrat, odneste z kostela tři předměty. Při rozhovorech pak rozlišujte, co lidé viděli na vlastní oči a co znají jen z doslechu.']
  },
  {
    id:'podstavec', obrazek:'pomnik', obdobi:'1985 a 1989', nadpis:'Prezident na podstavci',
    alt:'Lidé před zahaleným pomníkem ve filmové scéně z roku 1985',
    popisek:'Film zachycuje odhalení pomníku Klementa Gottwalda. V prosinci 1989 se do parku vrátíte s peticí za jeho odstranění.',
    text:['Tam, kde dnes stojí bronzoví koně, najdete v minulosti jiný pomník. Oslovte lidi v parku a pomozte jeřábníkovi připravit místo pro odvoz sochy.']
  },
  {
    id:'skola', obrazek:'era', obdobi:'1802', nadpis:'Škola před kostelem',
    alt:'Pohled přes náměstí na budovu někdejší školy před kostelem',
    popisek:'Od Mariánského sloupu dnes vidíte přímo ke kostelu. V roce 1802 vám ve výhledu stála škola.',
    text:['Postavte se v modelu na náměstí a podívejte se směrem ke zvonici. Před kostelem svatého Bartoloměje si všimněte nízké budovy s řadou oken.','Když na ose posunete rok do současnosti, uvidíte místo školy volný prostor. Zkuste stejný pohled najít při příští procházce městem.']
  },
  {
    id:'ulice', obrazek:'fall', obdobi:'19. století', nadpis:'V cylindru na náměstí',
    alt:'Dvě postavy v dobových šatech na podzimním náměstí',
    popisek:'Jak se chodilo po náměstí před dvěma sty lety? Při cestě časem se promění i oblečení vaší postavy.',
    text:['Vstupte z mapy do ulic a všimněte si, co máte na sobě. Při další návštěvě zvolte jiné století. Vedle střihu kabátu se mění i výlohy a doprava v ulicích.','U domů, ke kterým se nedochovala fotografie, uvidíte jednu z možných podob průčelí.']
  },
  {
    id:'advent', obrazek:'advent', obdobi:'Současnost', nadpis:'Advent na náměstí',
    alt:'Vánoční strom a stánky na zasněženém Husově náměstí',
    popisek:'V zimním Rakovníku svítí před radnicí vánoční strom. Najdete mezi stánky zvoničku a betlém?',
    text:['V mapě zvolte Dnes a v nabídce počasí nastavte zimu a podvečer. Od radnice se vydejte mezi stánky. Jejich rozmístění vychází ze záběrů rakovnického adventu.']
  },
  {
    id:'hlasy', obrazek:'market', obdobi:'Současnost', nadpis:'Hlasy za výlohou',
    alt:'Hráč před lékárnou na Husově náměstí',
    popisek:'Zastavte se před lékárnou a zapněte zvuk. Další rozhovory si můžete poslechnout v hospodě nebo na policii.',
    text:['Na mapě zvolte současnost a vydejte se pěšky k některému z podniků. U vchodu se zobrazí možnosti rozhovoru. Když se žádná nenabídne, popojděte až ke dveřím.']
  }
];
