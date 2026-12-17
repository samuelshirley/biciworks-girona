// Learn more https://docs.expo.dev/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
// Brand webfonts ship as woff2.
config.resolver.assetExts.push('woff2');

module.exports = config;
