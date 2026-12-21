import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "./src/index.js" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "chess",
		compatibilityDate: "2026-12-01",
		entrypoint,
		env: {
			DB: bindings.d1({ id: "55cd2627-cec3-48e1-aca4-7efe59c33366", name: "chess" }),
			// The Google sign-in client's ID. It is public: every page that shows a Google button carries it.
			GOOGLE_CLIENT_ID: bindings.text("174645412629-a0ultq32fe8qcrdcq4rod5h15f8oc5n2.apps.googleusercontent.com"),
		},
	},
});
