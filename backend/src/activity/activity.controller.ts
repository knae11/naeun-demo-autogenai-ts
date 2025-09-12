import { Controller, Get, ValidationPipe, Query } from "@nestjs/common";
import { ActivityService } from "./activity.service";
import { ActivityRequest, Pageable } from "./dto/activity-request.dto";

@Controller()
export class ActivityController {
    constructor(private readonly activityService: ActivityService) {}

    @Get("usage")
    public async activity(
        @Query(new ValidationPipe({ transform: true })) pageable: Pageable,
        @Query(new ValidationPipe({ transform: true })) request: ActivityRequest,
    ) {
        return this.activityService.getUsage(pageable, request);
    }
}
