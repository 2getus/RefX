window.REFX_PRIVACY = (function () {
  var PATTERNS = [
    {
      label: "Codice Fiscale",
      regex: /\b[A-Z]{6}\d{2}[A-EHLMPR-T]\d{2}[A-Z]\d{3}[A-Z]\b/gi,
      replacement: "[CF_OMESSO]"
    },
    {
      label: "Email",
      regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z]{2,}\b/gi,
      replacement: "[EMAIL_OMESSA]"
    },
    {
      label: "Telefono",
      regex: /(?:\+39\s?)?(?:0\d{1,3}[\s.-]?\d{5,8}|3\d{2}[\s.-]?\d{6,7})\b/g,
      replacement: "[TEL_OMESSO]"
    },
    {
      label: "Anagrafica esplicita",
      regex: /\b(?:paziente|sig\.?ra|sig\.?|nome|cognome|nato\s+a|nata\s+a)\s*[:\-]?\s*[A-ZÀ-ÖØ-Ý][a-zà-öø-ÿ]+(?:\s+[A-ZÀ-ÖØ-Ý][a-zà-öø-ÿ]+){0,2}/gi,
      replacement: "[ANAGRAFICA_OMESSA]"
    },
    {
      label: "Data di nascita",
      regex: /\b(?:nato\/a|nato|nata|d\.?n\.?)\s*(?:il|:)?\s*\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}\b/gi,
      replacement: "[DATA_NASCITA_OMESSA]"
    },
    {
      label: "Numero nosologico / ID",
      regex: /\b(?:nosografico|nosologico|id\s*paziente|codice\s*paziente)\s*[:#\-]?\s*[A-Z0-9\-\/]{4,}\b/gi,
      replacement: "[ID_OMESSO]"
    }
  ];

  function sanitize(rawText) {
    var text = String(rawText || "");
    var count = 0;
    var detected = [];

    for (var i = 0; i < PATTERNS.length; i += 1) {
      var rule = PATTERNS[i];
      var matched = text.match(rule.regex);
      if (matched && matched.length > 0) {
        count += matched.length;
        if (detected.indexOf(rule.label) === -1) {
          detected.push(rule.label);
        }
        text = text.replace(rule.regex, rule.replacement);
      }
    }

    return {
      text: text,
      redactedCount: count,
      detectedTypes: detected
    };
  }

  return {
    sanitize: sanitize
  };
})();
