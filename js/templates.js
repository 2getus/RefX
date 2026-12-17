window.REFX_TEMPLATES = (function () {
  var TEMPLATES = {
    visita_urologica: {
      id: "visita_urologica",
      label: "Visita Urologica",
      shortLabel: "Visita",
      badge: "EAU Clinical Standard",
      keywords: ["visita", "generale", "ambulatorio", "controllo", "prima visita", "urologia"],
      notesPlaceholder:
        "Appunti rapidi: motivo visita, anamnesi patologica, sintomi LUTS/PSA/ematuria, terapie in atto, esame obiettivo, esplorazione rettale...",
      conclusionsPlaceholder:
        "Conclusioni/indicazioni rapide (es. 'proseguire tamsulosina, controllo PSA e flussometria tra 6 mesi')...",
      sections: {
        anamnesi: "Anamnesi ed Inquadramento Clinico",
        reperti: "Esame Obiettivo e Valutazione Specialistica",
        conclusioni: "Conclusioni e Piano Terapeutico / Follow-up"
      },
      defaultDraft: {
        anamnesi: "Paziente giunto a visita urologica per ",
        reperti:
          "Addome trattabile, non dolente alla palpazione superficiale e profonda. Logge renali non dolenti alla manovra di Giordano bilateralmente. Genitali esterni nella norma.\nEsplorazione rettale (ER): ",
        conclusioni: ""
      },
      aiInstruction:
        "Redigi una visita urologica specialistica chiara, sintetica e di elevato rigore scientifico secondo le linee guida EAU. Trasforma gli appunti veloci e le conclusioni rapide in un testo medico formale, fluido e coerente, senza inventare reperti o valori non forniti dall'operatore. Se un dato clinico rilevante manca, segnalalo nei campi di controllo senza inserirlo come negativo inventato."
    },

    cistoscopia: {
      id: "cistoscopia",
      label: "Cistoscopia",
      shortLabel: "Cistoscopia",
      badge: "EAU NMIBC / Standard",
      keywords: ["cistoscopia", "cisto", "vescica", "endoscopia", "nmibc", "uretroscopia"],
      notesPlaceholder:
        "Appunti rapidi: tolleranza procedura, uretra (stenosi/ipertrofia prostatica), collo vescicale, capacità, trabecolatura, osti ureterali, eventuali neoformazioni (sede, dimensioni, morfologia papillare/sessile)...",
      conclusionsPlaceholder:
        "Conclusioni rapide (es. 'negativa per recidive, follow-up tra 6 mesi' oppure 'neoformazione 1 cm parete laterale dx, indicazione a TURB')...",
      sections: {
        anamnesi: "Indicazione e Tolleranza Procedurale",
        reperti: "Reperti Uretro-Cistoscopici",
        conclusioni: "Conclusioni e Indicazioni Operative / Follow-up"
      },
      defaultDraft: {
        anamnesi:
          "Uretrocistoscopia flessibile eseguita previa anestesia locale con gel uretrale lubrificante. Procedura ben tollerata dal paziente.\nIndicazione: ",
        reperti:
          "Uretra anteriore e posteriore: \nCollo vescicale: \nPareti vescicali (mucosa, trabecolatura, diverticoli, neoformazioni): \nTrigono e osti ureterali: ",
        conclusioni: ""
      },
      aiInstruction:
        "Redigi un referto di uretrocistoscopia preciso, anatomico e conforme agli standard EAU (inclusa eventuale descrizione morfologica di lesioni per numero, dimensioni, sede e aspetto papillare/sessile se menzionate). Mantieni un linguaggio endoscopico tecnico e conciso. Non inventare reperti assenti negli appunti."
    },

    uroflussometria: {
      id: "uroflussometria",
      label: "Uroflussometria",
      shortLabel: "Flussometria",
      badge: "ICS Standard",
      keywords: ["flussometria", "uroflussometria", "flusso", "ipb", "luts", "rpm", "qmax", "ipss"],
      notesPlaceholder:
        "Appunti rapidi: Qmax (mL/s), Qavg (mL/s), volume vuotato (mL), tempo di flusso, morfologia curva (a campana/piatta/intermittente), RPM (mL), eventuale IPSS/QoL...",
      conclusionsPlaceholder:
        "Conclusioni rapide (es. 'flusso ostruito, RPM significativo, valutare potenziamento terapia o rivalutazione')...",
      sections: {
        anamnesi: "Indicazione e Condizioni dell'Esame",
        reperti: "Parametri Uroflussometrici e RPM",
        conclusioni: "Interpretazione Clinica e Indicazioni"
      },
      defaultDraft: {
        anamnesi: "Esame uroflussometrico eseguito a vescica fisiologicamente piena. Indicazione: ",
        reperti:
          "Volume vuotato: mL\nFlusso massimo (Qmax): mL/s\nFlusso medio (Qavg): mL/s\nMorfologia della curva: \nResiduo post-minzionale (RPM) ecografico: mL\nScore IPSS / QoL (se disponibile): ",
        conclusioni: ""
      },
      aiInstruction:
        "Redigi un referto di uroflussometria secondo la terminologia standardizzata ICS (International Continence Society). Commenta in modo scientificamente accurato l'attendibilità dell'esame in base al volume vuotato (se >= 150 mL o inferiore), la morfologia della curva, il Qmax, l'RPM e l'eventuale IPSS. Non inventare numeri non presenti negli appunti."
    },

    uroginecologia: {
      id: "uroginecologia",
      label: "Uroginecologia",
      shortLabel: "Urogineco",
      badge: "IUGA / ICS Standard",
      keywords: ["urogineco", "uroginecologia", "pavimento pelvico", "prolasso", "incontinenza", "pop-q", "iciq"],
      notesPlaceholder:
        "Appunti rapidi: tipo di incontinenza (sforzo/urgenza/mista), ICIQ-UI SF, POP-Q semplificato (compartimento anteriore/apicale/posteriore), stress test, tono muscolare pavimento pelvico, RPM...",
      conclusionsPlaceholder:
        "Conclusioni rapide (es. 'prolasso anteriore grado II sintomatico, avviare riabilitazione pavimento pelvico')...",
      sections: {
        anamnesi: "Anamnesi Uroginecologica e Sintomatologia",
        reperti: "Esame Obiettivo Pelvico e Test Funzionali",
        conclusioni: "Conclusioni e Percorso Terapeutico"
      },
      defaultDraft: {
        anamnesi: "Valutazione uroginecologica per ",
        reperti:
          "Esame obiettivo vaginale e statica pelvica (POP-Q): \nTest da sforzo (stress test): \nTono e contrattilità del pavimento pelvico: \nResiduo post-minzionale (RPM): ",
        conclusioni: ""
      },
      aiInstruction:
        "Redigi un referto uroginecologico accurato e conforme alla terminologia IUGA/ICS per incontinenza urinaria e prolasso degli organi pelvici. Rendi organici e rigorosi i riferimenti a compartimenti anatomici, test funzionali e score clinici riportati negli appunti, senza aggiungere dati non forniti."
    }
  };

  var ORDER = ["visita_urologica", "cistoscopia", "uroflussometria", "uroginecologia"];

  function getTemplate(id) {
    if (id && TEMPLATES[id]) return TEMPLATES[id];
    return TEMPLATES.visita_urologica;
  }

  function listTemplates() {
    return ORDER.map(function (key) {
      return TEMPLATES[key];
    });
  }

  function resolveTemplateFromText(rawText) {
    var clean = String(rawText || "").trim().toLowerCase();
    if (!clean) return TEMPLATES.visita_urologica;
    if (TEMPLATES[clean]) return TEMPLATES[clean];

    for (var i = 0; i < ORDER.length; i += 1) {
      var tpl = TEMPLATES[ORDER[i]];
      for (var j = 0; j < tpl.keywords.length; j += 1) {
        if (clean.indexOf(tpl.keywords[j]) !== -1) {
          return tpl;
        }
      }
    }
    return TEMPLATES.visita_urologica;
  }

  function resolveTemplateFromQuery() {
    try {
      var params = new URLSearchParams(window.location.search);
      var candidate =
        params.get("esame") ||
        params.get("prestazione") ||
        params.get("stanza") ||
        params.get("ambulatorio") ||
        "";
      if (!candidate) return TEMPLATES.visita_urologica;
      return resolveTemplateFromText(candidate);
    } catch (e) {
      return TEMPLATES.visita_urologica;
    }
  }

  return {
    getTemplate: getTemplate,
    listTemplates: listTemplates,
    resolveTemplateFromText: resolveTemplateFromText,
    resolveTemplateFromQuery: resolveTemplateFromQuery
  };
})();
