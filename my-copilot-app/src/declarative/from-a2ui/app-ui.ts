// Doc: generative-ui/components/from-a2ui, "Convert a custom catalog" (Vue tab), "After", verbatim.
import { z } from "zod"; // ADDED: used, never imported
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/vue/v2/generative-ui";
import Airport from "./components/Airport.vue"; // ADDED: used, never defined on the page
import Arrow from "./components/Arrow.vue"; // ADDED: used, never defined on the page

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
