figma.showUI(__html__, {
  width: 440,
  height: 560,
  themeColors: true
});

figma.ui.onmessage = async (message) => {
  if (message.type === "insert-output") {
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });

    const text = figma.createText();
    text.name = "X to Z operation chain";
    text.fontName = { family: "Inter", style: "Regular" };
    text.fontSize = 18;
    text.lineHeight = { unit: "PIXELS", value: 28 };
    text.fills = [{ type: "SOLID", color: { r: 0.08, g: 0.09, b: 0.11 } }];
    text.characters = message.output;
    text.textAutoResize = "WIDTH_AND_HEIGHT";
    text.x = figma.viewport.center.x - 220;
    text.y = figma.viewport.center.y - 140;

    figma.currentPage.appendChild(text);
    figma.currentPage.selection = [text];
    figma.viewport.scrollAndZoomIntoView([text]);
    figma.notify("Operation chain inserted");
  }

  if (message.type === "notify") {
    figma.notify(message.message);
  }

  if (message.type === "close") {
    figma.closePlugin();
  }
};
