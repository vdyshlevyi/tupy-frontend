module.exports = {
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint", "react"],
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier", // disables conflicting ESLint rules
  ],
  rules: {
    semi: ["error", "never"],
    "@typescript-eslint/no-explicit-any": "error",
    // інші правила
  },
}
