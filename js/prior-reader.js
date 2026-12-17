window.REFX_PRIOR = (function () {
  function readAsText(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        resolve(String(reader.result || ""));
      };
      reader.onerror = function () {
        reject(new Error("Impossibile leggere il file di testo."));
      };
      reader.readAsText(file, "UTF-8");
    });
  }

  function readAsArrayBuffer(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        resolve(reader.result);
      };
      reader.onerror = function () {
        reject(new Error("Impossibile leggere il contenuto binario del file."));
      };
      reader.readAsArrayBuffer(file);
    });
  }

  function extractPrintableFromBuffer(arrayBuffer) {
    var bytes = new Uint8Array(arrayBuffer);
    var decoder = new TextDecoder("latin1");
    var raw = decoder.decode(bytes);
    var matches = raw.match(/[A-Za-zÀ-ÖØ-öø-ÿ0-9.,;:!?%\/()\- \n]{5,}/g) || [];
    return matches.join(" ").replace(/\s+/g, " ").trim();
  }

  async function extractDocxText(file) {
    var buffer = await readAsArrayBuffer(file);
    if (window.JSZip) {
      var zip = await window.JSZip.loadAsync(buffer);
      var docXml = zip.file("word/document.xml");
      if (docXml) {
        var xmlText = await docXml.async("string");
        return xmlText
          .replace(/<\/w:p>/g, "\n")
          .replace(/<[^>]+>/g, " ")
          .replace(/&amp;/g, "&")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/[ \t]+/g, " ")
          .trim();
      }
    }
    return extractPrintableFromBuffer(buffer);
  }

  async function extractPdfText(file) {
    var buffer = await readAsArrayBuffer(file);
    if (window.pdfjsLib && window.pdfjsLib.getDocument) {
      var pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;
      var parts = [];
      for (var pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
        var page = await pdf.getPage(pageNum);
        var content = await page.getTextContent();
        var line = content.items
          .map(function (item) {
            return item.str || "";
          })
          .join(" ");
        parts.push(line);
      }
      return parts.join("\n").trim();
    }
    return extractPrintableFromBuffer(buffer);
  }

  function finalizeText(rawText, sourceName) {
    var clean = String(rawText || "").replace(/\r\n/g, "\n").trim();
    if (!clean) {
      throw new Error("Nessun testo leggibile estratto dal referto precedente.");
    }
    var truncated = clean.length > 12000 ? clean.slice(0, 12000) : clean;
    var privacyResult =
      window.REFX_PRIVACY && window.REFX_PRIVACY.sanitize
        ? window.REFX_PRIVACY.sanitize(truncated)
        : { text: truncated, redactedCount: 0, detectedTypes: [] };

    return {
      sourceName: sourceName || "Testo incollato",
      rawLength: clean.length,
      text: privacyResult.text,
      redactedCount: privacyResult.redactedCount,
      detectedTypes: privacyResult.detectedTypes
    };
  }

  async function readFile(file) {
    if (!file) throw new Error("Nessun file selezionato.");
    var name = String(file.name || "").toLowerCase();
    var text = "";

    if (name.endsWith(".txt") || file.type === "text/plain") {
      text = await readAsText(file);
    } else if (name.endsWith(".docx")) {
      text = await extractDocxText(file);
    } else if (name.endsWith(".pdf") || file.type === "application/pdf") {
      text = await extractPdfText(file);
    } else {
      throw new Error("Formato non supportato. Usa file .PDF, .DOCX o .TXT.");
    }

    return finalizeText(text, file.name);
  }

  function readPastedText(rawText) {
    return finalizeText(rawText, "Testo incollato");
  }

  return {
    readFile: readFile,
    readPastedText: readPastedText
  };
})();
