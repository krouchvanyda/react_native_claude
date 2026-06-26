// Bundles custom font assets. Inter is the project typeface (see DESIGN.md).
// The Android copy under android/app/src/main/assets/fonts is auto-bundled; this
// entry lets `npx react-native-asset` (or a fresh link) wire iOS too.
module.exports = {
  project: {
    ios: {},
    android: {},
  },
  assets: ['./assets/fonts'],
};
