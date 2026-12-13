import type { QueryClient } from "@tanstack/react-query";
import {
	createRootRouteWithContext,
	HeadContent,
	Link,
	Scripts,
} from "@tanstack/react-router";
import { PaddockShell } from "@/components/PaddockShell";
import { Toaster } from "@/components/ui/sonner";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
	{
		head: () => ({
			meta: [
				{ charSet: "utf-8" },
				{ name: "viewport", content: "width=device-width, initial-scale=1" },
				{ title: "SSM — Shit Show Manager" },
			],
			links: [
				{ rel: "stylesheet", href: appCss },
				{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
				{ rel: "preconnect", href: "https://fonts.googleapis.com" },
				{
					rel: "stylesheet",
					href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap",
				},
			],
		}),
		shellComponent: RootDocument,
		notFoundComponent: NotFound,
	},
);

function NotFound() {
	return (
		<PaddockShell>
			<main className="sign-in-page">
				<div className="eyebrow">SHIT SHOW MANAGER</div>
				<h1>This page doesn't exist.</h1>
				<p>
					Nothing lives at this address. Every PR and ticket is on the board.
				</p>
				<Link
					to="/"
					className="inline-flex h-10 items-center rounded-md border border-line bg-panel px-4 text-sm font-medium text-chalk transition-colors hover:border-dim"
				>
					Back to the board
				</Link>
			</main>
		</PaddockShell>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<Toaster />
				<Scripts />
			</body>
		</html>
	);
}
