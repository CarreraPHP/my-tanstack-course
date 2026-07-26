import { Link } from "@tanstack/react-router";
import { authClient } from "#/lib/auth-client";

export default function BetterAuthHeader() {
	const { data: session, isPending } = authClient.useSession();

	if (isPending) {
		return <div className="h-8 w-8 animate-pulse bg-neutral-100" />;
	}

	if (session?.user) {
		return (
			<div className="flex items-center gap-2">
				<div className="flex h-8 w-8 items-center justify-center bg-neutral-100">
					<span className="text-xs font-medium">
						{session.user.name?.charAt(0).toUpperCase() || "U"}
					</span>
				</div>
				<span className="text-sm">{session.user.name}</span>
				<button
					type="button"
					onClick={() => {
						void authClient.signOut();
					}}
					className="h-9 border px-4 text-sm font-medium"
				>
					Sign out
				</button>
			</div>
		);
	}

	return (
		<Link to="/login" className="text-sm font-medium">
			Log in
		</Link>
	);
}
