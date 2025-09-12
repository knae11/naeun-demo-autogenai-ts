interface SummariseResultProps {
    result: string[];
}
export function SummariseResult({ result }: SummariseResultProps) {
    return (
        <div className="bg-white p-4 rounded-md border border-neutral-200 w-1/2 min-h-[360px]">
            <h2 className="font-medium mb-2">Summary:</h2>
            {result.length > 0 ? result.map((line, index) => <p key={index}>{line}</p>) : <p>요약결과 표시</p>}
        </div>
    );
}
