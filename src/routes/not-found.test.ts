import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import {
	createRequestHandler,
	defaultRenderHandler,
} from "@tanstack/react-router/ssr/server";
import { describe, expect, it } from "vitest";
import { Route } from "./__root";

// Renders the real root route as the server does for a request that matches
// no page. Page routes are left out: none of them can match an unknown path.
describe("an unknown address", () => {
	it("answers 404 with the not-found page and a link back to the board", async () => {
		const handler = createRequestHandler({
			request: new Request("http://localhost/no-such-page"),
			createRouter: () =>
				createRouter({
					routeTree: Route,
					context: { queryClient: new QueryClient() },
					isServer: true,
				}),
		});
		const response = await handler(defaultRenderHandler);
		expect(response.status).toBe(404);
		const html = await response.text();
		expect(html).toContain("<h1>This page doesn&#x27;t exist.</h1>");
		expect(html).toMatch(/<a [^>]*href="\/"[^>]*>Back to the board<\/a>/);
	});
});
