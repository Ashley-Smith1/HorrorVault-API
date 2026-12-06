import request from "supertest";

jest.mock("../src/config/firebaseConfig", () => ({
    db: {},
    auth: {}
}));

import app from "../src/app";

describe("Health Check", () => {
    it("should return status 200 and OK message", async () => {
        const res = await request(app).get("/health");
        expect(res.status).toBe(200);
        expect(res.body.status).toBe("OK");
    });
});