const recipes = [
  {
    title: "Apfelstrudel",
    description: "Dessert • Mittel • 2 Std. 5 Min.",
    img: "/images/apfelstrudel.png",
    url: "apfelstrudel.html"
  },
  {
    title: "Bananenbrot",
    description: "Kuchen • Mittel • 1 Std. 5 Min. ",
    img: "/images/bananenbrot.png",
    url: "bananenbrot.html"
  },
  {
    title: "Vegane Brownies",
    description: "Kuchen • Mittel • 55 Min.",
    img: "/images/browniesvegan.png",
    url: "browniesvegan.html"
  },
  {
    title: "Brokkolisuppe",
    description: "Veggie • Leicht • 45 Min.",
    img: "/images/brokkolisuppe.png",
    url: "brokkolisuppe.html"
  },
  {
    title: "Tomatensuppe",
    description: "Veggie • Leicht • 20 Min.",
    img: "/images/tomatensuppe.png",
    url: "tomatensuppe.html"
  },
  {
    title: "Thai Curry Suppe",
    description: "Veggie • Leicht • 30 Min.",
    img: "/images/thaicurrysuppe.png",
    url: "thaisuppe.html"
  },
  {
    title: "Fleischbällchen Toskana",
    description: "Veggie/Fleisch • Leicht • 55 Min.",
    img: "/images/toskana.png",
    url: "toskana.html"
  },
  {
    title: "Gefüllte Paprika mit Hack",
    description: "Veggie/Fleisch • Mittel • 1 Std. 15 Min.",
    img: "/images/gefülltepaprika.png",
    url: "gefuelltepaprikahack.html"
  },
  {
    title: "Tortellini Auflauf",
    description: "Veggie/Fleisch • Mittel • 50 Min.",
    img: "/images/tortelliniauflauf.png",
    url: "tortelliniauflauf.html"
  },
  {
    title: "Kartoffelgulasch mit Würstchen",
    description: "Veggie/Fleisch • Mittel • 25 Min.",
    img: "/images/kartoffelgulasch.png",
    url: "kartoffelgulasch_mit_wuerstchen.html"
  },
  {
    title: "Würstchengulasch",
    description: "Fleisch • Leicht • 20 Min.",
    img: "/images/wuerstchengulasch.png",
    url: "wuerstchengulasch.html"
  },
  {
    title: "Paprika-Reispfanne mit Joghurtsauce",
    description: "Veggie/Fleisch • Mittel • 45 Min.",
    img: "/images/reispfanne.png",
    url: "reispfanne.html"
  },
  {
    title: "Currysuppe",
    description: "Veggie • Leicht • 15 Min.",
    img: "/images/currysuppe.png",
    url: "currysuppe.html"
  },
  {
    title: "Zitronenrisotto",
    description: "Veggie • Mittel • 29 Min.",
    img: "/images/zitronenrisotto.png",
    url: "zitronenrisotto.html"
  },
  {
    title: "Gnocchi Auflauf",
    description: "Veggie/Fleisch • Mittel • 35 Min.",
    img: "/images/gnocchiauflauf.png",
    url: "gnocchiauflauf.html"
  },
  {
    title: "Portobello Caprese",
    description: "Veggie • Leicht • 20 Min.",
    img: "/images/portobello.png",
    url: "portobello.html"
  },
  {
    title: "Bandnudeln mit Spinat und Lachs",
    description: "Fisch • Leicht • 20 Min.",
    img: "/images/pastalachsspinat.png",
    url: "bandnudelnlachsspinat.html"
  },
  {
    title: "Spaghetti mit Kirschtomaten und Garnelen",
    description: "Fisch • Leicht • 30 Min.",
    img: "/images/pastagarnelen.png",
    url: "spaghettigarnelen.html"
  },
  {
    title: "Wirsingrouladen",
    description: "Veggie • Mittel • 55 Min.",
    img: "/images/wirsingroulade.png",
    url: "wirsingroulade.html"
  },
  {
    title: "Spitzkohlcurry",
    description: "Veggie • Leicht • 25 Min.",
    img: "/images/spitzkohlcurry.png",
    url: "spitzkohlcurry.html"
  },
  {
    title: "Cannelloni mit Spargel",
    description: "Veggie/Fleisch • Leicht • 30 Min.",
    img: "/images/cannellonispargel.png",
    url: "cannellonispargel.html"
  },
  {
    title: "Pasta mit Wirsing",
    description: "Veggie • Leicht • 30 Min.",
    img: "/images/wirsingpasta.png",
    url: "wirsingpasta.html"
  },
  {
    title: "Albondigas",
    description: "Veggie/Fleisch • Leicht • 30 Min.",
    img: "/images/albondigas.png",
    url: "albondigas.html"
  },
  {
    title: "Pilzrisotto",
    description: "Veggie • Mittel • 20 Min.",
    img: "/images/pilzrisotto.png",
    url: "pilzrisotto.html"
  },
  {
    title: "Tomate Mozzarella Gnocchi",
    description: "Veggie • Leicht • 20 Min.",
    img: "/images/gnocchimozzarella.png",
    url: "gnocchitomatemozarella.html"
  },
  {
    title: "Fenchel nepalesisch",
    description: "Veggie • Leicht • 20 Min.",
    img: "/images/fenchelnepalesisch.png",
    url: "fenchelnepalesisch.html"
  },
  {
    title: "Spargel in rosa Basilikum-Sauce",
    description: "Veggie/Fleisch • Leicht • 30 Min.",
    img: "/images/spargelkaesebasilikum.png",
    url: "spargelkaesesauce.html"
  },
  {
    title: "Auberginen-Curry mit Joghurtsauce",
    description: "Veggie • Leicht • 20 Min.",
    img: "/images/aubergerinencurry.png",
    url: "auberginencurry.html"
  },
  {
    title: "Couscouspfanne",
    description: "Veggie • Leicht • 25 Min.",
    img: "/images/couscouspfanne.png",
    url: "couscouspfanne.html"
  },
  {
    title: "Borsch",
    description: "Veggie/Fleisch • Mittel • 35 Min.",
    img: "/images/borsch.png",
    url: "borsch.html"
  },
  {
    title: "Kohlrabi mit Sahnesauce",
    description: "Veggie • Leicht • 40 Min.",
    img: "/images/kohlrabigemuese.png",
    url: "kohlgemuese.html"
  },
  {
    title: "Ratatouille",
    description: "Veggie • Mittel • 30 Min.",
    img: "/images/ratatouille.png",
    url: "ratatouille.html"
  },
  {
    title: "Reibekuchen / Kartoffelpuffer",
    description: "Veggie • Leicht • 30 Min.",
    img: "/images/kartoffelpuffer.png",
    url: "reibekuchen.html"
  },
  {
    title: "Frikadellen",
    description: "Fleisch • Leicht • 25 Min.",
    img: "/images/frikadelle.png",
    url: "frikadellen.html"
  },
  {
    title: "Spargelcremesuppe",
    description: "Veggie • Mittel • 30 Min.",
    img: "/images/spargelcremesuppe.png",
    url: "spargelcremesuppe.html"
  },
  {
    title: "Feine Linsensuppe",
    description: "Fleisch • Mittel • 50 Min.",
    img: "/images/linsensuppe.png",
    url: "linsensuppe.html"
  },
  {
    title: "Enchiladas",
    description: "Veggie/Fleisch • Mittel • 1 Std. 15 Min.",
    img: "/images/enchiladas.png",
    url: "enchiladas.html"
  },
  {
    title: "Spargelrisotto",
    description: "Veggie • Mittel • 55 Min.",
    img: "/images/spargelrisotto.png",
    url: "spargelrisotto.html"
  },
  {
    title: "Buntes Ofengemüse",
    description: "Veggie • Leicht • 55 Min.",
    img: "/images/ofengemuese.png",
    url: "buntesofengemuese.html"
  },
  {
    title: "Pasta Spargel",
    description: "Veggie • Leicht • 25 Min.",
    img: "/images/pastaspargel.png",
    url: "spargelpasta.html"
  },
  {
    title: "Würziger Couscoussalat",
    description: "Veggie • Leicht • 35 Min.",
    img: "/images/couscoussalat.png",
    url: "couscoussalat.html"
  },
  {
    title: "Inkasalat mit Avocado und Quinoa",
    description: "Veggie • Mittel • 35 Min.",
    img: "/images/inkasalat.png",
    url: "inkasalat.html"
  },
  {
    title: "Mediterraner Kichererbsensalat",
    description: "Veggie • Mittel • 20 Min.",
    img: "/images/kichererbsensalat.png",
    url: "kichererbsensalat.html"
  },
  {
    title: "Tortellinisalat",
    description: "Veggie/Fleisch • Mittel • 30 Min.",
    img: "/images/tortelonisalat.png",
    url: "tortellinisalat.html"
  },
  {
    title: "Bulgursalat",
    description: "Veggie • Leicht • 1 Std. 30 Min.",
    img: "/images/bulgursalat.png",
    url: "bulgursalat.html"
  },
  {
    title: "Guacamole",
    description: "Veggie • Leicht • 15 Min.",
    img: "/images/guacamole.png",
    url: "guacamole.html"
  },
  {
    title: "Rote Bete mit Schafskäse",
    description: "Veggie • Leicht • 15 Min.",
    img: "/images/rotebeteschafskaese.png",
    url: "rotebeteschafskaese.html"
  },
  {
    title: "Kartoffelsalat",
    description: "Veggie • Mittel • 40 Min.",
    img: "/images/kartoffelsalat.png",
    url: "kartoffelsalat.html"
  },
  {
    title: "Tzatziki",
    description: "Veggie • Leicht • 10 Min.",
    img: "/images/tzaziki.png",
    url: "tzatziki.html"
  },
  {
    title: "Rhabarber Kompott",
    description: "Dessert • Leicht • 20 Min.",
    img: "/images/rhababerkompott.png",
    url: "rhabarberkompott.html"
  },
  {
    title: "Crumble",
    description: "Dessert • Leicht • 20 Min.",
    img: "/images/applecrumble.png",
    url: "applecrumble.html"
  },
  {
    title: "Spaghetti-Eis Dessert",
    description: "Dessert • Leicht • 30 Min.",
    img: "/images/spaghettieisdessert.png",
    url: "spaghettieisdessert.html"
  },
  {
    title: "Raffaello-Creme",
    description: "Dessert • Leicht • 30 Min.",
    img: "/images/raffaellocreme.png",
    url: "raffaellocreme.html"
  },
  {
    title: "Gebackene Banane",
    description: "Dessert • Leicht • 10 Min.",
    img: "/images/gebackenebanane.png",
    url: "gebackenebanane.html"
  },
  {
    title: "Käsekuchen",
    description: "Kuchen • Leicht •  1 Std 30 Min.",
    img: "/images/kasekuchen.png",
    url: "kaesekuchen.html"
  },
  {
    title: "Donauwelle",
    description: "Kuchen • Mittel • 1 Std. 35 Min.",
    img: "/images/daunauwelle.png",
    url: "donauwelle.html"
  },
  {
    title: "Möhrenkuchen",
    description: "Kuchen • Mittel • 1 Std. 15 Min.",
    img: "/images/moehrenkuchen.png",
    url: "moehrenkuchen.html"
  },
  {
    title: "Bienenstich",
    description: "Kuchen • Mittel • 1 Std. 5Min.",
    img: "/images/bienenstich.png",
    url: "bienenstich.html"
  },
  {
    title: "Rhabarberkuchen",
    description: "Kuchen • Mittel • 1 Std. 20 Min.",
    img: "/images/rhababerkuchen.png",
    url: "rhabarberkuchen.html"
  },
  {
    title: "Kirschkuchen mit Streuseln",
    description: "Kuchen • Mittel • 1 Std. 30 Min.",
    img: "/images/kirschstreusel.png",
    url: "streuselkirschkuchen.html"
  },
  {
    title: "Zimtschnecken",
    description: "Kekse • Mittel • 1 Std. 30 Min.",
    img: "/images/zimtschnecken.png",
    url: "zimtschnecken.html"
  },
  {
    title: "Schokokuchen",
    description: "Kuchen • Leicht • 50 Min.",
    img: "/images/klassischschokokuchen.png",
    url: "klassischschokokuchen.html"
  },
  {
    title: "Apfelkuchen mit Streuseln",
    description: "Kuchen • Leicht • 1 Std. 20 Min.",
    img: "/images/apfelstreusel.png",
    url: "apfelkuchenstreusel.html"
  },
  {
    title: "Russischer Zupfkuchen",
    description: "Kuchen • Leicht • 1 Std. 35 Min.",
    img: "/images/zupfkuchen.png",
    url: "zupfkuchen.html"
  },
  {
    title: "Windebeutel-Torte",
    description: "Torte • Schwer • 1 Std. 35 Min.",
    img: "/images/windbeuteltorte.png",
    url: "windbeuteltorte.html"
  },
  {
    title: "Kürbiskuchen / Pumpkin Pie",
    description: "Kuchen • Mittel • 2 Std. 30 Min.",
    img: "/images/kuerbiskuchen.png",
    url: "kuerbiskuchen.html"
  },
  {
    title: "Saftiger Apfelkuchen",
    description: "Kuchen • Leicht • 1 Std. 35 Min.",
    img: "/images/apfelsaftig.png",
    url: "apfelkuchen.html"
  },
  {
    title: "Schwarzwälder Kirschtorte",
    description: "Torte • Schwer • 1 Std. 35 Min.",
    img: "/images/schwarzwaelderkirsch.png",
    url: "schwarzwaelderkirschtorte.html"
  },
  {
    title: "Zitronenkuchen",
    description: "Kuchen • Leicht • 55 Min.",
    img: "/images/Zitronenkuchen.png",
    url: "zitronenkuchen.html"
  },
  {
    title: "Giotto Torte",
    description: "Torte • Leicht • 30 Min.",
    img: "/images/giottotorte.png",
    url: "giottotorte.html"
  },
  {
    title: "Yogurette Torte",
    description: "Torte • Schwer • 1 Std. 0 Min.",
    img: "/images/yogurettetorte.png",
    url: "yogurettetorte.html"
  },
  {
    title: "Zimtschnecken Kekse",
    description: "Kekse • Mittel • 1 Std. 50 Min.",
    img: "/images/zimtkekse.png",
    url: "zimtschneckenkekse.html"
  },
  {
    title: "Saftiger Schokokuchen",
    description: "Kuchen • Leicht • 55 Min.",
    img: "/images/schokosaftig.png",
    url: "schokokuchensaftig.html"
  },
  {
    title: "Fantakuchen",
    description: "Kuchen • Leicht • 1 Std. 55 Min.",
    img: "/images/fantakuchen.png",
    url: "fantakuchen.html"
  },
  {
    title: "Erdbeer-Mascarpone Torte",
    description: "Torte • Mittel • 1 Std. 45 Min.",
    img: "/images/erdbeermascarpone.png",
    url: "erdbeermascarpone.html"
  },
  {
    title: "Philadelphia Torte",
    description: "Torte • Mittel • 1 Std. 15 Min.",
    img: "/images/philadelphia.png",
    url: "philadelphiatorte.html"
  },
  {
    title: "Zwetschgenkuchen",
    description: "Kuchen • Mittel • 1 Std. 15 Min.",
    img: "/images/zwetschgenkuchen.png",
    url: ".zwetschgenkuchenhtml"
  },
  {
    title: "Vanillekipferl",
    description: "Kekse • Mittel • 1 Std. 50 Min.",
    img: "/images/vanillekipferl.png",
    url: "vanillekipferl.html"
  },
  {
    title: "Zitronentorte",
    description: "Torte • Schwer • 1 Std. 55 Min.",
    img: "/images/Zitronentorte.png",
    url: "zitronentorte.html"
  },
  {
    title: "Red Velvet Kuchen",
    description: "Kuchen • Schwer • 1 Std. 15 Min.",
    img: "/images/redvelvet.png",
    url: "redvelvet.html"
  },
  {
    title: "Mandarinen-Schmandkuchen",
    description: "Kuchen • Mittel • 1 Std. 30 Min.",
    img: "/images/mandarineschmand.png",
    url: "schmandmandarine.html"
  },
  {
    title: "Kokosmakronen",
    description: "Kekse • Mittel • 1 Std. 20 Min.",
    img: "/images/kokosmakronen.png",
    url: "kokosmakronen.html"
  },
  {
    title: "Tarte au Chokolat / Schokokuchen",
    description: "Kuchen • Leicht • 55 Min.",
    img: "/images/TarteauChokolat.png",
    url: "tarteauchocolat.html"
  },
  {
    title: "Schoko-Birnen-Kuchen",
    description: "Kuchen • Mittel • 2 Std. 10 Min.",
    img: "/images/schokobirne.png",
    url: "schokobirne.html"
  },
  {
    title: "Blinis / Russische Crepes ",
    description: "Dessert • Leicht • 30 Min.",
    img: "/images/blinis.png",
    url: "blinis.html"
  },
  {
    title: "Waffeln",
    description: "Dessert • Leicht • 45 Min.",
    img: "/images/waffeln.png",
    url: "waffeln.html"
  },
  {
    title: "Glutenfreie Waffeln",
    description: "Dessert • Leicht • 45 Min.",
    img: "/images/waffelnglutenfrei.png",
    url: "waffelnglutenfrei.html"
  },
  {
    title: "Vegane Waffeln",
    description: "Dessert • Leicht • 45 Min.",
    img: "/images/waffelnvegan.png",
    url: "waffelnvegan.html"
  },
  {
    title: "Feiner Apfelkuchen",
    description: "Kuchen • Leicht • 55 Min.",
    img: "/images/apfelkuchenfein.png",
    url: "feiner_apfelkuchen.html"
  },
  {
    title: "Quark-Streuselkuchen",
    description: "Kuchen • Mittel • 55 Min.",
    img: "/images/quarkstreusel.png",
    url: "quarkstreusel.html"
  },
  {
    title: "Buttermilch-Kokos Kuchen",
    description: "Kuchen • Leicht • 45 Min.",
    img: "/images/kokosbuttermilch.png",
    url: "buttermilchkokos.html"
  },
  {
    title: "Kirsch-Schmand-Kuchen",
    description: "Kuchen • Mittel • 1 Std. 0 Min.",
    img: "/images/kirschschmand.png",
    url: "kirschschmand.html"
  },
  {
    title: "Maulwurfkuchen",
    description: "Kuchen • Mittel • 1 Std. 15 Min.",
    img: "/images/maulwurfkuchen.png",
    url: "maulwurfkuchen.html"
  },
  {
    title: "Heidesand",
    description: "Kekse • Mittel • 1 Std. 50 Min.",
    img: "/images/heidesand.png",
    url: "heidesand.html"
  },
  {
    title: "Engelsaugen",
    description: "Kekse • Mittel • 1 Std. 50 Min.",
    img: "/images/engelsaugen.png",
    url: "engelsaugen.html"
  },
  {
    title: "Syrniki / Russische Quark-Pfannkuchen",
    description: "Dessert • Leicht • 30 Min.",
    img: "/images/syrniki.png",
    url: "syrniki.html"
  },
  {
    title: "Oreschki / Russische Zaubernüsse",
    description: "Dessert • Mittel • XX Min.",
    img: "/images/oreschki.png",
    url: "oreschki.html"
  },
  {
    title: "Quinoa-Power-Salat mit Avocado",
    description: "Veggie • Mittel • 30 Min.",
    img: "/images/quinoapower.png",
    url: "quinoapower.html"
  },
  {
    title: "Belugalinsen Salat",
    description: "Veggie • Leicht • 20 Min.",
    img: "/images/belugasalat.png",
    url: "belugasalat.html"
  },
  {
    title: "Nudelsalat",
    description: "Veggie • Mittel • 20 Min.",
    img: "/images/nudelsalat.png",
    url: "nudelsalat.html"
  },
  {
    title: "Salat mit rote Linsen und rote Bete",
    description: "Veggie • Mittel • 35 Min.",
    img: "/images/linsenbetesalat.png",
    url: "linsenbetesalat.html"
  },
  {
    title: "Okroschka",
    description: "Veggie/Fleisch • Leicht • 30 Min.",
    img: "/images/okroschka.png",
    url: "okroschka.html"
  },
  {
    title: "Kürbissuppe",
    description: "Veggie • Mittel • 50 Min.",
    img: "/images/kuerbissuppe.png",
    url: "kuerbissuppe.html"
  },
  {
    title: "Gulaschsuppe",
    description: "Fleisch • Schwer • 1 Std. 50 Min.",
    img: "/images/gulaschsuppe.png",
    url: "gulaschsuppe.html"
  },
  {
    title: "Pikante Thai Suppe",
    description: "Veggie/Fleisch • Mittel • 30 Min.",
    img: "/images/thaisuppepikant.png",
    url: "thaisuppepikant.html"
  },
  {
    title: "Paprika mit Bulgur",
    description: "Veggie • Mittel • 55 Min.",
    img: "/images/paprikabulgur.png",
    url: "paprikabulgur.html"
  },
  {
    title: "Fenchel überbacken",
    description: "Veggie • Leicht • 35 Min.",
    img: "/images/fenchelueberbacken.png",
    url: "fenchelueberbacken.html"
  },  
  {
    title: "Gefüllte Champignons",
    description: "Veggie/Fleisch • Leicht • 45 Min.",
    img: "/images/gefuelltechampignons.png",
    url: "gefuelltechampignons.html"
  },
  {
    title: "Lachs aus dem Ofen",
    description: "Fisch • Leicht • 45 Min.",
    img: "/images/lachsofen.png",
    url: "lachsofen.html"
  },
  {
    title: "Kabeljau mit Senfsauce",
    description: "Fisch • Mittel • 55 Min.",
    img: "/images/kabeljausenf.png",
    url: "kabeljausenf.html"
  },
  {
    title: "Gebratener Reis",
    description: "Veggie/Fleisch • Leicht • 35 Min.",
    img: "/images/gebratenerreis.png",
    url: "gebratenerreis.html"
  },
  {
    title: "Kohlrabieintopf mit Cabanossi",
    description: "Fleisch • Leicht • 30 Min.",
    img: "/images/kohlrabicabanossi.png",
    url: "kohlrabicabanossi.html"
  },
  {
    title: "Zucchinirolle mit Schafskäse",
    description: "Veggie • Leicht • 35 Min.",
    img: "/images/zucchinirolle.png",
    url: "zucchinirolle.html"
  },
  {
    title: "Curry-Nudelsalat",
    description: "Veggie • Leicht • 30 Min.",
    img: "/images/currysalat.png",
    url: "currysalat.html"
  },
  {
    title: "Kohl mit Hackfleisch",
    description: "Veggie/Fleisch • Mittel • 1 Std. 10 Min.",
    img: "/images/kohlhack.png",
    url: "kohlhack.html"
  },
  {
    title: "Spinatlasagne",
    description: "Veggie • Mittel • 1 Std. 15 Min.",
    img: "/images/spinatlasagne.png",
    url: "spinatlasagne.html"
  },
  {
    title: "Gnocchi in Spinatkäse-Sauce",
    description: "Veggie • Leicht • 20 Min.",
    img: "/images/gnocchispinatsauce.png",
    url: "gnocchispinatsauce.html"
  },
  {
    title: "Parmigiana di Melanzane",
    description: "Veggie • Mittel • 1 Std. 25 Min.",
    img: "/images/parmigiana.png",
    url: "parmigiana.html"
  },
  {
    title: "Miesuppe",
    description: "Veggie/Fleisch • Mittel • 45 Min.",
    img: "/images/miesuppe.png",
    url: "miesuppe.html"
  },
  {
    title: "Mexikanische Gemüsesuppe",
    description: "Veggie • Leicht • 45 Min.",
    img: "/images/mexikosuppe.png",
    url: "mexikosuppe.html"
  },
  {
    title: "Gebackene Auberginen",
    description: "Veggie • Leicht • 1 Std. 15 Min.",
    img: "/images/gebackeneaubergine.png",
    url: "gebackeneaubergine.html"
  },
  {
    title: "Cannelloni mit Spinat",
    description: "Veggie • Mittel • 1 Std. 20 Min.",
    img: "/images/cannellonispinat.png",
    url: "cannellonispinat.html"
  },
  {
    title: "Kartoffelsuppe",
    description: "Veggie/Fleisch • Leicht • 30 Min.",
    img: "/images/kartoffelsuppe.png",
    url: "kartoffelsuppe.html"
  },
  {
    title: "Ofenkürbis",
    description: "Veggie • Leicht • 50 Min.",
    img: "/images/ofenkuerbis.png",
    url: "ofenkuerbis.html"
  },
  {
    title: "Quiche",
    description: "Veggie • Mittel • 1 Std. 15 Min.",
    img: "/images/quiche.png",
    url: "quiche.html"
  },
  {
    title: "Ziegenkäse überbacken",
    description: "Veggie • Leicht • 1 Std. 0 Min.",
    img: "/images/ziegenkaeseueberbacken.png",
    url: "ziegenkaeseueberbacken.html"
  },
  {
    title: "Brokkoli-Kartoffel-Auflauf",
    description: "Veggie/Fleisch • Mittel • 1 Std. 10 Min.",
    img: "/images/kartoffelbrokkoligratin.png",
    url: "kartoffelbrokkoligratin.html"
  },
  {
    title: "Red Thai Curry",
    description: "Veggie/Fleisch • Mittel • 50 Min.",
    img: "/images/redthaicurry.png",
    url: "redthaicurry.html"
  },
  {
    title: "Milchreis",
    description: "Veggie • Leicht • 45 Min.",
    img: "/images/milchreis.png",
    url: "milchreis.html"
  },
  {
    title: "Spargel im Speckmantel",
    description: "Veggie/Fleisch • Leicht • 30 Min.",
    img: "/images/spargelspeck.png",
    url: "spargelspeck.html"
  },
  {
    title: "Kürbisrisotto",
    description: "Veggie • Mittel • 45 Min.",
    img: "/images/kuerbisrisotto.png",
    url: "kuerbisrisotto.html"
  },
  {
    title: "Tomatenrisotto",
    description: "Veggie • Mittel • 1 Std. 5 Min.",
    img: "/images/tomatenrisotto.png",
    url: "tomatenrisotto.html"
  },
  {
    title: "Chili sin Carne",
    description: "Veggie • Mittel • 45 Min.",
    img: "/images/chilisincarne.png",
    url: "chilisincarne.html"
  },
  {
    title: "Lachs Spinat Auflauf",
    description: "Fisch • Mittel • 40 Min.",
    img: "/images/lachsspinatauflauf.png",
    url: "lachsspinatauflauf.html"
  },
  {
    title: "Lasagne",
    description: "Fleisch • Mittel • 25 Min.",
    img: "/images/lasagne.png",
    url: "lasagne.html"
  },
  {
    title: "Cremiger Nudelauflauf",
    description: "Veggie • Mittel • 1 Std. 0 Min.",
    img: "/images/nudelauflaufcremig.png",
    url: "nudelauflaufcremig.html"
  },
  {
    title: "Süßkartoffel aus dem Ofen",
    description: "Veggie • Leicht • 50 Min.",
    img: "/images/sweetpotatoofen.png",
    url: "sweetpotatoofen.html"
  },
  {
    title: "Palak Paneer",
    description: "Veggie • Mittel • 35 Min.",
    img: "/images/palakpaneer.png",
    url: "palakpaneer.html"
  },
  {
    title: "Paneer Biryani",
    description: "Veggie • Mittel • 30 Min.",
    img: "/images/paneerbiryani.png",
    url: "paneerbiryani.html"
  },
  {
    title: "Paneer Tikka Masala",
    description: "Veggie • Mittel • 30 Min.",
    img: "/images/paneertikkamasala.png",
    url: "paneertikkamasala.html"
  },
  {
    title: "Curryreis",
    description: "Veggie • Leicht • 35 Min.",
    img: "/images/curryreis.png",
    url: "curryreis.html"
  },
  {
    title: "Spinat-Lachs-Lasagne",
    description: "Fisch • Mittel • 55 Min.",
    img: "/images/spinatlachslasagne.png",
    url: "spinatlachslasagne.html"
  },
  {
    title: "Aloo Gobi",
    description: "Veggie • Mittel • 45 Min.",
    img: "/images/aloogobi.png",
    url: "aloogobi.html"
  },
  {
    title: "Süßkartoffel-Chili",
    description: "Veggie • Mittel • 55 Min.",
    img: "/images/suesskartoffelchili.png",
    url: "suesskartoffelchili.html"
  },
  {
    title: "Pilzpfanne",
    description: "Veggie • Leicht • 35 Min.",
    img: "/images/pilzpfanne.png",
    url: "pilzpfanne.html"
  },
  {
    title: "Rotes Linsen-Curry",
    description: "Veggie • Leicht • 30 Min.",
    img: "/images/roteslinsencurry.png",
    url: "roteslinsencurry.html"
  },
  {
    title: "Tagliatelle mit Lachs",
    description: "Fisch • Leicht • 30 Min.",
    img: "/images/tagliatellelachs.png",
    url: "tagliatellelachs.html"
  },
  {
    title: "Gefüllte Auberginen/Zucchini",
    description: "Fleisch • Mittel • 1 Std. 30 Min.",
    img: "/images/auberginegefuellt.png",
    url: "auberginegefuellt.html"
  },
  {
    title: "Fettuccine Alfredo",
    description: "Veggie • Leicht • 20 Min.",
    img: "/images/alfredo.png",
    url: "alfredo.html"
  },
  {
    title: "Linsenbolognese",
    description: "Veggie • Mittel • 35 Min.",
    img: "/images/linsenbolognese.png",
    url: "linsenbolognese.html"
  },
  {
    title: "Würziger Pak Choi mit Mie-Nudeln",
    description: "Veggie • Mittel • 30 Min.",
    img: "/images/pakchoimie.png",
    url: "pakchoimie.html"
  },
  {
    title: "Kichererbsen-Curry",
    description: "Veggie • Mittel • 45 Min.",
    img: "/images/kichererbsencurry.png",
    url: "kichererbsencurry.html"
  },
  {
    title: "Tortellini-Pfanne",
    description: "Veggie/Fleisch • Mittel • 35 Min.",
    img: "/images/tortellinipfanne.png",
    url: "tortellinipfanne.html"
  },
  {
    title: "Paprika-Sahne-Hähnchen",
    description: "Fleisch • Mittel • 1 Std. 0 Min.",
    img: "/images/paprikasahnehaehnchen.png",
    url: "paprikasahnehaehnchen.html"
  },
  {
    title: "Käse-Lauch-Suppe mit Hack",
    description: "Fleisch • Mittel • 35 Min.",
    img: "/images/kaeselauchsuppe.png",
    url: "kaeselauchsuppe.html"
  },
  {
    title: "Bauerntopf",
    description: "Veggie/Fleisch • Mittel • 55 Min.",
    img: "/images/bauerntopf.png",
    url: "bauerntopf.html"
  },
  {
    title: "Bohneneintopf",
    description: "Fleisch • Mittel • 40 Min.",
    img: "/images/bohneneintopf.png",
    url: "bohneneintopf.html"
  },
  {
    title: "Gefüllter Kürbis",
    description: "Fleisch • Mittel • 45 Min.",
    img: "/images/kuerbisgefuellt.png",
    url: "kuerbisgefuellt.html"
  },
  {
    title: "Käsekuchen-Muffins mit Streuseln",
    description: "Muffins • Leicht • 50 Min.",
    img: "/images/kaesekuchenmuffins.png",
    url: "kaesekuchenmuffins.html"
  },
  {
    title: "Caldo de Pollo",
    description: "Fleisch • Mittel • 1 Std. 5 Min.",
    img: "/images/caldodepollo.png",
    url: "caldodepollo.html"
  },
  {
    title: "Rosenkohl-Pfanne",
    description: "Veggie/Fleisch • Leicht • 25 Min.",
    img: "/images/rosenkohlsahne.png",
    url: "rosenkohlsahne.html"
  },
  {
    title: "Lachs mit Mandelkruste auf Spinat",
    description: "Fisch • Mittel • 40 Min.",
    img: "/images/lachsmandel.png",
    url: "lachsmandel.html"
  },
  {
   title: "Tiramisu",
   description: "Dessert • Mittel • 50 Min.",
   img: "/images/tiramisu.png",
   url: "tiramisu.html"
  },
  {
   title: "Himbeer-Tiramisu",
   description: "Dessert • Mittel • 40 Min.",
   img: "/images/himbeertiramisu.png",
   url: "himbeertiramisu.html"
  },
  {
   title: "Kartoffelcurry",
   description: "Veggie • Einfach • 55 Min.",
   img: "/images/kartoffelcurry.png",
   url: "kartoffelcurry.html"
  },
  {
   title: "Erbseneintopf",
   description: "Veggie/Fleisch • Mittel • 1 Std. 30 Min.",
   img: "/images/erbseneintopf.png",
   url: "erbseneintopf.html"
  },
  {
   title: "Hähnchencurry mit Süßkartoffeln",
   description: "Fleisch • Mittel • 1 Std. 10 Min.",
   img: "/images/haehnchencurry.png",
   url: "haehnchencurry.html"
  },
  {
   title: "Wedges",
   description: "Veggie • Leicht • 50 Min.",
   img: "/images/wedges.png",
   url: "wedges.html"
  },
  {
   title: "Gefüllte Süßkartoffel mit Ziegenkäse",
   description: "Veggie • Mittel • 1 Std. 15 Min.",
   img: "/images/gefuelltesuesskartoffel.png",
   url: "gefuelltesuesskartoffel.html"
  },
  {
   title: "Gnocchi-Auflauf mit Spinat und Tomaten",
   description: "Veggie • Mittel • 1 Std. 15 Min.",
   img: "/images/gnocchispinattomate.png",
   url: "gnocchispinattomate.html"
  },
  {
   title: "Apfeltaschen",
   description: "Dessert • Leicht • 45 Min.",
   img: "/images/apfeltaschen.png",
   url: "apfeltaschen.html"
  },
  {
   title: "Rosenkohl aus dem Ofen",
   description: "Veggie/Fleisch • Mittel • 1 Std. 45 Min.",
   img: "/images/rosenkohlueberbacken.png",
   url: "rosenkohlueberbacken.html"
  },
  {
   title: "Salmorejo",
   description: "Veggie/Fleisch • Leicht • 20 Min.",
   img: "/images/salmorejo.png",
   url: "salmorejo.html"
  },
  {
   title: "Veggie Schnitzel",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/sellerieschnitzel.png",
   url: "sellerieschnitzel.html"
  },
  {
   title: "Green Goddess Salat",
   description: "Veggie • Leicht • 20 Min.",
   img: "/images/greengoddess.png",
   url: "greengoddess.html"
  },
  {
   title: "Flammkuchen Birne",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/flammkuchenbirne.png",
   url: "flammkuchenbirne.html"
  },
  {
   title: "Blumenkohl Bolognese",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/blumenkohlbolognese.png",
   url: "blumenkohlbolognese.html"
  },
  {
   title: "Blumenkohl Nuggets",
   description: "Veggie • Mittel • 1 Std. 10 Min.",
   img: "/images/blumenkohlnuggets.png",
   url: "blumenkohlnuggets.html"
  },
  {
   title: "Smashed Blumenkohl",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/smashedblumenkohl.png",
   url: "smashedblumenkohl.html"
  },
  {
   title: "Acılı Ezme",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/aciliezme.png",
   url: "aciliezme.html"
  },
  {
   title: "Gemüsefrikadelle ",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/gemuesefrikadelle.png",
   url: "gemuesefrikadelle.html"
  },
  {
   title: "Rote Linsen Bratlinge",
   description: "Veggie • Leicht • 50 Min.",
   img: "/images/rotelinsenbratlinge.png",
   url: "rotelinsenbratlinge.html"
  },
  {
   title: "Porridge",
   description: "Veggie • Leicht • 5 Min.",
   img: "/images/porridge.png",
   url: "porridge.html"
  },
  {
   title: "Auflauf mit Zucchini, Tomate & Feta",
   description: "Veggie • Leicht • 40 Min.",
   img: "/images/zucchinitomatefeta.png",
   url: "zucchinitomatefeta.html"
  },
  {
   title: "Gnocchi-Kürbis-Auflauf",
   description: "Veggie • Mittel • 1 Std. 5 Min.",
   img: "/images/kuerbisgnocchiauflauf.png",
   url: "kuerbisgnocchiauflauf.html"
  },  
  {
   title: "Zucchini-Champignon-Pasta",
   description: "Veggie • Leicht • 20 Min.",
   img: "/images/zucchinichampignons.png",
   url: "zucchinichampignons.html"
  },  
  {
   title: "Rote Linsen-Kokos-Suppe",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/rotelinsenkokosuppe.png",
   url: "rotelinsenkokosuppe.html"
  },  
  {
   title: "Geröstete Kichererbsen",
   description: "Veggie • Leicht • 45 Min.",
   img: "/images/kichererbsenofen.png",
   url: "kichererbsenofen.html"
  }, 
  {
   title: "Lachs-Sahne-Gratin",
   description: "Fisch • Mittel • 40 Min.",
   img: "/images/lachssahnegratin.png",
   url: "lachssahnegratin.html"
  },  
  {
   title: "Sellerie überbacken",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/sellerieueberbacken.png",
   url: "sellerieueberbacken.html"
  },  
  {
   title: "One Pot Linsen und Aubergine",
   description: "Veggie • Leicht • 35 Min.",
   img: "/images/onepotlinsenburrata.png",
   url: "onepotlinsenburrata.html"
  },  
  {
   title: "Weiße Bohnen mit Spinat",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/weißbohnenspinat.png",
   url: "weißbohnenspinat.html"
  },  
  {
   title: "Weiße Bohnen in Tomatensauce",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/weißebohnentomaten.png",
   url: "weißebohnentomaten.html"
  }, 
  {
   title: "Mediterrane Hackbällchen",
   description: "Veggie/Fleisch • Leicht • 35 Min.",
   img: "/images/mediterranehackbaellchen.png",
   url: "mediterranehackbaellchen.html"
  },  
  {
   title: "Curry Pasta mit Garnelen",
   description: "Fisch • Leicht • 30 Min.",
   img: "/images/currypastagarnelen.png",
   url: "currypastagarnelen.html"
  },  
  {
   title: "Quesadilla",
   description: "Veggie • Leicht • 15 Min.",
   img: "/images/quesadilla.png",
   url: "quesadilla.html"
  },  
  { 
   title: "Crispy Kartoffelsalat",
   description: "Veggie • Mittel • 1 Std. 15 Min.",
   img: "/images/crispykartoffelsalat.png",
   url: "crispykartoffelsalat.html"
  },  
  {
   title: "Kartoffel-Kichererbsen-Salat",
   description: "Veggie • Mittel • 45 Min.",
   img: "/images/salatkartoffelkicherbsen.png",
   url: "salatkartoffelkicherbsen.html"
  },  
  {
   title: "Quinoa-Lachs Bowl mit Grünkohl",
   description: "Fisch • Mittel • 35 Min.",
   img: "/images/quinoalachsgruenkohl.png",
   url: "quinoalachsgruenkohl.html"
  },  
  {
   title: "Pasta mit karamellisierten Zwiebeln",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/pastazwiebelnkaramelisiert.png",
   url: "pastazwiebelnkaramelisiert.html"
  },  
  {
   title: "Pasta in Pfifferling-Parmesansauce",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/pastapfifferling.png",
   url: "pastapfifferling.html"
  },  
  {
   title: "Räuchertofu Bolognese",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/tofubolognese.png",
   url: "tofubolognese.html"
  },  
  {
   title: "Goldene Linsensuppe",
   description: "Veggie • Leicht • 25 Min.",
   img: "/images/goldenlinsensuppe.png",
   url: "goldenlinsensuppe.html"
  },  
  {
   title: "Feta Blumenkohl überbacken",
   description: "Veggie • Leicht • 40 Min.",
   img: "/images/fetablumenkohl.png",
   url: "fetablumenkohl.html"
  },  
  {
   title: "Kürbis Feta Pasta",
   description: "Veggie • Leicht • 45 Min.",
   img: "/images/pastakuerbisfeta.png",
   url: "pastakuerbisfeta.html"
  }, 
  {
   title: "Cremige Tortelloni-Pfanne",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/cremigtortelloni.png",
   url: "cremigtortelloni.html"
  },  
  {
   title: "Curry mit Spargel und Kichererbsen",
   description: "Veggie • Leicht • 35 Min.",
   img: "/images/spargelcurry.png",
   url: "spargelcurry.html"
  },  
  {
   title: "Tagliatelle mit Lauch",
   description: "Veggie • Leicht • 45 Min.",
   img: "/images/pastalauch.png",
   url: "pastalauch.html"
  },  
  {
   title: "Wirsing/Rosenkohl aus dem Ofen mit Linsen",
   description: "Veggie • Leicht • 40 Min.",
   img: "/images/wirsinglinsen.png",
   url: "wirsinglinsen.html"
  },  
  {
   title: "Patatas Bravas",
   description: "Veggie • Leicht • 20 Min.",
   img: "/images/patatasbravas.png",
   url: "patatasbravas.html"
  },
  {
   title: "Pasta al Limone",
   description: "Veggie • Leicht • 5 Min.",
   img: "/images/pastaallimone.png",
   url: "pastaallimone.html"
  },  
  {
   title: "Tabouleh",
   description: "Veggie • Leicht • 15 Min.",
   img: "/images/tabouleh.png",
   url: "tabouleh.html"
  },  
  {
   title: "Pizzasuppe",
   description: "Veggie/Fleisch • Mittel • 30 Min.",
   img: "/images/pizzasuppe.png",
   url: "pizzasuppe.html"
  },  
  {
   title: "Wikingertopf",
   description: "Veggie/Fleisch • Leicht • 20 Min.",
   img: "/images/wikingertopf.png",
   url: "wikingertopf.html"
  },  
  {
   title: "Hähnchen-Paprika-Auflauf",
   description: "Fleisch • Mittel • 65 Min.",
   img: "/images/toskanischer-haehnchen-auflauf.png",
   url: "haehnchen-paprika.html"
  },  
  {
   title: "Spaghetti Carbonara",
   description: "Veggie/Fleisch • Leicht • 20 Min.",
   img: "/images/carbonara.png",
   url: "carbonara.html"
  },  
  {
   title: "Belugalinsen Curry",
   description: "Veggie • Mittel • 45 Min.",
   img: "/images/beluga-curry.png",
   url: "beluga-curry.html"
  },  
  {
   title: "Quiche mit Lauch und Schinken",
   description: "Veggie/Fleisch • Leicht • 60 Min.",
   img: "/images/quiche-lachs.png",
   url: "quiche-lachs.html"
  },  
  {
   title: "Spinatknödel mit Gorgonzolasauce",
   description: "Veggie • Mittel • 50 Min.",
   img: "/images/spinatknoedel.png",
   url: "spinatknoedel.html"
  }, 
  {
   title: "Zwiebelsuppe",
   description: "Veggie • Leicht • 45 Min.",
   img: "/images/zwiebelsuppe.png",
   url: "zwiebelsuppe.html"
  },  
  {
   title: "Grünkohlsuppe",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/gruenkohlcremesuppe.png",
   url: "gruenkohlcremesuppe.html"
  },  
  {
   title: "Blumenkohl Steak",
   description: "Veggie • Leicht • 50 Min.",
   img: "/images/blumenkohl-steak.png",
   url: "blumenkohl-steak.html"
  },  
  {
   title: "Gulasch",
   description: "Veggie • Mittel • 45 Min.",
   img: "/images/gulasch.png",
   url: "gulasch.html"
  },
  {
   title: "Cremige Gnocchi-Pfanne mit braunen Linsen und Spinat",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/gnocchi-linsen-spinat.png",
   url: "gnocchi-linsen-spinat.html"
  },   
  {
   title: "Kartoffeln und Bohnen in Joghurt-Ajvar-Dip",
   description: "Veggie • Leicht • 50 Min.",
   img: "/images/kartoffel-bohnen-ajvar.png",
   url: "kartoffel-bohnen-ajvar.html"
  },  
  {
   title: "Aubergine Schnitzel",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/aubergine-schnitzel.png",
   url: "aubergine-schnitzel.html"
  }, 
  {
   title: "Kartoffel, Brokkoli & Kichererbsen auf Zitronen-Joghurt-Dip",
   description: "Veggie • Mittel • 50 Min.",
   img: "/images/kartoffel-brokkoli-kichererbsen.png",
   url: "kartoffel-brokkoli-kichererbsen.html"
  },
  {
   title: "Pilzsuppe",
   description: "Veggie/Fleisch • Leicht • 35 Min.",
   img: "/images/pilzsuppe.png",
   url: "pilzsuppe.html"
  },   
  {
   title: "Grünkohl-Pfanne mit weißen Bohnen",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/gruenkohl-bohnen.png",
   url: "gruenkohl-bohnen.html"
  }, 
  {
   title: "Grünkohl mit Kartoffeln und Räuchertofu",
   description: "Veggie • Mittel • 60 Min.",
   img: "/images/gruenkohleintopf.png",
   url: "gruenkohleintopf.html"
  },  
  {
   title: "Kichererbsen Suppe",
   description: "Veggie • Leicht • 40 Min.",
   img: "/images/kichererbsen-suppe.png",
   url: "kichererbsen-suppe.html"
  },  
  {
   title: "Rotkohlsuppe",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/rotkohlsuppe.png",
   url: "rotkohlsuppe.html"
  },   
  {
   title: "Chili-Honig-Halloumi auf Ofengemüse",
   description: "Veggie • Leicht • 45 Min.",
   img: "/images/halloumi-ofengemuese.png",
   url: "halloumi-ofengemuese.html"
  },  
  {
   title: "Käseknödel mit Pilzragout",
   description: "Veggie • Leicht • 45 Min.",
   img: "/images/kaeseknoedel-pilzragout.png",
   url: "kaeseknoedel-pilzragout.html"
  },  
  {
   title: "Olivier Salat",
   description: "Veggie/Fleisch • Leicht • 50 Min.",
   img: "/images/olivier.png",
   url: "olivier.html"
  },  
  {
   title: "Toskanische Bohnen-Pfanne",
   description: "Veggie • Leicht • 25 Min.",
   img: "/images/marry-me-beans.png",
   url: "marry-me-beans.html"
  },  
  {
   title: "Ofen-Karotten auf Joghurt-Dip",
   description: "Veggie • Leicht • 40 Min.",
   img: "/images/moehren-joghurt-dip.png",
   url: "moehren-joghurt-dip.html"
  },
  {
   title: "Tofu Wrap im Dürüm-Style",
   description: "Veggie • Mittel • 25 Min.",
   img: "/images/tofu-wrap.png",
   url: "tofu-wrap.html"
  },  
  {
   title: "Pinker Wintersalat",
   description: "Veggie • Leicht • 25 Min.",
   img: "/images/pinker-wintersalat.png",
   url: "pinker-wintersalat.html"
  },  
  {
   title: "Schichtdessert mit Weintrauben",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/schichtdessert-weintrauben.png",
   url: "schichtdessert-weintrauben.html"
  },
  {
   title: "Veganes Mousse au Chocolat",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/mousse-au-chocolat-vegan.png",
   url: "mousse-au-chocolat-vegan.html"
  },    
  {
   title: "Rote Bete Dip",
   description: "Veggie • Leicht • 20 Min.",
   img: "/images/rote-bete-dip.png",
   url: "rote-bete-dip.html"
  },  
  {
   title: "Tomate Mozzarella Dip",
   description: "Veggie • Leicht • 20 Min.",
   img: "/images/tomate-mozzarella-dip.png",
   url: "tomate-mozzarella-dip.html"
  }, 
  {
   title: "Tomate Rucola Dip",
   description: "Veggie • Leicht • 15 Min.",
   img: "/images/tomate-rucola-dip.png",
   url: "tomate-rucola-dip.html"
  },  
  {
   title: "Paprika Frischkaese Dip",
   description: "Veggie • Leicht • 15 Min.",
   img: "/images/paprika-frischkaese-dip.png",
   url: "paprika-frischkaese-dip.html"
  }, 
  {
   title: "Hüttenkäse Taler",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/huettenkaesetaler.png",
   url: "huettenkaesetaler.html"
  },  
  {
   title: "Rote Bete Chips",
   description: "Veggie • Leicht • 30 Min.",
   img: "/images/rotebetechips.png",
   url: "rotebetechips.html"
  },  
  {
   title: "Brokkoli-Käse Bites",
   description: "Veggie • Leicht • 45 Min.",
   img: "/images/brokkoli-bites.png",
   url: "brokkoli-bites.html"
  },  
  {
   title: "Baba Ganoush",
   description: "Veggie • Mittel • 50 Min.",
   img: "/images/baba-ganoush.png",
   url: "baba-ganoush.html"
  },  
  {
   title: "Auberginen Feta Dip",
   description: "Veggie • Leicht • 45 Min.",
   img: "/images/auberginen-feta-dip.png",
   url: "auberginen-feta-dip.html"
  }, 
  {
   title: "???",
   description: "Veggie • Leicht • 5 Min.",
   img: "/images/.png",
   url: "???.html"
  },  
];




