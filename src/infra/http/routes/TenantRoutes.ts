import { TenantController } from "../../../controllers/TenantController.js";
import { Router } from "../Router.js";

export class TenantRoutes {
    public static register(router: Router): void {
        const controller = new TenantController();

        router.get("/tenants", (req, res) => controller.index(req, res));
        router.post("/tenants", (req, res) => controller.store(req, res));
    }
}
