# wme-sdk-typings Constants Issue in TypeScript

This project demonstrates that it is **impossible to use constants** exported by `wme-sdk-typings` (such as `ObjectType`, `UserRank`, etc.) in TypeScript for runtime comparisons or any runtime usage.

**The goal of this repository is to request that the maintainers of `wme-sdk-typings` export these constants in a usable way.**

## The Problem

The `wme-sdk-typings` package contains a TypeScript definitions file (`.d.ts`) that declares constants with `declare const`, for example:

```typescript
declare const ObjectType: {
  readonly BIG_JUNCTION: "bigJunction";
  readonly CITY: "city";
  readonly SEGMENT: "segment";
  readonly VENUE: "venue";
  // ... etc
};
```

**The problem:** These constants are defined only at the TypeScript type level, but there is **no corresponding JavaScript implementation**. 

This means:
- ✅ TypeScript code compiles without errors
- ❌ The generated JavaScript code fails at runtime with an error `ObjectType is not defined`

## Reproducing the Issue

### Prerequisites

- Node.js and npm installed (or use the included VS Code devcontainer)
- A web browser with Tampermonkey extension installed

### Quick Setup (Recommended)

If you have VS Code with the Dev Containers extension:

1. **Open this project in VS Code**
2. **Reopen in Container** when prompted (or use Command Palette: "Dev Containers: Reopen in Container")
3. The devcontainer will automatically:
   - Install all dependencies
   - Build the project
   - Watch for changes and rebuild automatically

### Manual Setup

If you prefer not to use the devcontainer:

```bash
npm install
```

### TypeScript Type Checking

This command will compile TypeScript without errors:

```bash
npm run type-check
```

✅ **Result:** TypeScript reports no errors because the types are correctly defined.

### Build the Project

```bash
npm run build
```

This command generates the JavaScript file in `dist/main.user.js`.

### Inspecting the Generated Code

If you open `dist/main.user.js`, you'll see that references to `ObjectType` are preserved in the code, but **the `ObjectType` object is never defined**.

Example of the generated code:

```javascript
(function (wmeSdkTypings) {
    'use strict';

    function demonstrateIssue() {
        console.log("Attempting to use ObjectType...");
        try {
            // ❌ Here, wmeSdkTypings.ObjectType doesn't exist!
            console.log("ObjectType.SEGMENT =", wmeSdkTypings.ObjectType.SEGMENT);
            console.log("ObjectType.VENUE =", wmeSdkTypings.ObjectType.VENUE);
            console.log("ObjectType.NODE =", wmeSdkTypings.ObjectType.NODE);
        }
        catch (error) {
            console.error("Error using ObjectType:", error);
        }
        const someType = "segment";
        if (someType === wmeSdkTypings.ObjectType.SEGMENT) {
            console.log("This code will never execute");
        }
    }
    demonstrateIssue();

})(wmeSdkTypings); // ❌ wmeSdkTypings is never defined!
```

The problem: `wmeSdkTypings` is passed as a parameter to the function, but is never provided when called.

### Testing in the Browser (Tampermonkey)

To test directly in the Waze Map Editor and see the error in action:

1. **Install Tampermonkey** in your browser
   - [Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   - [Firefox](https://addons.mozilla.org/en/firefox/addon/tampermonkey/)

2. **Enable local file access in Tampermonkey**
   - Follow the instructions here: https://www.tampermonkey.net/faq.php?locale=en#Q204
   - This allows Tampermonkey to load the local compiled file

3. **Install the userscript in Tampermonkey**
   - Click the Tampermonkey icon > "Create a new script"
   - Copy and paste the entire content of `header-dev.js` from this project
   - **Note:** If you're using the devcontainer, the `@require` path is already configured correctly
   - **Note:** If you're not using the devcontainer, you may need to update the `@require` path to point to your local `dist/main.user.js` file
   - Save the script

4. **Open the Waze Map Editor**: https://www.waze.com/editor

5. **Open the browser console** (Press F12)

6. **Observe the error**:
   ```
   ReferenceError: wmeSdkTypings is not defined
   ```
   
   Or if the module resolves differently:
   ```
   TypeError: Cannot read properties of undefined (reading 'ObjectType')
   ```

   ![Console error screenshot](image.png)

The script attempts to use `ObjectType` but fails because it doesn't exist in the runtime environment.

## Technical Explanation

The `.d.ts` file from `wme-sdk-typings` uses `declare const` which tells TypeScript that this constant exists "somewhere" at runtime, but generates **no JavaScript code**. 

This is appropriate for types that actually exist in the runtime environment (like in WME), but it causes problems if you want to use these constants in your own TypeScript code because:

1. TypeScript thinks the constants exist
2. The TypeScript compiler doesn't replace them with their values
3. The generated code references undefined variables
4. The code fails at runtime

## Possible Solutions

The maintainers of `wme-sdk-typings` could fix this issue by:

1. **Providing a separate JavaScript file** with the constants:
   ```javascript
   // constants.js
   export const ObjectType = {
     SEGMENT: "segment",
     VENUE: "venue",
     NODE: "node",
     // etc.
   };
   ```

2. **Exporting the constants alongside the type definitions** in a way that generates actual runtime code.

3. **Documenting that these constants are not meant for runtime use** and providing the actual values in the documentation.

### Workarounds (for users)

Until this is fixed, TypeScript users need to:

1. **Redefine the constants** in your own code:
   ```typescript
   const ObjectType = {
     SEGMENT: "segment",
     VENUE: "venue",
     // etc.
   } as const;
   ```

2. **Use literal values directly**:
   ```typescript
   if (someType === "segment") { /* ... */ }
   ```

## Project Files

- `main.user.ts` - Demo code that attempts to use `ObjectType`
- `header-dev.js` - Tampermonkey userscript header for local development
- `package.json` - Minimal npm configuration
- `tsconfig.json` - TypeScript configuration
- `rollup.config.mjs` - Build configuration
- `dist/main.user.js` - Generated JavaScript code (after build)

## License

MIT
