import { registerAdminRoute } from 'discourse/lib/plugin-api';
import routeMap from '../verify-requests-route-map';
import { withPluginApi } from "discourse/lib/plugin-api";

export default {
  name: "verify-requests",
  initialize() {
    withPluginApi("0.8.31", (api) => {
      registerAdminRoute(routeMap);
    });
  },
};