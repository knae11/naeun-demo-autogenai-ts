import { Injectable } from "@nestjs/common";
import { HopefulAiService } from "./hopeful-ai.service";
import { RapidAiService } from "./rapid-ai.service";
import CompletionResponse from "./dto/completion-response.dto";
import CompletionRequest from "./dto/completion-request.dto";
import { AiResponse } from "./dto/ai-response.interface";

const promptTemplates = [
    (input: string) => `${input}\n\n Summarise the above text.`,
    (input: string) => `${input}\n\n TL;DR:`,
    (input: string) => `${input}\n\n Rewrite the above in a few short sentences.`,
];

@Injectable()
export class TextCompletionService {
    constructor(private readonly hopefulAiService: HopefulAiService, private readonly rapidAiService: RapidAiService) {}

    public async summarise(request: CompletionRequest): Promise<CompletionResponse> {
        const choices: string[] = [];
        for (const template of promptTemplates) {
            const prompt = template(request.input);
            const response = await this.makePostRequest(request.model, prompt);
            choices.push(response.text);
        }

        return { choices };
    }

    private async makePostRequest(model: string, prompt: string): Promise<AiResponse> {
        if (model === "hopeful-ai") {
            return await this.hopefulAiService.makePostRequest(prompt, "summarise");
        }
        if (model === "rapid-ai") {
            return await this.rapidAiService.makePostRequest(prompt, "summarise");
        }
        throw new Error(`IllegalArgumentException: Unknown model "${model}"`);
    }
}
