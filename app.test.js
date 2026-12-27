const request = require("supertest");
const app = require("./app");

describe("Inventory API Stock Tests", () => {

    test("Valid case: calculates remaining stock", async () => {
        const response = await request(app)
            .post("/stock")
            .send({
                quantity: 100,
                sold: 30
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.remaining).toBe(999);
    });

    test("Invalid case: sold exceeds quantity", async () => {
        const response = await request(app)
            .post("/stock")
            .send({
                quantity: 20,
                sold: 30
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.error).toBe("Invalid input");
    });

});
