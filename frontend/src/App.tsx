import { SummariseForm } from "./SummariseForm";
import { useState } from "react";
import { SummariseResult } from "./SummariseResult";

function App() {
    const [summary, setSummary] = useState<string[]>([]); // 서버에서 내려온 요약 결과 저장
    return (
        <div className="bg-neutral-100 min-h-screen">
            <main className="max-w-[1200px] m-auto pt-4">
                <h1 className="text-4xl font-light mb-6">AutogenAI Interview</h1>
                <div className="flex">
                    <SummariseForm onResult={(res) => setSummary(res)} />
                    <SummariseResult result = {summary}/>
                </div>
            </main>
        </div>
    );
}

export default App;
