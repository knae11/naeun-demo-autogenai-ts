import { IsDate, IsString, IsInt, Min } from "class-validator";
import { Type } from "class-transformer";

export class ActivityRequest {
    @IsString()
    public model: string;
    @IsDate()
    @Type(() => Date)
    public since: Date;
}
export class Pageable {
    @Type(() => Number)
    public page = 0;
    @Type(() => Number)
    public size = 10;
}