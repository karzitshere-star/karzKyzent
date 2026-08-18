/**
 * @karz/baileys
 * Karz Edition — wrapper resmi untuk API XENTRAX ANJ
 * Re-export dari @whiskeysockets/baileys dengan patch khusus Karz
 * 
 * Author  : Karz
 * Project : XENTRAX ANJ
 */

'use strict';

// ─────────────────────────────────────────────
// Re-export semua dari @whiskeysockets/baileys
// ─────────────────────────────────────────────
const Baileys = require('@whiskeysockets/baileys');

module.exports = {
    // Core
    default:                    Baileys.default,
    makeWASocket:               Baileys.default,
    useMultiFileAuthState:      Baileys.useMultiFileAuthState,

    // Download / Media
    downloadContentFromMessage: Baileys.downloadContentFromMessage,
    downloadAndSaveMediaMessage: Baileys.downloadAndSaveMediaMessage,
    prepareWAMessageMedia:      Baileys.prepareWAMessageMedia,

    // Message generation
    generateWAMessage:          Baileys.generateWAMessage,
    generateWAMessageContent:   Baileys.generateWAMessageContent,
    generateWAMessageFromContent: Baileys.generateWAMessageFromContent,
    generateMessageID:          Baileys.generateMessageID,
    extractMessageContent:      Baileys.extractMessageContent,
    getContentType:             Baileys.getContentType,

    // Store & auth
    makeInMemoryStore:          Baileys.makeInMemoryStore,

    // JID helpers
    jidDecode:                  Baileys.jidDecode,
    jidNormalizedUser:          Baileys.jidNormalizedUser,
    areJidsSameUser:            Baileys.areJidsSameUser,

    // Profile & version
    generateProfilePicture:     Baileys.generateProfilePicture,
    fetchLatestBaileysVersion:  Baileys.fetchLatestBaileysVersion,
    fetchLatestWaWebVersion:    Baileys.fetchLatestWaWebVersion,

    // Constants / Enums
    DisconnectReason:           Baileys.DisconnectReason,
    Browsers:                   Baileys.Browsers,
    WA_DEFAULT_EPHEMERAL:       Baileys.WA_DEFAULT_EPHEMERAL,
    BufferJSON:                 Baileys.BufferJSON,
    proto:                      Baileys.proto,
};
