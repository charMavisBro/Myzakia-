import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";

export default eslint.config({
    ignores: ['dist']
}, {
    extends: [js.configs.recommended, ...eslint.configs.recommended],
    files: ["**/*.{js,jsx}"],
    languageOptions: {
        parserOptions: {
            ecmaVersion: "latest",
            sourceType: "module"
        },
        globals: {
            ...globals.browser
        }
    },
    plugins: {
        "react-hooks": reactHooks,
        "react-refresh": reactRefresh
    },
    rules: {
        "react-hooks/rules-of-hooks": "error",
        "react-hooks/exhaustive-deps": "warn",
        "react-refresh/only-export-components": [
            "warn",
            { allowConstantExport: true }
        ]
    }
}
)
