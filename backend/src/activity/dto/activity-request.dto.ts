import { IsDate, IsString } from "class-validator";
import { Type } from "class-transformer";

export default class ActivityRequest {
    @IsString()
    public model: string;
    @IsDate()
    @Type(() => Date)
    public since: Date;
}
