import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

const eslintConfig = await (async () => {
    const react = await import("eslint-plugin-react");
    const reactHooks = await import("eslint-plugin-react-hooks");
    const tsPlugin = await import("@typescript-eslint/eslint-plugin");
    const tsParser = (await import("@typescript-eslint/parser")).default;

    return [
        ...compat.extends(
            "plugin:react/recommended",
            "plugin:@typescript-eslint/recommended"
        ),
        {
            files: ["**/*.{ts,tsx,js,jsx}"],
            languageOptions: {
                parser: tsParser,
                ecmaVersion: 2021,
                sourceType: "module",
                globals: {
                    VERSION: true,
                    DEVICE: true,
                    HOST: true,
                    BUILD: true,
                },
            },
            plugins: {
                react: react.default,
                "react-hooks": reactHooks.default,
                "@typescript-eslint": tsPlugin.default,
            },
            settings: {
                react: {
                    version: "detect",
                },
            },
            rules: {
                // React
                "react/prop-types": "off",
                "react/no-children-prop": "off",
                "react-hooks/exhaustive-deps": "off",
                "react/react-in-jsx-scope": "off",
                "react/display-name": "off",
                // TypeScript
                "@typescript-eslint/no-unused-vars": "error",
                "@typescript-eslint/no-empty-interface": ["error", { allowSingleExtends: true }],
                "@typescript-eslint/no-var-requires": "off",
                "@typescript-eslint/no-explicit-any": "off",

                // JavaScript
                "comma-dangle": [
                    "error",
                    {
                        arrays: "always-multiline",
                        objects: "always-multiline",
                        imports: "always-multiline",
                        exports: "never",
                        functions: "ignore",
                    },
                ],
                "no-cond-assign": ["error", "always"],
                "no-constant-condition": "error",
                "no-extra-parens": ["error", "functions"],
                "no-extra-semi": "error",
                "no-unreachable": "error",
                "use-isnan": "error",
                "valid-typeof": "error",
                "block-scoped-var": "error",
                "eqeqeq": "error",
                "no-alert": "warn",
                "no-eval": "error",
                "no-fallthrough": "error",
                "no-floating-decimal": "error",
                "no-implied-eval": "error",
                "no-param-reassign": ["warn", { props: true }],
                "radix": "error",
                "arrow-spacing": ["error", { before: true, after: true }],
                "no-var": "error",
                "object-shorthand": ["error", "always"],
                "strict": ["error", "never"],
                "no-undef-init": "error",
                "newline-before-return": "error",
                "no-duplicate-imports": "warn",
                "comma-spacing": ["error", { before: false, after: true }],
                "comma-style": ["error", "last"],
                "computed-property-spacing": ["error", "never"],
                indent: "off",
                "max-len": ["error", { code: 160 }],
                "jsx-quotes": ["error", "prefer-double"],
                "new-parens": "error",
                "no-array-constructor": "error",
                "no-mixed-spaces-and-tabs": "error",
                "no-multiple-empty-lines": ["error", { max: 2, maxEOF: 1 }],
                "no-trailing-spaces": "error",
                "object-curly-spacing": ["error", "always"],
                "one-var": ["error", "never"],
                "padded-blocks": ["error", "never"],
                quotes: ["warn", "single", { avoidEscape: true }],
                semi: ["error", "always", { omitLastInOneLineBlock: true }],
                "semi-spacing": ["error", { before: false, after: true }],
                "keyword-spacing": "error",
                "space-before-blocks": "error",
                "space-before-function-paren": ["error", { anonymous: "always", named: "never" }],
                "space-in-parens": ["error", "never"],
                "space-infix-ops": "error",
                "space-unary-ops": ["error", { words: true, nonwords: false }],
                "spaced-comment": [
                    "error",
                    "always",
                    {
                        exceptions: ["-", "+"],
                        markers: ["=", "!", "/"],
                    },
                ],
            },
        },
    ];
})();

export default eslintConfig;
