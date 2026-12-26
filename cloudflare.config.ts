import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
	accountId: "240e340132a0949a7f970e9c2d0e1758",
	worker: {
		name: "manosphere-report",
		compatibilityDate: "2026-02-13",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "./src/server.ts",
		observability: {
			enabled: true,
		},
		triggers: [
			triggers.scheduled({
				schedule: "0 */6 * * *",
			}),
		],
		env: {
			IS_DEMO: bindings.text("true"),
			IS_STASIS: bindings.text("true"),
			RETENTION_PERIOD: bindings.text("2w"),
			DB: bindings.d1({
				name: "manosphere-report-db",
				id: "f177cb26-15b6-4d5a-abeb-a3e9e617d2dc",
				dev: {
					remote: true,
				},
			}),
			AUDIO_BUCKET: bindings.r2({
				name: "manosphere-audio",
				dev: {
					remote: true,
				},
			}),
			EPISODE_WORKFLOW: bindings.workflow({
				name: "episode-processing",
				worker: "manosphere-report",
				exportName: "EpisodeProcessingWorkflow",
			}),
			AI: bindings.ai({}),
		},
		exports: {
			EpisodeProcessingWorkflow: exports.workflow({
				name: "episode-processing",
			}),
		},
	},
});
