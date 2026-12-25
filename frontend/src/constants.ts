import siteConfig from "@generated/docusaurus.config";

// https://api.open.mp unless OMP_API_ADDRESS was set for the build (see docusaurus.config.ts).
export const API_ADDRESS = String(siteConfig.customFields?.apiAddress ?? "https://api.open.mp").replace(/\/$/, "");
