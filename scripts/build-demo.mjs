// Demo build: the whole game in the browser, no server (no Supabase).
// Used while the Supabase project is unavailable, so a visitor from a shared link can play right away:
// the player only types a name (kept in this browser), trial answers are checked in the browser (keys stay in the
// bundle: TJ_KEEP_KEYS=1, a showcase only, not for graded lessons), and every epoch is open (TJ_QA_UNLOCK=1).
// Class sessions, team play over the network, cloud saves and the teacher panel need the server and stay off.
// Usage: npm run build:demo   (a normal `npm run build` with the VITE_SUPABASE_* values gives the full version back)
import {spawnSync} from 'node:child_process';

const env = {...process.env, VITE_SUPABASE_URL: '', VITE_SUPABASE_PUBLISHABLE_KEY: '', TJ_KEEP_KEYS: '1', TJ_QA_UNLOCK: '1'};
const r = spawnSync('npm', ['run', 'build'], {stdio: 'inherit', env, shell: process.platform === 'win32'});
process.exit(r.status ?? 1);
