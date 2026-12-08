import { useEffect, useRef, useState } from "react";
import { Button, Provider, defaultTheme } from "@adobe/react-spectrum";
import Checkmark from "@spectrum-icons/workflow/Checkmark";
import Alert from "@spectrum-icons/workflow/Alert";
import { createRoot } from "react-dom/client";

const LABELS = { success: "Sent", error: "Failed" };
const DURATIONS = { success: 2000, error: 4000 };

function SendButton({ action, timeout = 5000, children }) {
	const [status, setStatus] = useState("idle");
	const controller = useRef(null);
	const mounted = useRef(true);

	useEffect(() => () => {
		mounted.current = false;
		controller.current?.abort();
	}, []);

	useEffect(() => {
		if (status !== "success" && status !== "error") return;
		const timer = setTimeout(() => setStatus("idle"), DURATIONS[status]);
		return () => clearTimeout(timer);
	}, [status]);

	async function handlePress() {
		controller.current = new AbortController();
		const { signal } = controller.current;
		const timer = setTimeout(() => controller.current.abort(), timeout);
		setStatus("pending");
		try {
			await action(signal);
			if (mounted.current) setStatus("success");
		} catch {
			if (mounted.current) setStatus("error");
		} finally {
			clearTimeout(timer);
		}
	}

	const done = status === "success" || status === "error";
	return (
		<>
			<Button variant="accent" isPending={status === "pending"} onPress={handlePress}>
				{status === "success" && <Checkmark />}
				{status === "error" && <Alert />}
				{done ? LABELS[status] : children}
			</Button>
			<span role="status" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>
				{done ? LABELS[status] : ""}
			</span>
		</>
	);
}

const send = () => new Promise((done) => setTimeout(done, 1000));
createRoot(document.getElementById("app")).render(
	<Provider theme={defaultTheme}>
		<SendButton action={send}>Send</SendButton>
	</Provider>,
);
