(function initMagusMemberBodyReplacement() {
  const logPrefix = "[real-magus-member-body-replacer]";

  function waitForBody() {
    if (document.body) {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      document.addEventListener("DOMContentLoaded", resolve, { once: true });
    });
  }

  async function replaceBodyFromExtensionResource() {
    if (!globalThis.BodyReplacer.isTargetMemberPage(window.location)) {
      return;
    }

    const bodyUrl = chrome.runtime.getURL("body.html");
    const response = await fetch(bodyUrl);

    if (!response.ok) {
      throw new Error(`Failed to load body.html: ${response.status} ${response.statusText}`);
    }

    const replacementHtml = await response.text();
    await waitForBody();
    globalThis.BodyReplacer.replaceDocumentBody(document, replacementHtml);
  }

  replaceBodyFromExtensionResource().catch((error) => {
    console.error(logPrefix, error);
  });
})();
