module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // must be the last!!
    'react-native-worklets/plugin',
  ],
};
