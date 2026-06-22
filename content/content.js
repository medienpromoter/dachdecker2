/**
 * content.js – Zentrale Inhaltsquelle der Website
 *
 * Aus diesem Objekt generiert das Build-Skript (.github/workflows) die
 * einzelnen Leistungsseiten unter /leistungen/*.html.
 *
 * Platzhalter in eckigen Klammern ([Stadt], [Telefonnummer] …) vor dem
 * Deployment durch echte Betriebsdaten ersetzen.
 */

const SITE = {
  // ---------------------------------------------------------------------
  // Betriebsdaten (Platzhalter ersetzen)
  // ---------------------------------------------------------------------
  firma: {
    name: "[Firmenname]",
    inhaber: "[Inhaber]",
    gruendungsjahr: "[Gründungsjahr]",
    stadt: "[Stadt]",
    region: "[Region]",
    strasse: "[Straße Hausnummer]",
    plzOrt: "[PLZ Stadt]",
    telefon: "[Telefonnummer]",
    telefonClean: "[+49…]", // ohne Leerzeichen für tel:-Link
    notdienst: "[Notdienst-Nummer]",
    email: "info@[domain].de",
    bewerbungEmail: "bewerbung@[domain].de",
    domain: "https://www.[domain].de",
    googleSterne: "4,9",
    googleAnzahl: "120",
    projekte: "über 500",
    handwerksrolle: "Eingetragen in die Handwerksrolle der HWK [Kammer]",
    innung: "Mitglied der Dachdecker-Innung [Kreis]",
    zertifikate: ["Braas", "Creaton", "Bauder", "VELUX"]
  },

  // ---------------------------------------------------------------------
  // Vertrauenssignale (mehrfach verwendbar)
  // ---------------------------------------------------------------------
  vertrauen: [
    "Meisterbetrieb seit [Gründungsjahr]",
    "Mitglied der Dachdecker-Innung",
    "Google-Bewertung 4,9 ★ aus über 120 Bewertungen",
    "Erfahrung mit Versicherungsabwicklung bei Sturmschäden"
  ],

  // ---------------------------------------------------------------------
  // Leistungen – Quelle für /leistungen/*.html
  // ---------------------------------------------------------------------
  leistungen: [
    {
      slug: "dacheindeckung",
      title: "Dacheindeckung",
      teaser:
        "Neues Steildach, Flachdach oder Metalldach – wir übernehmen Gerüst, Eindeckung, Unterspannbahn, Dämmung und Entsorgung des Altmaterials aus einer Hand.",
      icon: "dacheindeckung",
      intro:
        "Eine neue Eindeckung schützt Ihr Haus über Jahrzehnte vor Wind, Regen und Frost. Wir decken Steildächer, Flachdächer und Metalldächer in [Stadt] und Umgebung ein – komplett, von der Gerüststellung bis zur fertigen Dachrinne. Welches Material zu Ihrem Dach passt, hängt von Dachform, Neigung und Budget ab. Wir beraten Sie vor Ort und nennen Ihnen ehrliche Lebensdauern statt übertriebener Versprechen.",
      abschnitte: [
        {
          h: "Steildach-Eindeckung",
          p: "Das klassische geneigte Dach. Welcher Belag passt, entscheiden Dachneigung, Statik und Optik:",
          liste: [
            "Tondachziegel – langlebig (30–60+ Jahre), große Farb- und Formauswahl, passend für historische wie moderne Häuser.",
            "Betondachstein – günstigere Alternative zu Ton bei ähnlicher Lebensdauer, etwas kleinere Farbauswahl.",
            "Schiefer – sehr hochwertig und langlebig (100+ Jahre), höherer Preis, häufig bei denkmalgeschützten Gebäuden.",
            "Faserzementplatten – leicht und preisgünstig, gut geeignet für einfache Dachformen."
          ]
        },
        {
          h: "Flachdach-Eindeckung & Flachdachsanierung",
          p: "Flachdächer brauchen eine dichte, UV-beständige Abdichtung. Wir arbeiten mit:",
          liste: [
            "Bitumen-Schweißbahnen – bewährt und kostengünstig, Lebensdauer rund 20–30 Jahre.",
            "Kunststoffbahnen (PVC, EPDM, TPO) – sehr witterungs- und UV-beständig, leichter als Bitumen.",
            "Gründach / Dachbegrünung – speichert Regenwasser, dämmt zusätzlich und bringt ökologischen Mehrwert. Eignung hängt von Dachneigung und Statik ab – das prüfen wir vorab.",
            "Kies- oder Foliendach – wir erklären Ihnen die Unterschiede in Pflegeaufwand und Lebensdauer."
          ]
        },
        {
          h: "Metalldächer",
          p: "Robust und langlebig, ideal für anspruchsvolle Architektur und Gewerbebauten:",
          liste: [
            "Stehfalzdeckung in Titanzink, Kupfer oder Aluminium – hochwertig und sehr langlebig.",
            "Trapezblech – kostengünstig, häufig bei Gewerbe- und Industriehallen."
          ]
        },
        {
          h: "Für wen geeignet",
          p: "Für alle, deren Dach in die Jahre gekommen ist, undicht wird oder bei einem Neubau erstmals eingedeckt werden soll – ob Einfamilienhaus, Mehrfamilienhaus, Scheune oder Gewerbehalle. Die passende Eindeckung hängt von Ihrer Dachform und der Dachneigung ab; das klären wir bei der Begehung."
        },
        {
          h: "So arbeiten wir",
          schritte: [
            "Gerüstbau und Witterungsschutz – sicherer Zugang und Schutz vor Regen während der Bauphase.",
            "Abdeckung des Altbelags und fachgerechte Entsorgung des Materials.",
            "Neue Eindeckung inklusive Unterspannbahn und Lattung – die wasserführende Schicht unter den Ziegeln.",
            "Abschlussarbeiten: Dachrinnen, Anschlüsse, First und Reinigung der Baustelle."
          ]
        }
      ],
      cta: { text: "Kostenloses Angebot für Ihr neues Dach anfordern", ziel: "kontakt.html" }
    },

    {
      slug: "dachsanierung-reparatur",
      title: "Dachsanierung & Reparatur",
      teaser:
        "Undichte Stelle, Sturmschaden oder eine Sanierung im Bestand – wir finden die Ursache, sichern das Dach kurzfristig ab und reparieren fachgerecht.",
      icon: "reparatur",
      intro:
        "Viele Dachschäden sieht man von unten nicht. Ein kleiner Riss am Anschluss oder ein verrutschter Ziegel reicht, damit über Jahre Feuchtigkeit in die Konstruktion zieht. Wir suchen die Ursache, beheben sie und unterstützen Sie bei Sturmschäden auch bei der Abwicklung mit Ihrer Versicherung. Ein Dach-Check vor der Heizperiode hilft, größere Schäden zu vermeiden, bevor sie teuer werden.",
      abschnitte: [
        {
          h: "Teilsanierung & Reparatur bei Undichtigkeit",
          liste: [
            "Fehlersuche: Wir lokalisieren undichte Stellen an Anschlüssen, Durchdringungen und defekten Ziegeln.",
            "Austausch einzelner Ziegel oder Dachsteine.",
            "Erneuerung von Anschlussblechen an First, Grat und Wandanschluss."
          ]
        },
        {
          h: "Komplettsanierung im Bestand",
          liste: [
            "Abtragen der alten Eindeckung und Prüfung der Dachkonstruktion auf Schäden.",
            "Neueindeckung inklusive Unterspannbahn und – auf Wunsch – Dämmung."
          ]
        },
        {
          h: "Sturm- und Hagelschaden",
          p: "Nach einem Unwetter in [Region] sind wir kurzfristig vor Ort. So läuft es ab:",
          liste: [
            "Notabdeckung mit Plane als Sofortmaßnahme, damit kein weiteres Wasser eindringt.",
            "Begutachtung und Fotodokumentation für die Versicherung.",
            "Unterstützung bei der Schadensmeldung mit Kostenvoranschlag."
          ]
        },
        {
          h: "Dachrinnen & Fallrohre",
          liste: [
            "Austausch verrosteter oder undichter Rinnen.",
            "Material nach Wunsch: Zink, Kupfer oder Kunststoff – wir erklären die Unterschiede.",
            "Laubschutzgitter gegen Verstopfungen."
          ]
        },
        {
          h: "Schornsteinsanierung",
          p: "In Abstimmung mit Ihrem Schornsteinfeger: Abdichtung am Schornsteinanschluss – die häufigste Ursache für Leckagen – und Erneuerung der Verkleidung."
        },
        {
          h: "Versicherung bei Sturmschaden",
          p: "Sturm- und Hagelschäden sind in der Regel über die Wohngebäudeversicherung abgedeckt. Wir dokumentieren den Schaden so, dass Ihre Versicherung ihn anerkennt – inklusive Fotos und prüffähigem Kostenvoranschlag."
        },
        {
          h: "So läuft die Sturmschaden-Reparatur",
          schritte: [
            "Notabdeckung kurzfristig, damit kein weiteres Wasser eindringt.",
            "Begutachtung und Kostenvoranschlag für die Versicherung.",
            "Fachgerechte Reparatur und Wiederherstellung der Dichtheit."
          ]
        }
      ],
      cta: { text: "Jetzt Dach-Check anfragen oder Sturmschaden melden", ziel: "kontakt.html" }
    },

    {
      slug: "dachdaemmung",
      title: "Dachdämmung",
      teaser:
        "Ein ungedämmtes Dach ist einer der größten Wärmeverlust-Faktoren am Haus. Mit der richtigen Dämmung sinken Ihre Heizkosten spürbar – und Förderung gibt es obendrauf.",
      icon: "daemmung",
      intro:
        "Über ein schlecht gedämmtes Dach entweicht viel Heizwärme. Welche Dämmung sinnvoll ist, hängt davon ab, was bei Ihnen ansteht: Ist der Dachstuhl von innen zugänglich, soll der Spitzboden ausgebaut werden, oder steht ohnehin eine Neueindeckung an? Wir ordnen Ihnen die passende Methode zu und unterstützen Sie beim Antrag auf Förderung über BAFA und KfW.",
      abschnitte: [
        {
          h: "Zwischensparrendämmung",
          p: "Dämmung zwischen den Dachsparren – die gängigste Methode bei Sanierung von innen. Geeignet, wenn der Dachstuhl von innen zugänglich ist und die Eindeckung nicht erneuert werden muss."
        },
        {
          h: "Aufsparrendämmung",
          p: "Dämmung oberhalb der Sparren, von außen aufgebracht. Ergibt eine durchgehende, wärmebrückenfreie Dämmschicht und lässt den Dachstuhl im Innenraum sichtbar – ideal beim Ausbau zum Wohnraum. Sinnvoll vor allem dann, wenn das Dach ohnehin neu eingedeckt wird, da der Aufwand höher ist."
        },
        {
          h: "Untersparrendämmung",
          p: "Ergänzende Dämmschicht unterhalb der Sparren – meist als Aufstockung bei bereits gedämmten Dächern, um die Dämmwirkung zu erhöhen."
        },
        {
          h: "Flachdachdämmung",
          p: "Die Dämmung ist Teil des Flachdachaufbaus. Beim Warmdach liegt sie direkt unter der Abdichtung, beim Umkehrdach oberhalb. Welche Variante passt, hängt von Aufbau und Nutzung ab – wir erklären Ihnen den Unterschied verständlich."
        },
        {
          h: "Dämmstoffe im Überblick",
          liste: [
            "Mineralwolle – günstig, mit guten Brandschutzeigenschaften.",
            "Holzfaserdämmung – ökologisch, mit gutem Wärme- und Schallschutz.",
            "PU-/PIR-Hartschaum – sehr gute Dämmwirkung bei geringer Dicke, häufig bei Flachdach und Aufsparrendämmung."
          ]
        },
        {
          h: "Warum ein Fachbetrieb",
          p: "Eine laienhaft eingebaute Dämmung erzeugt Wärmebrücken und Feuchtenester – die Folgekosten übersteigen die Ersparnis schnell. Wir dämmen lückenlos und dampfdiffusionssicher, damit Ihre Konstruktion trocken bleibt."
        },
        {
          h: "Förderung",
          p: "Für die energetische Sanierung der Gebäudehülle gibt es Zuschüsse über BAFA und KfW (BEG-Programm). Wir sagen Ihnen, was für Ihr Vorhaben in Frage kommt, und unterstützen bei der Antragstellung."
        },
        {
          h: "So arbeiten wir",
          schritte: [
            "Begehung und Beratung – welche Dämmart passt zu Ihrer Situation und Ihrem Budget?",
            "Förderung klären und Antrag vorbereiten.",
            "Fachgerechter Einbau der Dämmung inklusive luftdichter Anschlüsse.",
            "Abnahme und Nachweis für die Förderstelle."
          ]
        }
      ],
      cta: { text: "Energieberatung fürs Dach vereinbaren", ziel: "kontakt.html" }
    },

    {
      slug: "dachausbau",
      title: "Dachausbau",
      teaser:
        "Aus ungenutztem Dachboden wird Wohnraum: Dämmung, Fenster, Gauben und Trockenbau – wir planen den Ausbau und klären mit Ihnen, welche Genehmigungen nötig sind.",
      icon: "ausbau",
      intro:
        "Der Dachboden ist oft die günstigste Möglichkeit, Wohnfläche zu gewinnen – ohne Anbau und ohne zusätzliche Grundfläche. Wie viel Raum tatsächlich entsteht, hängt von Kniestockhöhe und Dachschräge ab. Das schätzen wir bei der Begehung realistisch ein. Ein Ausbau ist außerdem der ideale Zeitpunkt, das Dach gleich mit zu dämmen.",
      abschnitte: [
        {
          h: "Ausbau zum Wohnraum",
          liste: [
            "Statische Prüfung der Dachkonstruktion – bei Bedarf in Zusammenarbeit mit einem Statiker.",
            "Dämmung, Trockenbau und Fenstereinbau im Zusammenspiel.",
            "Realistische Einschätzung des Raumgewinns anhand von Kniestockhöhe und Dachschrägen."
          ]
        },
        {
          h: "Dachflächenfenster & Gauben",
          liste: [
            "Dachflächenfenster bringen Licht, ohne die Dachform zu verändern.",
            "Gauben (Schlepp-, Giebel- oder Walmgaube) schaffen mehr Stehhöhe und Raum.",
            "Gauben sind meist genehmigungspflichtig – das hängt von Bundesland und Gemeinde ab. Wir unterstützen bei den Antragsunterlagen."
          ]
        },
        {
          h: "Dachterrasse & Dacherker",
          p: "Bauliche Voraussetzungen prüfen wir vorab. Entscheidend bei begehbaren Flächen ist die Abdichtung – hier liegt unsere Kernkompetenz."
        },
        {
          h: "Genehmigungen",
          p: "Wir ersetzen keine Rechtsberatung, klären aber mit Ihnen, welche Genehmigungen Ihr Vorhaben braucht, und bereiten die nötigen Unterlagen mit vor."
        },
        {
          h: "So arbeiten wir",
          schritte: [
            "Beratung und Planung – Raumgewinn, Statik und Energieeffizienz im Blick.",
            "Genehmigung klären und Unterlagen vorbereiten (falls nötig).",
            "Umsetzung: Dämmung, Fenster, Gauben, Trockenbau.",
            "Übergabe des fertigen Raums."
          ]
        }
      ],
      cta: { text: "Kostenlose Erstberatung zum Dachausbau vereinbaren", ziel: "kontakt.html" }
    },

    {
      slug: "photovoltaik",
      title: "Photovoltaik auf dem Dach",
      teaser:
        "Solarmodule fachgerecht montiert – und vor allem dicht. Jede Durchdringung der Dachhaut ist ein mögliches Leck. Die Abdichtung ist unsere Kernkompetenz.",
      icon: "pv",
      intro:
        "Photovoltaik lohnt sich – aber nur, wenn das Dach die Last trägt und dicht bleibt. Genau das ist die Aufgabe des Dachdeckers: Wir prüfen die Statik, montieren das Trägersystem passend zu Ihrer Eindeckung und dichten jede Durchdringung fachgerecht ab. Die Elektrik – Verkabelung und Netzanschluss – übernimmt ein Elektrofachbetrieb. So wissen Sie genau, wer was macht.",
      abschnitte: [
        {
          h: "PV-Montage auf dem Steildach",
          p: "Dachhaken-Montagesysteme, abgestimmt auf Ihre Eindeckung – ob Ziegel, Schiefer oder Trapezblech. Vor der Montage prüfen wir die Tragfähigkeit der Konstruktion."
        },
        {
          h: "PV-Montage auf dem Flachdach",
          p: "Aufständerung in Ost-West- oder Süd-Ausrichtung. Wir arbeiten mit Auflast statt Durchdringung der Dachhaut – das schont die Abdichtung und vermeidet zusätzliche Leckstellen."
        },
        {
          h: "Indach-Systeme",
          p: "Hier ersetzen die PV-Module die Dacheindeckung direkt. Das ergibt eine ruhige, architektonisch hochwertige Optik und bietet sich vor allem bei einer ohnehin geplanten Neueindeckung an."
        },
        {
          h: "Neueindeckung + PV kombinieren",
          p: "Steht ohnehin eine Dacherneuerung an, ist das der sinnvollste Zeitpunkt für die PV-Montage – das Gerüst steht bereits, und beide Gewerke greifen sauber ineinander."
        },
        {
          h: "Wer macht was",
          p: "Wir als Dachdecker übernehmen Statikprüfung, Montage und Abdichtung. Verkabelung und Netzanschluss übernimmt ein Elektrofachbetrieb. Sie müssen also nicht zwei Aufträge selbst koordinieren – wir benennen die Schnittstelle klar."
        },
        {
          h: "So arbeiten wir",
          schritte: [
            "Dach- und Statikprüfung – trägt das Dach die zusätzliche Last?",
            "Montage des Trägersystems passend zur Eindeckung.",
            "Fachgerechte Abdichtung aller Durchdringungen.",
            "Übergabe an den Elektrofachbetrieb für den Anschluss."
          ]
        }
      ],
      cta: { text: "Dach für Solar prüfen lassen", ziel: "kontakt.html" }
    },

    {
      slug: "klempnerarbeiten",
      title: "Klempner- & Spenglerarbeiten",
      teaser:
        "Dachrinnen, Fallrohre, Verblechungen und Anschlüsse: die Metallarbeiten, die Ihre Bausubstanz vor Wasser schützen – funktional und sauber verarbeitet.",
      icon: "klempner",
      intro:
        "Klempner- und Spenglerarbeiten sind das, was Wasser kontrolliert vom Dach und vom Mauerwerk wegführt. Eine unterdimensionierte oder undichte Rinne führt schnell zu Überlauf und durchfeuchteten Wänden. Wir berechnen, planen und montieren Entwässerung und Verblechung passend zu Ihrem Dach – funktional an erster Stelle, hochwertig in der Optik wo gewünscht.",
      abschnitte: [
        {
          h: "Dachrinnen & Fallrohre",
          liste: [
            "Material nach Wunsch: Zink, Kupfer, Aluminium oder Kunststoff – wir vergleichen Lebensdauer und Optik.",
            "Neuinstallation und Reparatur."
          ]
        },
        {
          h: "Verblechung & Anschlüsse",
          liste: [
            "Schornsteinverblechung, Wandanschlüsse, Gaubenverblechung.",
            "Fenster- und Türsimse aus Metall."
          ]
        },
        {
          h: "Dachentwässerung",
          p: "Wir berechnen Rinnen- und Fallrohrgröße nach Ihrer Dachfläche. Eine zu klein dimensionierte Entwässerung läuft bei Starkregen über – deshalb planen wir mit Reserve. Bei Flachdächern setzen wir Notüberläufe als Sicherheit gegen Wassereinbruch."
        },
        {
          h: "Schneefangsysteme",
          p: "Schneefanggitter und -stangen schützen Personen und Gebäude vor Dachlawinen. Je nach Region und Dachneigung sind sie vorgeschrieben oder dringend zu empfehlen – wir beraten Sie dazu."
        },
        {
          h: "Wartung nicht vergessen",
          p: "Laub und Schmutz setzen Rinnen mit der Zeit zu. Wie Sie das verhindern, lesen Sie auf unserer Seite zu Wartung & Dach-Check."
        },
        {
          h: "So arbeiten wir",
          schritte: [
            "Aufmaß und Berechnung der Entwässerung nach Dachfläche.",
            "Materialauswahl gemeinsam mit Ihnen.",
            "Montage von Rinnen, Fallrohren und Verblechungen.",
            "Dichtheitsprüfung der Anschlüsse."
          ]
        }
      ],
      cta: { text: "Angebot für Dachrinnen oder Verblechung anfordern", ziel: "kontakt.html" }
    },

    {
      slug: "wartung-dach-check",
      title: "Wartung & Dach-Check",
      teaser:
        "Kleine Schäden erkennen, bevor sie teuer werden: jährlicher Dach-Check, Rinnenreinigung und Moosentfernung – auf Wunsch als Wartungsvertrag mit automatischer Erinnerung.",
      icon: "wartung",
      intro:
        "Ein Dach hält länger, wenn man regelmäßig danach schaut. Beim jährlichen Dach-Check prüfen wir Eindeckung, Anschlüsse und Rinnen und finden kleine Schäden, solange sie noch günstig zu beheben sind. Der beste Zeitpunkt ist vor der Herbst- und Wintersaison, bevor Frost und Sturm zuschlagen.",
      abschnitte: [
        {
          h: "Jährlicher Dach-Check",
          p: "Sichtprüfung von Eindeckung, Anschlüssen und Dachrinnen. Wir dokumentieren, was uns auffällt, und sagen Ihnen ehrlich, was Aufmerksamkeit braucht und was warten kann. Idealer Zeitpunkt: vor der Herbst-/Wintersaison."
        },
        {
          h: "Dachrinnenreinigung",
          p: "Wir entfernen Laub und Schmutz, damit das Wasser abläuft. Verstopfte Rinnen führen zu Rückstau und im Winter zu Frostschäden."
        },
        {
          h: "Moosentfernung & Reinigung",
          p: "Moos und Algen binden Feuchtigkeit und schädigen das Dachmaterial langfristig. Wir reinigen schonend und arbeiten ohne zu hohen Wasserdruck, der die Eindeckung beschädigen würde."
        },
        {
          h: "Wartungsvertrag",
          p: "Einmal abschließen – wir erinnern Sie jährlich automatisch und kommen zum vereinbarten Termin. So müssen Sie selbst an nichts denken."
        },
        {
          h: "Was Ihnen Wartung bringt",
          liste: [
            "Kleine Schäden werden früh erkannt, bevor sie teuer werden.",
            "Die Eindeckung hält länger.",
            "Wasserschäden durch verstopfte Rinnen werden vermieden."
          ]
        },
        {
          h: "So arbeiten wir",
          schritte: [
            "Terminvereinbarung – einmalig oder als Wartungsvertrag.",
            "Sichtprüfung von Dach, Anschlüssen und Rinnen.",
            "Reinigung von Rinnen und Dachfläche nach Bedarf.",
            "Kurzer Bericht mit Empfehlungen."
          ]
        }
      ],
      cta: { text: "Jetzt Dach-Check buchen oder Wartungsvertrag anfragen", ziel: "kontakt.html" }
    },

    {
      slug: "geruestbau",
      title: "Gerüstbau",
      teaser:
        "Geprüfte Gerüste nach aktuellen Vorschriften – für unsere eigenen Dacharbeiten und auf Anfrage auch separat für Ihr Bauvorhaben.",
      icon: "geruest",
      intro:
        "Sicheres Arbeiten am Dach beginnt mit einem fachgerecht gestellten Gerüst. Für unsere eigenen Aufträge ist die Gerüststellung selbstverständlich im Leistungspaket enthalten. Brauchen Sie ein Gerüst für ein anderes Vorhaben, fragen Sie uns – wir sagen Ihnen, ob wir es separat stellen können.",
      abschnitte: [
        {
          h: "Gerüst für Ihr Bauvorhaben",
          p: "Bei einer Dacheindeckung, Sanierung oder PV-Montage durch uns ist das Gerüst Teil des Angebots. Sie müssen es nicht separat organisieren."
        },
        {
          h: "Gerüstverleih an Dritte",
          p: "Auf Anfrage stellen wir Gerüste auch für Vorhaben, die nicht von uns ausgeführt werden. So wissen Sie von Anfang an, ob Sie das Gerüst separat buchen können."
        },
        {
          h: "Fassaden- und Dachfanggerüst",
          p: "Je nach Arbeit gelten unterschiedliche Sicherheitsanforderungen. Ein Dachfanggerüst fängt Personen und Material an der Traufe ab – das ist bei Dacharbeiten vorgeschrieben. Wir stellen das passende System."
        },
        {
          h: "Sicherheit",
          p: "Alle Gerüste werden nach den aktuellen Vorschriften aufgebaut und geprüft. Sicherheit ist hier kein Extra, sondern Voraussetzung."
        },
        {
          h: "So arbeiten wir",
          schritte: [
            "Aufmaß und Beratung zum passenden Gerüsttyp.",
            "Aufbau nach geltenden Vorschriften.",
            "Prüfung und Freigabe.",
            "Abbau und Abtransport nach Abschluss der Arbeiten."
          ]
        }
      ],
      cta: { text: "Jetzt Angebot für Gerüstbau anfordern", ziel: "kontakt.html" }
    }
  ],

  // ---------------------------------------------------------------------
  // FAQ – auf Startseite/Leistungsseiten einsetzbar
  // ---------------------------------------------------------------------
  faq: [
    {
      frage: "Wie lange dauert eine Neueindeckung?",
      antwort:
        "Ein Einfamilienhaus-Dach ist je nach Größe und Wetter meist in ein bis zwei Wochen fertig eingedeckt – vom Gerüstaufbau bis zur fertigen Rinne. Den konkreten Zeitraum nennen wir Ihnen im Angebot."
    },
    {
      frage: "Was kostet ein neues Dach?",
      antwort:
        "Das hängt von Dachfläche, Material, Dämmung und Zustand der Konstruktion ab. Pauschale Quadratmeterpreise sind unseriös. Wir kommen vorbei, messen auf und erstellen ein kostenloses, verbindliches Angebot."
    },
    {
      frage: "Übernimmt die Versicherung meinen Sturmschaden?",
      antwort:
        "Sturm- und Hagelschäden sind in der Regel über die Wohngebäudeversicherung abgedeckt. Wir dokumentieren den Schaden prüffähig mit Fotos und Kostenvoranschlag, damit Ihre Versicherung ihn anerkennt."
    },
    {
      frage: "Mein Dach ist undicht – wie schnell sind Sie da?",
      antwort:
        "Bei akutem Wassereintritt rufen Sie uns an. Wir sichern das Dach kurzfristig mit einer Notabdeckung, bevor wir in Ruhe die Ursache suchen und reparieren."
    },
    {
      frage: "Gibt es Förderung für die Dachdämmung?",
      antwort:
        "Ja. Für die energetische Sanierung der Gebäudehülle gibt es Zuschüsse über BAFA und KfW (BEG). Wir sagen Ihnen, was in Frage kommt, und unterstützen bei der Antragstellung."
    },
    {
      frage: "Stellen Sie das Gerüst selbst?",
      antwort:
        "Ja. Bei Aufträgen durch uns ist das Gerüst im Angebot enthalten. Sie müssen sich darum nicht kümmern."
    },
    {
      frage: "Welche Zahlungsarten bieten Sie an?",
      antwort:
        "Sie zahlen per Überweisung. Bei größeren Projekten vereinbaren wir Teilzahlungen nach Baufortschritt. Details stehen transparent im Angebot."
    }
  ],

  // ---------------------------------------------------------------------
  // Kennzahlen (Stat-Band Startseite)
  // ---------------------------------------------------------------------
  stats: [
    { num: "24+", lbl: "Jahre Erfahrung" },
    { num: "100+", lbl: "Dächer pro Jahr" },
    { num: "4,9 ★", lbl: "Google-Bewertung" },
    { num: "5–30", lbl: "Jahre Gewährleistung*" }
  ],

  // ---------------------------------------------------------------------
  // Ablauf in vier Schritten
  // ---------------------------------------------------------------------
  prozess: [
    { h: "Anfrage", p: "Sie rufen an oder schreiben uns kurz, worum es geht – neues Dach, Schaden, Dämmung." },
    { h: "Dach-Check vor Ort", p: "Wir kommen vorbei, messen auf und schauen uns die Konstruktion an – kostenlos." },
    { h: "Festes Angebot", p: "Sie bekommen einen klaren, schriftlichen Festpreis ohne versteckte Posten." },
    { h: "Saubere Umsetzung", p: "Gerüst, Ausführung, Entsorgung – termingerecht und besenrein übergeben." }
  ],

  // ---------------------------------------------------------------------
  // Versprechen
  // ---------------------------------------------------------------------
  versprechen: [
    { ico: "€", h: "Festpreis-Garantie", p: "Der Preis im Angebot ist der Preis auf der Rechnung. Keine Überraschungen." },
    { ico: "★", h: "Meisterqualität", p: "Jede Baustelle läuft unter Aufsicht des Dachdeckermeisters." },
    { ico: "⏱", h: "Termintreue", p: "Wir sagen Ihnen einen Zeitraum – und halten ihn ein." },
    { ico: "♻", h: "Besenrein", p: "Altmaterial entsorgen wir fachgerecht, die Baustelle bleibt sauber." }
  ],

  // ---------------------------------------------------------------------
  // Kundenstimmen
  // ---------------------------------------------------------------------
  testimonials: [
    {
      text: "Das Gerüst stand pünktlich, die Eindeckung war in einer Woche fertig und am Ende war alles sauber entsorgt. Genau so wünscht man sich das.",
      name: "Familie [Name]", ort: "[Stadtteil]"
    },
    {
      text: "Nach dem Sturm hingen Ziegel über der Einfahrt. Anruf morgens, mittags war das Dach notabgedeckt. Die Abrechnung mit der Versicherung lief komplett über das Büro.",
      name: "[Name]", ort: "[Stadt]"
    },
    {
      text: "Ehrliche Beratung: Statt zur teuren Komplettsanierung zu drängen, hat man uns eine Teilreparatur empfohlen, die völlig gereicht hat. Kommen wieder.",
      name: "[Name]", ort: "[Region]"
    }
  ],

  // ---------------------------------------------------------------------
  // Lieferanten / Partner (Logos in /images/unsere_lieferanten/)
  // ---------------------------------------------------------------------
  lieferanten: [
    { name: "VELUX", img: "velux.png" },
    { name: "Würth", img: "wuerth.png" },
    { name: "RHEINZINK", img: "rheinzink.png" },
    { name: "ISOVER", img: "isover.png" },
    { name: "Linzmeier", img: "linzmeier.png" },
    { name: "Kemmler", img: "kemmler.jpg" },
    { name: "Barth", img: "barth.png" },
    { name: "Holz-Waidelich", img: "holz-waidelich.jpg" }
  ],

  // ---------------------------------------------------------------------
  // Bilder je Leistung (Pfade relativ zu /images/)
  //   karte   = Vorschaubild (Startseite + Übersicht)
  //   hero    = großes Bild auf der Detailseite
  //   galerie = ein Bild PRO inhaltlichem Abschnitt, in genau der
  //             Reihenfolge der "abschnitte" oben (Schritte-Blöcke zählen
  //             nicht mit). So bekommt jeder Abschnitt sein passendes Bild.
  // ---------------------------------------------------------------------
  bilder: {
    "dacheindeckung": {
      karte: "dacheindeckung/hero/dacheindeckung-hero.jpg",
      hero: "dacheindeckung/hero/dacheindeckung-hero.jpg",
      galerie: [
        "dacheindeckung/steildach-eindeckung/steildach-eindeckung1.jpg", // Steildach-Eindeckung
        "dacheindeckung/flachdach-eindeckung/bitumenbahnen.jpg",         // Flachdach-Eindeckung
        "dacheindeckung/flachdach-eindeckung/metalldach.jpg",            // Metalldächer
        "dacheindeckung/steildach-eindeckung/steildach-eindeckung3.jpg"  // Für wen geeignet
      ]
    },
    "dachsanierung-reparatur": {
      karte: "dachsanierung_und_reparatur/teilsanierung/komplettsanierung.jpg",
      hero: "dachsanierung_und_reparatur/teilsanierung/sturm-hagelschadenreparatur.jpg",
      galerie: [
        "dachsanierung_und_reparatur/teilsanierung/teilsanierung1.jpg",                       // Teilsanierung & Reparatur
        "dachsanierung_und_reparatur/teilsanierung/komplettsanierung.jpg",                    // Komplettsanierung im Bestand
        "dachsanierung_und_reparatur/teilsanierung/sturm-hagelschadenreparatur2.jpg",         // Sturm- und Hagelschaden
        "dachsanierung_und_reparatur/sanierung_von_dachrinnen_und_fallrohren/dachrinnenrepatur.jpg", // Dachrinnen & Fallrohre
        "dachsanierung_und_reparatur/schornsteinsanierung/schornsteinsanierung.jpg",          // Schornsteinsanierung
        "dachsanierung_und_reparatur/teilsanierung/notabadeckung.jpg"                         // Versicherung (Notabdeckung/Doku)
      ]
    },
    "dachdaemmung": {
      karte: "dachdaemmung/zwischensparrendaemmung/zwischenspaltendaemmung1.png",
      hero: "dachdaemmung/flachdachdaemmung/flachdachdaemmung2.png",
      galerie: [
        "dachdaemmung/zwischensparrendaemmung/zwischenspaltendaemmung1.png", // Zwischensparrendämmung
        "dachdaemmung/aufsparrendaemmung/aufsparrendaemmung1.png",           // Aufsparrendämmung
        "dachdaemmung/untersparrendaemmung/untersparrendaemmung.png",        // Untersparrendämmung
        "dachdaemmung/flachdachdaemmung/flachdachdaemmung.png",              // Flachdachdämmung
        "dachdaemmung/daemstoffarten/mieralwolle.png",                      // Dämmstoffe im Überblick
        "dachdaemmung/daemstoffarten/holzfaser.png",                        // Warum ein Fachbetrieb
        "dachdaemmung/daemstoffarten/pu_pir_hartschaum.png"                 // Förderung
      ]
    },
    "dachausbau": {
      karte: "dachausbau/ausbau_von_wohnraum/ausbau_von_wohnraum1.png",
      hero: "dachausbau/dachterrasse/dachterrasse2.png",
      galerie: [
        "dachausbau/ausbau_von_wohnraum/ausbau_von_wohnraum1.png", // Ausbau zum Wohnraum
        "dachausbau/gauben/gaube.jpg",                            // Dachflächenfenster & Gauben
        "dachausbau/dachterrasse/dachterrasse1.jpg",              // Dachterrasse & Dacherker
        "dachausbau/ausbau_von_wohnraum/ausbau_von_wohnraum2.png" // Genehmigungen
      ]
    },
    "photovoltaik": {
      karte: "photovoltaik_auf_dem_bach/pv_montage_auf_steildach/pv_montage_auf_steildach.jpg",
      hero: "photovoltaik_auf_dem_bach/pv_montage_auf_steildach/pv_montage_auf_steildach3.jpg",
      galerie: [
        "photovoltaik_auf_dem_bach/pv_montage_auf_steildach/pv_montage_auf_steildach.jpg",   // PV-Montage auf dem Steildach
        "photovoltaik_auf_dem_bach/pv-montage-auf-flachdach/pv-montage-auf-flachdach1.png",  // PV-Montage auf dem Flachdach
        "photovoltaik_auf_dem_bach/indach_systeme/indach_systeme1.png",                      // Indach-Systeme
        "photovoltaik_auf_dem_bach/kombination_neueindeckung_und_pv/kombination_neueindeckung_und_pv.jpg", // Neueindeckung + PV
        "photovoltaik_auf_dem_bach/pv_montage_auf_steildach/pv_montage_auf_steildach2.jpg"   // Wer macht was
      ]
    },
    "klempnerarbeiten": {
      karte: "klempnerarbeiten_spengelerarbeit/dachrinnen_und_fallrohre/dachrinne.jpg",
      hero: "klempnerarbeiten_spengelerarbeit/dachrinnen_und_fallrohre/dachrinne2.jpg",
      galerie: [
        "klempnerarbeiten_spengelerarbeit/dachrinnen_und_fallrohre/dachrinne.jpg",        // Dachrinnen & Fallrohre
        "klempnerarbeiten_spengelerarbeit/verblechung_und_anschluesse/verblechung.png",   // Verblechung & Anschlüsse
        "klempnerarbeiten_spengelerarbeit/dachentwaesserung/dachentwaesserung.jpg",       // Dachentwässerung
        "klempnerarbeiten_spengelerarbeit/schneefangsysteme/schneefangsystem.png",        // Schneefangsysteme
        "klempnerarbeiten_spengelerarbeit/dachrinnen_und_fallrohre/dachrinnenmontage.jpg" // Wartung nicht vergessen
      ]
    },
    "wartung-dach-check": {
      karte: "wartung_und_dach-check/jaehrlicher_dach-check/jaehrlicher_dach-check.png",
      hero: "wartung_und_dach-check/jaehrlicher_dach-check/jaehrlicher_dach-check3.png",
      galerie: [
        "wartung_und_dach-check/jaehrlicher_dach-check/jaehrlicher_dach-check.png",                  // Jährlicher Dach-Check
        "wartung_und_dach-check/dachrinnenreinigung/dachrinnenreinigung.png",                        // Dachrinnenreinigung
        "wartung_und_dach-check/moosentfernung_und_reinigung_der_dachflaeche/moosentfernung.png",    // Moosentfernung & Reinigung
        "wartung_und_dach-check/wartungsvertrag/wartungsvertrag1.png",                               // Wartungsvertrag
        "wartung_und_dach-check/jaehrlicher_dach-check/jaehrlicher_dach-check2.png"                  // Was Ihnen Wartung bringt
      ]
    },
    "geruestbau": {
      karte: "geruestbau/gerueststellung/gerueststellung.png",
      hero: "geruestbau/geruestverleih/geruestverleih.png",
      galerie: [
        "geruestbau/gerueststellung/gerueststellung.png", // Gerüst für Ihr Bauvorhaben
        "geruestbau/geruestverleih/geruestverleih.png",   // Gerüstverleih an Dritte
        "geruestbau/gerueststellung/gerueststellung.png", // Fassaden- und Dachfanggerüst
        "geruestbau/geruestverleih/geruestverleih.png"    // Sicherheit
      ]
    }
  }
};

// Export für Node-Build-Skript und Browser
if (typeof module !== "undefined" && module.exports) {
  module.exports = SITE;
}
if (typeof window !== "undefined") {
  window.SITE = SITE;
}
