// What the game's page loads. It has no look of its own: the page draws, this knows.
import './crypto.mjs';
import { SuiGrpcClient } from '@mysten/sui/grpc';
import { Player } from '../client/player.mjs';
import { Agents, seedOf, today } from '../client/agents.mjs';
import { Files, FileGone } from '../client/files.mjs';
import { Login, LoginError, FIRST_SIGNATURE, configProblem } from '../client/login.mjs';
import * as kit from '../kit/play.mjs';
/** server: the address of the agents' server. wallet: { address, sign, signBytes }, or null to only watch. */
export async function open({ server, sui, wallet = null, keep }) {
  const net = await (await fetch(server + '/network')).json();
  return new Player({ client: new SuiGrpcClient({ network: 'mainnet', baseUrl: sui }), net, server, wallet, keep });
}
export { Login, LoginError, FIRST_SIGNATURE, configProblem, Player, Agents, Files, FileGone, kit, seedOf, today };
