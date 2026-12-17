window.REFX_GEMINI = (function () {
  var CFG = window.REFX_CONFIG || {};

  function buildPrompt(payload) {
    var tpl = payload.template;
    var parts = [
      "Sei un assistente medico-specialistico di alto livello scientifico per la refertazione clinica e diagnostica.",
      "Esame / Ambulatorio attivo: " + tpl.label + " (" + tpl.badge + ").",
      "Istruzioni specifiche di redazione: " + tpl.aiInstruction,
      "",
      "REGOLE TASSATIVE:",
      "1. Non inventare MAI valori numerici, reperti, dimensioni o negatività non presenti negli appunti dell'operatore.",
      "2. Trasforma appunti schematici e conclusioni rapide in italiano medico formale, preciso, fluido e congruo.",
      "3. Se è presente un referto precedente, valorizza il confronto clinico solo per i dati realmente menzionati.",
      "4. Rispondi ESCLUSIVAMENTE con un oggetto JSON valido con questa struttura esatta:",
      "{",
      '  "anamnesi": "testo elaborato per la prima sezione",',
      '  "reperti": "testo elaborato per la sezione centrale dei reperti/parametri",',
      '  "conclusioni": "testo elaborato per conclusioni e indicazioni",',
      '  "missing_items": ["eventuale dato clinico utile non specificato negli appunti"],',
      '  "clinical_notes": ["eventuale breve nota di coerenza o promemoria linee guida"]',
      "}",
      ""
    ];

    if (payload.priorText) {
      parts.push("=== REFERTO PRECEDENTE (ANONIMIZZATO) ===");
      parts.push(payload.priorText);
      parts.push("");
    }

    parts.push("=== APPUNTI VELOCI DELL'OPERATORE ===");
    parts.push(payload.quickNotes || "(Nessun appunto inserito)");
    parts.push("");

    parts.push("=== CONCLUSIONI / INDICAZIONI VELOCI ===");
    parts.push(payload.quickConclusions || "(Nessuna conclusione rapida inserita)");

    return parts.join("\n");
  }

  function safeParseJson(rawText) {
    var text = String(rawText || "").trim();
    text = text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    try {
      return JSON.parse(text);
    } catch (e) {
      var start = text.indexOf("{");
      var end = text.lastIndexOf("}");
      if (start !== -1 && end !== -1 && end > start) {
        return JSON.parse(text.slice(start, end + 1));
      }
      throw new Error("La risposta AI non è in formato JSON valido.");
    }
  }

  async function generateReport(payload) {
    var proxyUrl = CFG.geminiProxyUrl || "/api/gemini";
    var model = CFG.geminiModel || "gemini-2.5-flash";
    var prompt = buildPrompt(payload);

    var response = await fetch(proxyUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: model,
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.15
        }
      })
    });

    if (!response.ok) {
      var errText = await response.text();
      throw new Error("Errore API (" + response.status + "): " + errText.slice(0, 220));
    }

    var data = await response.json();
    var candidateText =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      data.candidates[0].content.parts &&
      data.candidates[0].content.parts[0] &&
      data.candidates[0].content.parts[0].text;

    if (!candidateText) {
      throw new Error("Risposta vuota ricevuta dal modello Gemini.");
    }

    var parsed = safeParseJson(candidateText);
    return {
      anamnesi: String(parsed.anamnesi || "").trim(),
      reperti: String(parsed.reperti || "").trim(),
      conclusioni: String(parsed.conclusioni || "").trim(),
      missing_items: Array.isArray(parsed.missing_items) ? parsed.missing_items : [],
      clinical_notes: Array.isArray(parsed.clinical_notes) ? parsed.clinical_notes : []
    };
  }

  return {
    generateReport: generateReport
  };
})();
