/* ═══════════════════════════════════════════════════════════════
   NASTAVENÍ WEBU – kontakt, speciální akce a fotky se upravují tady.
   Text piš mezi uvozovky. Co necháš prázdné (""), na webu se nezobrazí.
   ═══════════════════════════════════════════════════════════════ */
window.WEB = {

  /* ── KONTAKT ───────────────────────────────────────────────────
     email    = e-mail, který se ukazuje v kontaktu
     formKlic = přístupový klíč z web3forms.com; rezervace a poptávky
                z formulářů chodí na e-mail, pro který byl klíč vytvořen.
                Dokud je prázdný, formuláře jsou vypnuté. */
  email: "hospudkaukleinu@seznam.cz",
  formKlic: "e991402a-7dbd-429a-930f-855e6dadaf71",
  telefon: "+420 721 003 707",

  /* Datum znovuotevření. Do tohoto dne web ukazuje, že se otevírá. */
  otevreni: "2026-11-20",

  /* Tlačítko „Stáhnout plakát“ u akce (vytvoří obrázek plakátu).
     true = zapnuté, false = schované. */
  plakat: false,

  /* ── JINÁ OTEVÍRACÍ DOBA (svátky) ──────────────────────────────
     Ukáže se v Kontaktu a na tabuli od data "ukazatOd" a po posledním
     dni sama zmizí. cas: "" znamená zavřeno. Na Velikonoce stačí
     přepsat název, odkaz a dny. */
  svatky: {
    nazev: "Vánoce",
    odkaz: "Vánoční otevírací doba",   // odkaz na tabuli před svátky
    ukazatOd: "2026-12-06",
    dny: [
      { datum: "2026-12-23", cas: "15:00 – 22:00" },
      { datum: "2026-12-24", cas: "10:00 – 15:00" },
      { datum: "2026-12-25", cas: "" },
      { datum: "2026-12-26", cas: "15:00 – 22:00" }
    ]
  },

  /* ── SPECIÁLNÍ AKCE ────────────────────────────────────────────
     Přidej nový blok do seznamu. Web je sám seřadí podle data
     a akce, které už proběhly, schová.

     Vzor:
     {
       nazev: "Makrela na grilu",
       datum: "2026-12-04",          // rok-měsíc-den
       cas: "od 16:00",              // nepovinné
       popis: "Čerstvá makrela z grilu, dokud nedojde.",   // nepovinné
       cena: "189 Kč",               // nepovinné
       foto: "assets/makrela.jpg",   // nepovinné
       rezervace: "Makrela – počet porcí: ",  // nepovinné: přidá tlačítko „Rezervovat porce“,
                                               // které otevře rezervaci stolu s tímto textem v poznámce
       potvrzeno: false              // nepovinné: false = akce zatím jen možná; nebude ve zlatém
                                     // pruhu nahoře a v seznamu akcí se ukáže i její popis
     },
  */
  akce: [
    {
      nazev: "Velké znovuotevření",
      datum: "2026-11-20",
      cas: "",
      popis: "Nový interiér a jednotná cena piva 38 Kč po celý víkend",
      cena: "",
      foto: ""
    },
    {
      nazev: "Plněné bůčkové rolády",
      datum: "2026-12-05",
      cas: "od 17:00",
      popis: "K roládám bramborová kaše s čedarem a parmazánem. Porce si raději rezervujte – při rezervaci stolu napište do poznámky, kolik jich chcete.",
      cena: "",
      foto: "",
      rezervace: "Plněné rolády – počet porcí: "
    },
    {
      nazev: "Kolena, saxofon a mistr za pípou",
      datum: "2026-12-11",
      cas: "od 18:00",
      popis: "V pátek 11. 12. vám natočí mistr výčepní, zahraje živý saxofon a upečeme kolena (750 g). Stavte se.",
      cena: "",
      foto: ""
    },
    {
      nazev: "Vánoční Gutův kvíz",
      datum: "2026-12-16",
      cas: "od 18:00",
      popis: "Týmy po 4 a více hráčích, nejlepší čekají odměny. Info na 702 885 229.",
      cena: "90 Kč / hráč",
      foto: ""
    },
    {
      nazev: "Kotlíkový pivní guláš",
      datum: "2026-12-19",
      cas: "od 16:30",
      popis: "Guláš z kotlíku (400 ml) s chlebem. Porce si raději rezervujte – při rezervaci stolu napište do poznámky, kolik jich chcete.",
      cena: "",
      foto: "",
      rezervace: "Pivní guláš – počet porcí: "
    },
    {
      nazev: "Silvestr u Kleinů",
      datum: "2026-12-31",
      cas: "",
      popis: "V případě zájmu si místo rezervujte u obsluhy.",
      cena: "",
      foto: "",
      potvrzeno: false
    }
  ],

  /* ── FOTKY ─────────────────────────────────────────────────────
     Nahraj fotky do složky assets a napiš sem jejich názvy.

     heroFoto = velká fotka v pozadí úvodní obrazovky.
     fotky    = tři fotky v sekci O hospůdce. Vzor:
     { soubor: "assets/vycep.jpg", mobil: "assets/vycep-m.jpg", popis: "Nový výčep" },
     mobil = nepovinná verze fotky na výšku pro telefon.
  */
  heroFoto: "assets/foto/lokal.jpg",
  heroFotoMobil: "assets/foto/lokal-m.jpg",
  fotky: [
    { soubor: "assets/foto/zahradka.jpg", mobil: "assets/foto/zahradka-m.jpg", popis: "Hospůdka zvenku s lavicemi pro sezení venku" },
    { soubor: "assets/foto/vycep.jpg",    mobil: "assets/foto/vycep-m.jpg",    popis: "Měděný výčep se Zubrem a Litovlí" },
    { soubor: "assets/foto/zed-zubr.jpg", mobil: "assets/foto/zed-zubr-m.jpg", popis: "Modrá stěna se znakem Zubru a dřevěné stoly" }
  ]
};
