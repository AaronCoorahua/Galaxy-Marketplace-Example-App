import { Flagsmith } from "flagsmith-nodejs";

export let flagsmithClient: Flagsmith;

const getServerClient = (environmentKey: string) => {
  if (!flagsmithClient) {
    flagsmithClient = new Flagsmith({ environmentKey });
  }
  return flagsmithClient;
};

export default getServerClient;
