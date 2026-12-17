// Entry point. main.js draws the city; the other three add to it through `hooks`.
import { S, hooks, sec, $ } from './main.js';
import * as parking from './parking.js';
import * as planning from './planning.js';
import * as games from './games.js';
import * as live from './live.js';

hooks.card = sel => {
  if (sel?.kind === 'lot' && sel.p >= 0) { planning.rulesCard(sel); planning.issueCard(sel); }
  if (sel?.kind === 'street') $('#info section:last-child').insertAdjacentHTML('beforebegin', `<section>${sec('Street parking', 'Signs from the city, the rest estimated')}<dl id="parkhere">${parking.streetParking(sel.e)}</dl></section>`);
  if (sel?.kind === 'street') live.card(sel);
  if (planning.boxOn) planning.ghosts();
};
hooks.legend = mode => mode === 'heights' ? planning.heightLegend() : parking.parkingLegend();
hooks.changed = () => { parking.settle(); parking.afterParking(); };
hooks.frame = (dt, dist) => { games.gameFrame(); parking.parkingFrame(dt, dist); planning.pinFrame(); };
$('#info').addEventListener('change', e => { if (e.target.id === 'whole') $('#parkhere').innerHTML = parking.streetParking(S.sel.e); });

parking.settle(); planning.merge(); games.panel();
Object.assign(window.twin, { parking, planning, games: games.peek });
