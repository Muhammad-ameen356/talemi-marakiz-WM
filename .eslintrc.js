module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: ["eslint:recommended", "plugin:jest/recommended", "airbnb", "prettier"],
  overrides: [],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  plugins: ["react", "jest"],
  rules: {
    semi: ["error", "always"],
    quotes: ["error", "double"],
    "no-console": 1,
    "import/prefer-default-export": 0,
    "default-param-last": 0,
    "react/react-in-jsx-scope": 0,
    "react/jsx-filename-extension": ["error", { extensions: [".js"] }],
    "react/jsx-uses-react": 0,
    "import/no-extraneous-dependencies": 0,
    "import/no-unresolved": 0,
    // TODO: Need to remove in future
    "react/prop-types": 0,
    // TODO: __________________________
    "react/function-component-definition": [
      2,
      {
        namedComponents: "arrow-function",
        unnamedComponents: "arrow-function",
      },
    ],
    "react/jsx-props-no-spreading": 0,
    "no-param-reassign": [2, { props: false }],
  },
  reportUnusedDisableDirectives: true,
};
