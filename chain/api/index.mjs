// Vercel's door for the page: every address of the server comes in here. See server/hosted.mjs and LAUNCH.md.
import { hosted } from '../server/hosted.mjs';
const server = hosted();
export default { fetch: q => server.fetch(q) };
