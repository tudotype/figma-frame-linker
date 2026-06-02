// Frame Linker — Figma Plugin
// Generates share links for every selected frame/top-level node.

figma.showUI(__html__, { width: 520, height: 600 });

const ROOT_FILE_KEY_STORAGE = "frameLinkerFileKey";

function normalizeFileKey(fileKey) {
  return typeof fileKey === "string" ? fileKey.trim() : "";
}

let cachedFileKey = normalizeFileKey(figma.fileKey);
let fileKeySource = cachedFileKey ? "detected" : "missing";

function loadSavedFileKey() {
  if (cachedFileKey) {
    return;
  }

  const savedFileKey = normalizeFileKey(
    figma.root.getPluginData(ROOT_FILE_KEY_STORAGE)
  );

  if (savedFileKey) {
    cachedFileKey = savedFileKey;
    fileKeySource = "saved";
  }
}

function getLinks() {
  const selection = figma.currentPage.selection;

  if (selection.length === 0) {
    figma.ui.postMessage({
      type: "no-selection",
      fileKey: cachedFileKey,
      fileKeySource: fileKeySource,
    });
    return;
  }

  const links = selection.map((node) => {
    const urlNodeId = node.id.replace(":", "-");
    // Build URL only if we have a file key; otherwise send partial data
    const url = cachedFileKey
      ? `https://www.figma.com/design/${cachedFileKey}/?node-id=${urlNodeId}`
      : null;

    return {
      name: node.name,
      type: node.type,
      id: node.id,
      nodeIdUrl: urlNodeId,
      url: url,
    };
  });

  figma.ui.postMessage({
    type: "links",
    links,
    fileKey: cachedFileKey,
    fileKeySource: fileKeySource,
  });
}

// Run on launch
loadSavedFileKey();
getLinks();

// Listen for UI requests
figma.ui.onmessage = (msg) => {
  if (msg.type === "refresh") {
    getLinks();
  }
  if (msg.type === "set-file-key") {
    cachedFileKey = normalizeFileKey(msg.fileKey);
    fileKeySource = cachedFileKey ? "manual" : "missing";
    figma.root.setPluginData(ROOT_FILE_KEY_STORAGE, cachedFileKey);
    getLinks();
  }
  if (msg.type === "close") {
    figma.closePlugin();
  }
};

// Update when selection changes
figma.on("selectionchange", () => {
  getLinks();
});
