import { FormEvent, useState } from "react";
interface SummariseFormProps {
    onResult: (summary: string[]) => void; // App에서 내려주는 콜백
}
export function SummariseForm({ onResult }: SummariseFormProps) {
    const [text, setText] = useState("");
    const [model, setModel] = useState<string>("hopeful-ai");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        // TODO - done
        event.preventDefault();

        try {
            const response = await fetch("http://localhost:8080/summarise", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    model,
                    input: text,
                }),
            });

            const data = await response.json();
            onResult(data.choices);
        } catch (err) {
            console.error("API 요청실패", err);
            onResult(["FAILED"]);
        }
    }

    return (
        <form className="mr-4 w-1/2 bg-white rounded-md border border-neutral-200 p-4" onSubmit={handleSubmit}>
            <label className="block mb-4">
                <span className="block font-medium mb-4">Text to summarise</span>
                <textarea
                    className="border border-neutral-400 p-4 w-full rounded-md h-[360px] resize-none"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            </label>
            <label className="block mb-4">
                <span className="block font-medium mb-2">Select Model</span>
                <select
                    value={model}
                    onChange={(e) => setModel(e.target.value as "hopeful-ai" | "rapid-ai")}
                    className="border border-neutral-400 p-2 w-full rounded-md mb-4"
                >
                    <option value="hopeful-ai">Hopeful AI</option>
                    <option value="rapid-ai">Rapid AI</option>
                </select>
            </label>
            <button type="submit" className="p-3 bg-neutral-800 rounded-md text-white font-medium hover:bg-neutral-900">
                Summarise
            </button>
        </form>
    );
}
