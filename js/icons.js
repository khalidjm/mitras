// Small silhouette icons (24×24, current text colour) for units, skills, wall weapons and a few rows.
const ICON_SVG = {
  // units
  guard: '<path d="M12 1.5 3.5 4.5v6.5c0 5.5 3.6 9.5 8.5 11.5 4.9-2 8.5-6 8.5-11.5V4.5z"/><path d="M12 5.5 6.5 7.5V11c0 3.6 2.2 6.4 5.5 8z" fill="#fff" opacity=".4"/>',
  gunner: '<rect x="2" y="9" width="12" height="4.5" rx="1"/><rect x="14" y="10.2" width="8" height="2"/><rect x="20" y="9" width="1.5" height="4.5"/><path d="M5 13.5h2.2l-2 6H3zM10 13.5h2l1.5 6h-2z"/><circle cx="4" cy="7" r="1.1"/><circle cx="6.6" cy="7" r="1.1"/><circle cx="9.2" cy="7" r="1.1"/>',
  marks: '<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="2"/><path d="M11 1h2v6.5h-2zM11 16.5h2V23h-2zM1 11h6.5v2H1zM16.5 11H23v2h-6.5z"/>',
  bomber: '<circle cx="10.5" cy="14" r="7.5"/><rect x="13.5" y="4.5" width="4" height="4" rx="1" transform="rotate(45 15.5 6.5)"/><path d="M17 4c1-2.5 3.5-2.5 4.5-1" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="21.5" cy="2.8" r="1.3"/><circle cx="7.5" cy="11.5" r="1.6" fill="#fff" opacity=".45"/>',
  torch: '<path d="M12 1c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-4.5 3-6 0 2 1 3 2 3-1-3 0-6 1-9z"/><path d="M12 12c2 2 3 3 3 5a3 3 0 0 1-6 0c0-1.5 1.5-3 3-5z" fill="#fff" opacity=".45"/>',
  grenadier: '<rect x="6" y="8" width="11" height="14" rx="5"/><rect x="8" y="4.5" width="7" height="4" rx="1"/><path d="M15 5h3.5c1.5 0 2.5 1.5 1.5 3l-2.5 5h-1.5l2-5h-3z"/><circle cx="7" cy="4" r="2.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6 13h11M6 17h11M11.5 8v14" stroke="#fff" stroke-opacity=".4" stroke-width="1.2"/>',
  rocket: '<path d="M21 3c-5 0-9 2.5-12 7.5l4.5 4.5C18.5 12 21 8 21 3z"/><circle cx="15.5" cy="8.5" r="1.8" fill="#fff" opacity=".5"/><path d="M9 10.5 4.5 10l-2 2.5 4.5 1zM13.5 15l.5 4.5-2.5 2-1-4.5z"/><path d="M7.5 15.5c-2 .5-3.5 2-4 5.5 3.5-.5 5-2 5.5-4z" opacity=".6"/>',
  shotgun: '<rect x="3.5" y="5" width="7" height="13" rx="1.5"/><rect x="3.5" y="16" width="7" height="4.5" rx=".8" opacity=".6"/><rect x="13.5" y="5" width="7" height="13" rx="1.5"/><rect x="13.5" y="16" width="7" height="4.5" rx=".8" opacity=".6"/><path d="M5 9h4M15 9h4" stroke="#fff" stroke-opacity=".4" stroke-width="1.2"/>',
  // skills
  oil: '<path d="M3 6h14v3a7 7 0 0 1-14 0z"/><path d="M17 6.5c3 0 4 2 4 4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 16.5c0 1.5-1.5 2.5-1.5 4a1.5 1.5 0 0 0 3 0c0-1.5-1.5-2.5-1.5-4zM13 17c0 1.2-1.2 2-1.2 3.2a1.2 1.2 0 0 0 2.4 0c0-1.2-1.2-2-1.2-3.2z"/><rect x="2" y="4" width="16" height="2.2" rx="1"/>',
  air: '<path d="M2 13.5 11 12l3-8h2.5l-1.5 8 6-.5c1.5 0 1.5 2.5 0 2.5l-6-.5 1.5 8H14l-3-8-9-1.5z"/><path d="M3 10.5 5 12l-2 1.5z"/>',
  sand: '<path d="M2 7h13a3 3 0 1 0-3-3M2 12h18a3 3 0 1 1-3 3M2 17h9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="19" cy="20" r="1.2"/><circle cx="15" cy="21" r="1"/>',
  rage: '<path d="M12 2 4 10h5v4h6v-4h5z"/><path d="M12 11 4 19h5v3h6v-3h5z" opacity=".6"/>',
  bolt: '<path d="M14 1 4 13.5h6.5L8 23l11-13h-6.5z"/>',
  mines: '<path d="M4 17a8 7 0 0 1 16 0z"/><rect x="2" y="17" width="20" height="3" rx="1"/><path d="M11 5h2v4h-2zM4.5 9 6 7.5l3 3-1.5 1.5zM19.5 9 18 7.5l-3 3 1.5 1.5z"/><circle cx="12" cy="4.5" r="1.6"/>',
  arty: '<rect x="4" y="8" width="17" height="5" rx="2.5" transform="rotate(-25 12 10.5)"/><circle cx="8" cy="17" r="4.5"/><circle cx="8" cy="17" r="1.5" fill="#fff" opacity=".45"/><path d="M2 21.5h20" stroke="currentColor" stroke-width="2"/>',
  fire: '<path d="M5 22c-3 0-4-3-3-6 1 1 2 1 2 0 0-2 1-4 3-5-.5 2 .5 3 1.5 3.5C9 17 9 22 5 22zM12 22c-4 0-5.5-4-4-8 1 1.5 2.5 1 2.5-.5 0-3 1-5 3.5-7-1 3 1 4 2 5 2 2 3 4 2 6.5-.5 2.5-3 4-6 4zM19.5 22c-3 0-3.5-3-2.5-5.5.5 1 1.5 1 1.5 0 0-1.5.5-3 2-4-.5 2 1.5 3 1.5 5.5S21 22 19.5 22z"/>',
  drone: '<rect x="9" y="9.5" width="6" height="5" rx="1.5"/><path d="M5 6l14 12M19 6 5 18" stroke="currentColor" stroke-width="2"/><ellipse cx="5" cy="6" rx="3.5" ry="1.2"/><ellipse cx="19" cy="6" rx="3.5" ry="1.2"/><ellipse cx="5" cy="18" rx="3.5" ry="1.2"/><ellipse cx="19" cy="18" rx="3.5" ry="1.2"/>',
  mend: '<rect x="3" y="3" width="11" height="6" rx="1.5" transform="rotate(-40 8.5 6)"/><rect x="9.5" y="8" width="3" height="15" rx="1.2" transform="rotate(-40 11 15.5)"/><path d="M15 15h3v-3h2v3h3v2h-3v3h-2v-3h-3z"/>',
  // wall weapons
  stakes: '<path d="M2 22 5 5l3 17zM9 22l3-19 3 19zM16 22l3-17 3 17z"/><rect x="1" y="16" width="22" height="2" opacity=".55"/>',
  tar: '<path d="M12 2c3 5 7 9 7 13a7 7 0 0 1-14 0c0-4 4-8 7-13z" fill="#e8d8c0"/><path d="M9 14a3 3 0 0 0 3 4" fill="none" stroke="#3a3028" stroke-width="1.6"/>',
  catapult: '<path d="M3 19h18v2.5H3z"/><circle cx="6" cy="21" r="2"/><circle cx="18" cy="21" r="2"/><path d="M8 19 14 9l2 1.2-6 9.8z"/><rect x="13" y="7" width="4" height="12" rx="1" opacity=".55"/><path d="M14.5 9 19 3" stroke="currentColor" stroke-width="2"/><circle cx="20" cy="3" r="2.3"/>',
  bell: '<path d="M12 2a1.5 1.5 0 0 1 1.5 1.5v.6A6.5 6.5 0 0 1 18.5 10.5v4.5l2.5 3H3l2.5-3v-4.5a6.5 6.5 0 0 1 5-6.4v-.6A1.5 1.5 0 0 1 12 2z"/><circle cx="12" cy="20.5" r="2.2"/>',
  // rows
  cmd: '<path d="M12 2l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 15.3 6.8 18.1l1-5.8L3.5 8.2l5.9-.8z"/><path d="M5 20h14v2.5H5z"/>',
  wall: '<path d="M2 4h9v4H2zM13 4h9v4h-9zM2 10h4v4H2zM8 10h8v4H8zM18 10h4v4h-4zM2 16h9v4H2zM13 16h9v4h-9z"/>',
  chest: '<path d="M3 10a9 5 0 0 1 18 0v2H3z" opacity=".7"/><rect x="3" y="12" width="18" height="9" rx="1.5"/><rect x="10" y="10" width="4" height="5" rx="1" fill="#fff" opacity=".5"/>',
};
const icon = (id, fallback) => ICON_SVG[id] ? `<svg viewBox="0 0 24 24" fill="currentColor">${ICON_SVG[id]}</svg>` : fallback;
