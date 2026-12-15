// Scene catalogue: names, difficulty, time budget and every difference's
// position (panel coordinates, 580x435) with the words shown when it is found.
export const PANEL_W = 580;
export const PANEL_H = 435;

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Dawn', icon: '⚓', seconds: 180, tutorial: 3,
    blurb: 'Fishing boats, a lighthouse and one very smug seagull.',
    diffs: [
      { x: 472, y: 78, r: 42, label: 'the sun shrank and turned orange' },
      { x: 96, y: 196, r: 34, label: 'a red stripe vanished from the lighthouse' },
      { x: 292, y: 286, r: 40, label: 'the big sail changed colour' },
      { x: 448, y: 252, r: 30, label: 'the little boat lost its flag' },
      { x: 206, y: 66, r: 30, label: 'one gull flew away' },
      { x: 152, y: 368, r: 30, label: 'the buoy turned green' },
      { x: 514, y: 222, r: 30, label: 'a cottage window went dark' },
      { x: 378, y: 398, r: 32, label: 'an extra barrel appeared on the dock' },
    ],
  },
  {
    id: 'market', name: 'Night Market', icon: '🏮', seconds: 200, tutorial: 0,
    blurb: 'Lanterns, dumplings and a cat that owns the whole street.',
    diffs: [
      { x: 84, y: 92, r: 32, label: 'a lantern changed from red to teal' },
      { x: 500, y: 58, r: 34, label: 'the moon lost a bite' },
      { x: 168, y: 210, r: 38, label: 'the awning turned teal' },
      { x: 330, y: 128, r: 30, label: 'one string bulb went out' },
      { x: 452, y: 238, r: 36, label: 'the umbrella turned purple' },
      { x: 250, y: 322, r: 34, label: 'an orange rolled off the pile' },
      { x: 96, y: 382, r: 32, label: 'the market cat wandered off' },
      { x: 398, y: 228, r: 36, label: 'the steam swirl disappeared' },
      { x: 528, y: 150, r: 30, label: 'the sign lost its star' },
    ],
  },
  {
    id: 'alpine', name: 'Alpine Cabin', icon: '🏔', seconds: 200, tutorial: 0,
    blurb: 'Snow, pine trees and a snowman with strong opinions.',
    diffs: [
      { x: 486, y: 66, r: 32, label: 'the moon turned into a crescent' },
      { x: 318, y: 118, r: 34, label: 'the chimney smoke curls the other way' },
      { x: 262, y: 262, r: 32, label: 'a cabin window went dark' },
      { x: 356, y: 286, r: 30, label: 'the wreath lost its bow' },
      { x: 120, y: 150, r: 32, label: 'the pine-top star vanished' },
      { x: 452, y: 330, r: 36, label: "the snowman's scarf changed colour" },
      { x: 176, y: 378, r: 36, label: 'the sled turned from red to blue' },
      { x: 64, y: 330, r: 30, label: 'the rabbit hopped away' },
      { x: 528, y: 262, r: 30, label: 'an icicle melted off the eave' },
    ],
  },
  {
    id: 'reef', name: 'Coral Reef', icon: '🐠', seconds: 220, tutorial: 0,
    blurb: 'Ten differences hiding among the coral. Good luck, diver.',
    diffs: [
      { x: 120, y: 110, r: 34, label: 'the striped fish changed colour' },
      { x: 430, y: 96, r: 36, label: 'the jellyfish lost a tentacle' },
      { x: 286, y: 168, r: 36, label: 'a spot vanished from the turtle shell' },
      { x: 512, y: 220, r: 30, label: 'two bubbles popped' },
      { x: 82, y: 300, r: 36, label: 'a coral branch grew taller' },
      { x: 470, y: 356, r: 38, label: 'the treasure chest slammed shut' },
      { x: 206, y: 392, r: 30, label: 'the starfish turned purple' },
      { x: 352, y: 300, r: 30, label: 'the seahorse swam off' },
      { x: 150, y: 212, r: 30, label: 'the clam lost its pearl' },
      { x: 540, y: 326, r: 34, label: 'the anchor chain lost a link' },
    ],
  },
];
