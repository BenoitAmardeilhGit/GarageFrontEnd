import { CarsHandler } from "../handlers/CarsHandler";
import { DashboardHandler } from "../handlers/DashboardHandler";
import { UsersHandler } from "../handlers/UsersHandler";
import type { Router } from "./Router";

export function routerConfig(router: Router){
  router.register(  {
      path: /^\/dashboard$/,
      handler: new DashboardHandler()
  });

  router.register({
    path: /^\/utilisateurs$/,
    handler: new UsersHandler()
  });

  router.register({
    path: /^\/vehicules$/,
    handler: new CarsHandler()
  });

  router.initialize();
}