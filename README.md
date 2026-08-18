# @karz/baileys

**Karz Edition** — WhatsApp Web API wrapper untuk project **XENTRAX ANJ**.

Fork/wrapper dari [`@whiskeysockets/baileys`](https://www.npmjs.com/package/@whiskeysockets/baileys) dengan re-export bersih,
tanpa TypeScript-only types yang bikin error di Node.js runtime.

---

## Install

### Via npm (Pterodactyl-safe, TIDAK kena EALLOWGIT)
```bash
npm install @whiskeysockets/baileys@^6.7.16
```

Lalu di `package.json` project XENTRAX ANJ kamu:
```json
{
  "dependencies": {
    "@whiskeysockets/baileys": "^6.7.16"
  }
}
```

### Via GitHub (kalau mau host sendiri di GitHub)
Buat repo `github.com/Karz-XENTRAX/baileys`, push semua file ini, lalu:
```json
{
  "dependencies": {
    "@karz/baileys": "github:Karz-XENTRAX/baileys"
  }
}
```

> ⚠️ GitHub install (`github:`) diblokir di Pterodactyl (error EALLOWGIT).
> Pakai npm install biasa kalau deploy di panel.

---

## Cara pakai di index.js

```js
const {
    default: makeWASocket,
    useMultiFileAuthState,
    downloadContentFromMessage,
    generateWAMessage,
    makeInMemoryStore,
    getContentType,
    BufferJSON,
    proto,
    jidDecode,
    jidNormalizedUser,
    areJidsSameUser,
    generateMessageID,
    generateProfilePicture,
    DisconnectReason,
    WA_DEFAULT_EPHEMERAL,
    Browsers,
    fetchLatestBaileysVersion,
    downloadAndSaveMediaMessage,
    extractMessageContent,
} = require('@whiskeysockets/baileys');
```

---

## Author

**Karz** — XENTRAX ANJ Project  
Built with 🖤 untuk panel Pterodactyl.
