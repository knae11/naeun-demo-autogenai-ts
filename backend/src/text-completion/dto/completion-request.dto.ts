import { IsString, IsNotEmpty } from "class-validator";

export default class CompletionRequest {
    @IsString()
    @IsNotEmpty()
    public model: string;
    
    @IsString()
    @IsNotEmpty()
    public input: string;
}
