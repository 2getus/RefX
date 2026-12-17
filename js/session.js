window.REFX_SESSION = (function () {
  var CFG = window.REFX_CONFIG || {};
  var STANDALONE_USER = {
    id: "standalone-refx-dev",
    full_name: "Medico RefX (Standalone)",
    role: "Medico",
    reparto: "Urologia",
    isStandalone: true
  };

  function getReturnUrl() {
    return CFG.upointReturnUrl || "https://upoint-beta.vercel.app/";
  }

  function goBackToUpoint() {
    window.location.href = getReturnUrl();
  }

  async function resolveSession() {
    return STANDALONE_USER;
  }

  function isAuthorized() {
    return true;
  }

  return {
    resolveSession: resolveSession,
    getReturnUrl: getReturnUrl,
    goBackToUpoint: goBackToUpoint,
    isAuthorized: isAuthorized
  };
})();
