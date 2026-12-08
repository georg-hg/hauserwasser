/*
  Fischwasser Krems ONr. 30/5 – Daten für Karte, Abschnitte, Fotos und Videos.
  Alles hier lässt sich ohne Programmierkenntnisse anpassen.

  KOORDINATEN: immer [Breite, Länge] in WGS84 (Dezimalgrad), wie in Google Maps.
  - grenzen.oben: aus dem Fischereibuch (Gauß-Krüger M31, EPSG:31255) umgerechnet.
  - krems / fischlmayrbach: Linienzüge in Fließrichtung, von der Karte basemap.at abgegriffen.
  - abschnitte[].marker: Lage des nummerierten Punktes. Die Punkte 2 bis 4 sind GESCHÄTZT
    und sollten vor Ort geprüft und hier feinjustiert werden.
  - abschnitte[].von / bis: Nummern der Punkte im Linienzug "krems" (erster Punkt = 0),
    zwischen denen der Abschnitt auf der Karte hervorgehoben wird.

  FOTOS:  Dateien in media/photos/ ablegen (große Fassung + Vorschau "_k") und hier eintragen.
  VIDEOS: .mp4 (H.264) und Vorschaubild .jpg mit gleichem Namen in media/videos/ ablegen,
          unter "videos" eintragen und beim Abschnitt unter "videos" den Namen nennen.
*/
window.FISCHWASSER = {
  url: "https://hauserwasser-client.onrender.com/fischwasser",
  basis: "/fischwasser/",   // Unterpfad, unter dem dieser Ordner am Server liegt
  pdf: "media/Ausschreibung_Fischwasser_Krems_ONr_30-5.pdf",
  email: "office@ghauser.at",
  betreff: "Verbindliches Pachtangebot – Fischwasser Krems ONr. 30/5",

  grenzen: {
    oben: { titel: "Obergrenze: ehemaliger Lindlmair-Infang", punkte: [[48.117336, 14.210773], [48.117132, 14.211036]] },
    unten: { titel: "Untergrenze: 50 m oberhalb des Obermühlwehres, Fluss-km 17,070", punkt: [48.135272, 14.230929] }
  },

  krems: [
      [48.117231, 14.210889],
      [48.117567, 14.211640],
      [48.117926, 14.212391],
      [48.118355, 14.213142],
      [48.118785, 14.213678],
      [48.119143, 14.214215],
      [48.119501, 14.215073],
      [48.119860, 14.215931],
      [48.120182, 14.216790],
      [48.120468, 14.217648],
      [48.120755, 14.218506],
      [48.121149, 14.219365],
      [48.121507, 14.220116],
      [48.121648, 14.220436],
      [48.121913, 14.220929],
      [48.122272, 14.221573],
      [48.122558, 14.222217],
      [48.122716, 14.222968],
      [48.122952, 14.223719],
      [48.123274, 14.224362],
      [48.123704, 14.224792],
      [48.124206, 14.225006],
      [48.124635, 14.225113],
      [48.124886, 14.224989],
      [48.125029, 14.224646],
      [48.125208, 14.224217],
      [48.125459, 14.223734],
      [48.125709, 14.223272],
      [48.125996, 14.222929],
      [48.126354, 14.222800],
      [48.126712, 14.222929],
      [48.127070, 14.223144],
      [48.127428, 14.223230],
      [48.127715, 14.223230],
      [48.128001, 14.223090],
      [48.128288, 14.222929],
      [48.128574, 14.222736],
      [48.128861, 14.222629],
      [48.129147, 14.222736],
      [48.129327, 14.223144],
      [48.129491, 14.223787],
      [48.129577, 14.224378],
      [48.129792, 14.224753],
      [48.130043, 14.225021],
      [48.130294, 14.225268],
      [48.130508, 14.225558],
      [48.130546, 14.225674],
      [48.130690, 14.226210],
      [48.130797, 14.226854],
      [48.130812, 14.227605],
      [48.130905, 14.228410],
      [48.131012, 14.229000],
      [48.131299, 14.229429],
      [48.131872, 14.229858],
      [48.132445, 14.230180],
      [48.133018, 14.230448],
      [48.133353, 14.230414],
      [48.133854, 14.230521],
      [48.134355, 14.230661],
      [48.134857, 14.230822],
      [48.135272, 14.230929]
    ],

  fischlmayrbach: [
      [48.126219, 14.205140],
      [48.126004, 14.205301],
      [48.125503, 14.205461],
      [48.125001, 14.205569],
      [48.124572, 14.205783],
      [48.124357, 14.207071],
      [48.124285, 14.208144],
      [48.124070, 14.209217],
      [48.123497, 14.209646],
      [48.122853, 14.210290],
      [48.122208, 14.211148],
      [48.121671, 14.211899],
      [48.121435, 14.212391],
      [48.120970, 14.213356],
      [48.120683, 14.215073],
      [48.120433, 14.216146],
      [48.120218, 14.216790]
    ],

  abschnitte: [
    {
      id: "wehr", nr: 1,
      titel: "Bereich Obermühlwehr / Staubereich",
      text: "Breiter, ruhig fließender Staubereich oberhalb des Obermühlwehres mit Totholz und flachen Uferzonen. Die Untergrenze des Reviers liegt 50 m oberhalb der Wehrkrone (Fluss-km 17,070).",
      marker: [48.13345, 14.2304], von: 50, bis: 60,
      fotos: [
        {"datei": "Wehr.jpg", "vorschau": "Wehr_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Staubereich mit Totholz, Blick flussabwärts Richtung Neuhofen"},
        {"datei": "Wehr_vor_Krone.jpg", "vorschau": "Wehr_vor_Krone_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Staubereich vor der Wehrkrone"},
        {"datei": "Krems_Richtung_Neuhofner_Wehr.jpg", "vorschau": "Krems_Richtung_Neuhofner_Wehr_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Krems Richtung Neuhofner Wehr"},
        {"datei": "Richtung_Neuhofen_Wehr.jpg", "vorschau": "Richtung_Neuhofen_Wehr_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Schotterinsel, Blick Richtung Neuhofner Wehr"},
        {"datei": "Grenze_Wehre.jpg", "vorschau": "Grenze_Wehre_k.jpg", "breite": 1014, "hoehe": 1352, "titel": "Grenzstein an der Untergrenze beim Wehr"},
        {"datei": "Karpfenstrecke.jpg", "vorschau": "Karpfenstrecke_k.jpg", "breite": 1014, "hoehe": 1352, "titel": "Ruhige, tiefe Strecke im Staubereich"}
      ],
      videos: ["Obermuehlwehr_Flug"]
    },
    {
      id: "hechttuempel", nr: 2,
      titel: "Hechttümpel & tiefe Gumpen",
      text: "Tiefe Außenkurve mit Blockwurf und unterspültem Ufer. Der Hechttümpel ist einer der tiefen Gumpen der Strecke.",
      marker: [48.12985, 14.2233], von: 39, bis: 50,
      fotos: [
        {"datei": "Hechttuempel.jpg", "vorschau": "Hechttuempel_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Hechttümpel mit Blockwurf am Prallufer"}
      ],
      videos: []
    },
    {
      id: "fliegenstrecke", nr: 3,
      titel: "Fliegenstrecke & Schotterbänke",
      text: "Flacher, rascher fließender Abschnitt mit Schotterbänken und wechselnden Tiefen unter dichtem Uferbewuchs.",
      marker: [48.1284, 14.2227], von: 32, bis: 39,
      fotos: [
        {"datei": "Fliegenstrecke.jpg", "vorschau": "Fliegenstrecke_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Fliegenstrecke mit Schotterbank"},
        {"datei": "Fliegenstrecke_2.jpg", "vorschau": "Fliegenstrecke_2_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Fliegenstrecke unter überhängenden Bäumen"}
      ],
      videos: []
    },
    {
      id: "oberhuber", nr: 4,
      titel: "Abschnitt Oberhuber & Eisenhuber",
      text: "Bewaldeter Abschnitt mit ruhigen Kurven, Rinnern und durchgehender Beschattung; Zugang über uferbegleitende Wege und Wiesen.",
      marker: [48.1264, 14.2228], von: 24, bis: 32,
      fotos: [
        {"datei": "Krems_Oberhuber.jpg", "vorschau": "Krems_Oberhuber_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Krems beim Oberhuber, Luftbild"},
        {"datei": "Krems_Eisenhuber.jpg", "vorschau": "Krems_Eisenhuber_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Krems beim Eisenhuber"},
        {"datei": "Krems_Eisenhuber_Wiese.jpg", "vorschau": "Krems_Eisenhuber_Wiese_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Krems an der Eisenhuber-Wiese"},
        {"datei": "Krems_Eisenhuber_Kurve.jpg", "vorschau": "Krems_Eisenhuber_Kurve_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Kurve beim Eisenhuber"}
      ],
      videos: []
    },
    {
      id: "fischlmayrbach", nr: 5,
      titel: "Zubringer Fischlmayrbach",
      text: "Ca. 1,5 km langer, 1,5–2 m breiter Zubringer vom Ursprung in der Marktgemeinde Neuhofen an der Krems bis zur Mündung in die Krems. Natürliches Laich- und Aufzuchtgewässer.",
      marker: [48.120683, 14.215073], von: null, bis: null,
      fotos: [
        {"datei": "Muendung_Fischlmayrbach.jpg", "vorschau": "Muendung_Fischlmayrbach_k.jpg", "breite": 1600, "hoehe": 1200, "titel": "Mündung des Fischlmayrbaches in die Krems, Luftbild"}
      ],
      videos: []
    }
  ],

  weitere: [
    {"datei": "Obere_Reviergrenze.jpg", "vorschau": "Obere_Reviergrenze_k.jpg", "breite": 1800, "hoehe": 810, "titel": "Obere Reviergrenze"},
    {"datei": "Felbermayr_Reit.jpg", "vorschau": "Felbermayr_Reit_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Felbermayr Reit: Rausche"},
    {"datei": "Felbermayr_Reit_II.jpg", "vorschau": "Felbermayr_Reit_II_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Felbermayr Reit: Blockwurf und Schotterbank"},
    {"datei": "Felbermayr_Reit_Land.jpg", "vorschau": "Felbermayr_Reit_Land_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Felbermayr Reit vom Ufer"},
    {"datei": "Felbermayr_Reit_Neuhofen.jpg", "vorschau": "Felbermayr_Reit_Neuhofen_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Felbermayr Reit, Blick Richtung Neuhofen"},
    {"datei": "Felbermayr_Reit_Luftbild.jpg", "vorschau": "Felbermayr_Reit_Luftbild_k.jpg", "breite": 1800, "hoehe": 1350, "titel": "Felbermayr Reit, Luftbild"},
    {"datei": "Krems_Wald.jpg", "vorschau": "Krems_Wald_k.jpg", "breite": 1014, "hoehe": 1352, "titel": "Krems im Wald"},
    {"datei": "Krems_Richtung_Kematen.jpg", "vorschau": "Krems_Richtung_Kematen_k.jpg", "breite": 1014, "hoehe": 1352, "titel": "Krems Richtung Kematen"},
    {"datei": "Muendung_Piberbach.jpg", "vorschau": "Muendung_Piberbach_k.jpg", "breite": 1600, "hoehe": 1200, "titel": "Mündung des Piberbaches, Luftbild"},
    {"datei": "Naturbelassene_Krems.jpg", "vorschau": "Naturbelassene_Krems_k.jpg", "breite": 1600, "hoehe": 1200, "titel": "Naturbelassene Krems, Luftbild"},
    {"datei": "Strecke_Richtung_Kematen.jpg", "vorschau": "Strecke_Richtung_Kematen_k.jpg", "breite": 1600, "hoehe": 1200, "titel": "Strecke Richtung Kematen, Luftbild"},
    {"datei": "Strecke_Winter.jpg", "vorschau": "Strecke_Winter_k.jpg", "breite": 1600, "hoehe": 1200, "titel": "Strecke im Winter, Luftbild"},
    {"datei": "Winterimpression.jpg", "vorschau": "Winterimpression_k.jpg", "breite": 1800, "hoehe": 810, "titel": "Winterimpression"}
  ],

  videos: {
    "Obermuehlwehr_Flug": { titel: "Flug über den Staubereich beim Obermühlwehr", datei: "Obermuehlwehr_Flug.mp4", poster: "Obermuehlwehr_Flug.jpg" },
    "Krems_Impression": { titel: "Winterlicher Flug über die Strecke", datei: "Krems_Impression.mp4", poster: "Krems_Impression.jpg" }
  }
};
