async function onStartup() {

  Zotero.debug("Zotero Link Plugin started");

  const windows = Services.wm.getEnumerator(
    "navigator:browser"
  );

  while (windows.hasMoreElements()) {
    addMenuItem(windows.getNext());
  }
}

async function onShutdown() {

  const windows = Services.wm.getEnumerator(
    "navigator:browser"
  );

  while (windows.hasMoreElements()) {

    const win: any = windows.getNext();

    const menuItem = win.document.getElementById(
      "zotero-copy-markdown-link"
    );

    if (menuItem) {
      menuItem.remove();
    }
  }
}

function addMenuItem(win: any) {

  if (!win.ZoteroPane) {
    return;
  }

  const doc = win.document;

  if (
    doc.getElementById(
      "zotero-copy-markdown-link"
    )
  ) {
    return;
  }

  const menu = doc.getElementById(
    "zotero-itemmenu"
  );

  if (!menu) {
    Zotero.debug("zotero-itemmenu not found");
    return;
  }

  const menuItem =
    doc.createXULElement("menuitem");

  menuItem.id =
    "zotero-copy-markdown-link";

  menuItem.setAttribute(
    "label",
    "Copy Zotero Markdown Link"
  );

  menuItem.addEventListener(
    "command",
    async () => {

      const items =
        win.ZoteroPane.getSelectedItems();

      if (!items.length) {

        win.alert("No item selected");

        return;
      }

      const item = items[0];

      const itemKey = item.key;

      const libraryID =
        item.libraryID;

      const title =
        item.getField("title");

      const libPrefix =
        libraryID === 1
          ? "library"
          : `groups/${libraryID}`;

      const zoteroLink =
        `[${title}](` +
        `zotero://select/` +
        `${libPrefix}/items/` +
        `${itemKey})`;

      Zotero.Utilities.Internal
        .copyTextToClipboard(
          zoteroLink
        );

      win.alert(
        "Markdown Zotero link copied"
      );
    }
  );

  menu.appendChild(menuItem);
}

export default {
  onStartup,
  onShutdown,
};
