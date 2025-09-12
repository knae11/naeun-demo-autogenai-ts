import { Injectable } from "@nestjs/common";
import { Activity } from "@prisma/client";
import { PrismaService } from "src/prisma/prisma.service";
import { ActivityRequest, Pageable } from "./dto/activity-request.dto";

@Injectable()
export class ActivityService {
    constructor(private prisma: PrismaService) {}

    public async getUsage(pageable: Pageable, request: ActivityRequest): Promise<Activity[]> {
        const skip = (pageable.page - 1) * pageable.size;
        return await this.prisma.activity.findMany({
            skip,
            take: pageable.size,
            where: { model: request.model, time: { gte: request.since } },
            orderBy: { time: "desc" },
        });
    }

    public async recordActivity(action: string, model: string) {
        await this.prisma.activity.create({
            data: { model, action },
        });
    }
}
