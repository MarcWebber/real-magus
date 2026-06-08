(function attachBodyReplacer(root, factory) {
  const api = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }

  root.BodyReplacer = api;
})(typeof globalThis !== "undefined" ? globalThis : window, function createBodyReplacer() {
  function isTargetMemberPage(locationLike) {
    return locationLike.hostname === "magus.ink" && /^\/member\/?$/.test(locationLike.pathname);
  }

  function parseBodyAttributes(attributeSource) {
    const attributes = [];
    const attributePattern = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let match;

    while ((match = attributePattern.exec(attributeSource)) !== null) {
      attributes.push({
        name: match[1],
        value: match[2] ?? match[3] ?? match[4] ?? "",
      });
    }

    return attributes;
  }

  function extractBodyPayload(html) {
    const source = String(html ?? "");
    const openBody = /<body\b([^>]*)>/i.exec(source);

    if (!openBody) {
      return {
        innerHtml: source,
        bodyAttributes: [],
      };
    }

    const innerStart = openBody.index + openBody[0].length;
    const afterOpenBody = source.slice(innerStart);
    const closeBody = /<\/body\s*>/i.exec(afterOpenBody);
    const innerEnd = closeBody ? innerStart + closeBody.index : source.length;

    return {
      innerHtml: source.slice(innerStart, innerEnd),
      bodyAttributes: parseBodyAttributes(openBody[1]),
    };
  }

  function replaceDocumentBody(documentLike, html) {
    if (!documentLike || !documentLike.body) {
      throw new Error("Document body is not available.");
    }

    const payload = extractBodyPayload(html);
    const { body } = documentLike;

    while (body.attributes.length > 0) {
      body.removeAttribute(body.attributes[0].name);
    }

    for (const attribute of payload.bodyAttributes) {
      body.setAttribute(attribute.name, attribute.value);
    }

    body.innerHTML = payload.innerHtml;
    return payload;
  }

  return {
    extractBodyPayload,
    isTargetMemberPage,
    replaceDocumentBody,
  };
});
