import { UserController } from "../../../controllers/UserController.js";
import { Router } from "../Router.js";

export class UserRoutes {
    public static register(router: Router): void {
        const controller = new UserController();

        router.get("/users", (req, res) => controller.index(req, res));
        router.post("/users", (req, res) => controller.store(req, res));
    }
}
