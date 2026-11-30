// Every page: the day/night switch, copy.md and the raw view, the film grain.
import { initTheme } from './theme.js';
import { initCopy } from './copy.js';
import { startGrain } from './grain.js';

initTheme();
initCopy();
// ?nograin (the head script marks <html>): no tile, no timer, for performance tests
if (!document.documentElement.classList.contains('nograin')) startGrain(document.getElementById('grain'));
