"use strict";

const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { FuseV1Options, FuseVersion } = require("@electron/fuses");

const packagedRoots = new Set(["dist", "electron"]);
const packagedFiles = new Set(["package.json", "THIRD_PARTY_NOTICES.md"]);

function ignoreOutsideDesktopRuntime(filePath) {
  const relative = filePath.replaceAll("\\", "/").replace(/^\/+/, "");
  if (!relative) return false;
  const [topLevel] = relative.split("/");
  return !packagedRoots.has(topLevel) && !packagedFiles.has(topLevel);
}

function removeFileProviderAttribute(attribute, appPath) {
  try {
    execFileSync("xattr", ["-dr", attribute, appPath], { stdio: "ignore" });
  } catch {
    // The attribute may not exist outside a File Provider-backed workspace.
  }
}

module.exports = {
  // A File Provider-backed workspace can immediately reattach Finder metadata to
  // nested .app/framework bundles and invalidate strict codesign verification.
  // CI/release checks can place the output on a normal temporary volume.
  outDir: process.env.ALEJANDRIA_OUT_DIR || "out",
  packagerConfig: {
    name: "Alejandría",
    executableName: "Alejandria",
    appBundleId: "com.alejandria.desktop",
    helperBundleId: "com.alejandria.desktop.helper",
    appCategoryType: "public.app-category.education",
    appCopyright: `Copyright © ${new Date().getFullYear()} Alejandría`,
    extendInfo: {
      NSAppTransportSecurity: {
        NSAllowsArbitraryLoads: false
      }
    },
    asar: true,
    prune: false,
    ignore: ignoreOutsideDesktopRuntime,
    icon: process.platform === "darwin"
      ? path.join(__dirname, "electron", "assets", "Alejandria")
      : process.platform === "linux"
        ? path.join(__dirname, "public", "alejandria-512.png")
        : undefined
  },
  makers: [
    {
      name: "@electron-forge/maker-zip",
      platforms: ["darwin"]
    }
  ],
  hooks: {
    postPackage: async (_forgeConfig, result) => {
      if (result.platform !== "darwin") return;
      const identity = process.env.ALEJANDRIA_CODESIGN_IDENTITY || "-";
      for (const outputPath of result.outputPaths) {
        const appPath = path.join(outputPath, "Alejandría.app");
        removeFileProviderAttribute("com.apple.FinderInfo", appPath);
        removeFileProviderAttribute("com.apple.fileprovider.fpfs#P", appPath);
        execFileSync("codesign", ["--force", "--deep", "--sign", identity, appPath], {
          stdio: "inherit"
        });
        removeFileProviderAttribute("com.apple.FinderInfo", appPath);
        removeFileProviderAttribute("com.apple.fileprovider.fpfs#P", appPath);
      }
    }
  },
  plugins: [
    {
      name: "@electron-forge/plugin-fuses",
      config: {
        version: FuseVersion.V1,
        [FuseV1Options.RunAsNode]: false,
        [FuseV1Options.EnableCookieEncryption]: true,
        [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
        [FuseV1Options.EnableNodeCliInspectArguments]: false,
        [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
        [FuseV1Options.OnlyLoadAppFromAsar]: true,
        [FuseV1Options.GrantFileProtocolExtraPrivileges]: false
      }
    }
  ]
};
