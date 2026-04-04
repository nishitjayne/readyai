module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: { '@': './src' },
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        },
      ],
      // NOTE: Do NOT add 'react-native-reanimated/plugin' here.
      // babel-preset-expo (SDK 51) auto-detects and adds it.
      // Adding it manually causes "Duplicate plugin" crash (Image 5 error).
    ],
  };
};
