const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Support .wasm assets for web SQLite and other webassembly libraries
config.resolver.assetExts.push('wasm');

module.exports = config;
