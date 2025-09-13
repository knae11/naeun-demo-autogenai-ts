import { Test, TestingModule } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import * as request from "supertest";
import { AppModule } from "../src/app.module";

describe("AppController (e2e)", () => {
    let app: INestApplication;

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });
    
    it("/summarise (POST) should return summary", async () => {
        const payload = {
            model: "hopeful-ai",
            input: "NestJS is a progressive Node.js framework..."
        };

        const response = await request(app.getHttpServer())
            .post("/summarise")
            .send(payload)
            .expect(201); // 혹은 실제 API status 코드 확인

        // 결과 검증
        expect(response.body).toHaveProperty("choices");
        expect(Array.isArray(response.body.choices)).toBe(true);
        expect(response.body.choices.length).toBeGreaterThan(0);
        response.body.choices.forEach((text: string) => {
            expect(typeof text).toBe("string");
        });
    });
});
