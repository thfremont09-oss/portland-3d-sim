// Entry point. main.js draws the city; the others add to it through `hooks`.
import { S, hooks, sec, $, cam, scene, uni, drafting, begin } from './main.js';
import * as parking from './parking.js';
import * as planning from './planning.js';
import * as games from './games.js';
import * as lots from './lots.js';
import * as live from './live.js';
import * as build from './build.js';
import * as foot from './foot.js';
import * as stories from './stories.js';
import * as sound from './sound.js';
import * as sports from './sports.js';
import * as views from './views.js';
import * as menu from './menu.js';
import * as history from './history.js';
import { Gulls } from './gulls.js';

const gulls = new Gulls(scene);

hooks.card = sel => {
  if (sel?.kind === 'lot' && sel.p >= 0) { planning.rulesCard(sel); planning.issueCard(sel); $('#info dl')?.insertAdjacentHTML('beforeend', lots.lotParking(sel.p)); build.card(sel); }
  if (sel?.kind === 'street') $('#info section:last-child').insertAdjacentHTML('beforebegin', `<section>${sec('Street parking', 'Signs from the city, the rest estimated')}<dl id="parkhere">${parking.streetParking(sel.e)}</dl></section>`);
  if (sel?.kind === 'street') live.card(sel);
  if (sel?.kind === 'street' || sel?.kind === 'lot' && sel.p >= 0) foot.card(sel);
  if (planning.boxOn) planning.ghosts();
};
hooks.legend = mode => mode === 'heights' ? planning.heightLegend() : parking.parkingLegend();
hooks.changed = () => { parking.settle(); parking.afterParking(); };
hooks.frame = (dt, dist) => { games.gameFrame(); parking.parkingFrame(dt, dist); planning.pinFrame(); build.gripFrame(); lots.lotsFrame(dist, cam.position); sports.sportsFrame(dt, dist); sound.tick(dt, dist); gulls.update(uni.time.value, cam.position, S.mode === 'model' && !drafting() && uni.night.value < .5); };
hooks.ghosts = () => lots.fillLots();
$('#info').addEventListener('change', e => { if (e.target.id === 'whole') $('#parkhere').innerHTML = parking.streetParking(S.sel.e); });

hooks.watch = sports.watch;
hooks.walkers = () => window.twin.walkers;
views.start(); parking.settle(); planning.merge(); games.panel(); build.open(); foot.open(); stories.open(); history.open(); menu.open(); begin();
Object.assign(window.twin, { menu, views, history, build, foot, stories, sound, sports, lots, parking, planning, games: games.peek });
