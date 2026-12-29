// Vercel's schedule wakes this twice an hour. It has no public address: only the schedule can call it.
import { hosted } from '../server/hosted.mjs';
const server = hosted();
export default {
  async fetch() {
    const out = await server.tick();
    console.log(JSON.stringify(out));
    return Response.json(out);
  },
};
