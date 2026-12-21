import { bindings, defineConfig } from "cf/config";

import * as entrypoint from "./src/index.js" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "chessopenings-sync",
		compatibilityDate: "2026-12-01",
		entrypoint,
		env: {
			DB: bindings.d1({ id: "c5f0c707-6e13-43d0-88be-40a311ea07d4", name: "chessopenings-sync" }),
			// The Google sign-in client's ID. It is public: every page that shows a Google button carries it.
			GOOGLE_CLIENT_ID: bindings.text("174645412629-a0ultq32fe8qcrdcq4rod5h15f8oc5n2.apps.googleusercontent.com"),
		},
	},
});
