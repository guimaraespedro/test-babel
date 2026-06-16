// Using expo babel preset so we can use expo cli features.
module.exports = {
  presets: [["babel-preset-expo", { decorators: { version: "2023-05" } }]],
  plugins: [["@babel/plugin-transform-class-static-block"]],
};
