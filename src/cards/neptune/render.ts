import { html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { t } from '../../i18n';
import { ARB, ECODER, NEPTUNE, SILHOUETTE, engraved } from './art';
import { LCD } from './lcd';
import { REGISTERS, type Register } from './model';

/**
 * Neptune E-Coder solid-state register on a T-10 water meter, seen straight on. Traced from a studio photo of
 * one with its lid off (1000 × 1000 px); the display and solar panel are drawn awake, as in daylight.
 */
export interface MeterView {
  register: Register;
  /** Seeds the pattern of the little matrix code. */
  serial: string;
  dark: boolean;
  /** Render in the reference photo's space, for alignment checks. */
  trace?: boolean;
}

export const NEPTUNE_REF = { w: 1000, h: 1000 };
export const VB: [number, number] = [460, 300];
const S = 0.34;
const TX = 9 - 77 * S;
const TY = 11 - 91 * S;
/** The photo's space on the stage. */
export const STAGE = `translate(${TX.toFixed(2)} ${TY.toFixed(2)}) scale(${S})`;

/** The lens and everything round it share a centre: the face's edge, the glass's bevel, and the housing's opening. */
const C = { x: 531.2, y: 523.6 };
const FACE_R = 309;
/** The bevel sits a little right of the rest: the photo was taken from a touch to the left. */
const BEVEL = { x: C.x + 2, r: 314.6, w: 12.4 };
const OPENING = { x: C.x + 1.4, r: 329.6 };

const polar = (r: number, deg: number, x = C.x): string => {
  const a = (deg * Math.PI) / 180;
  return `${(x + r * Math.cos(a)).toFixed(1)} ${(C.y + r * Math.sin(a)).toFixed(1)}`;
};
/** An arc round the lens, clockwise from one angle to another (0° to the right, 90° down). */
const arc = (r: number, from: number, to: number, x = C.x): string => `M${polar(r, from, x)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${polar(r, to, x)}`;

/** The glass's bevel every 10° round from the right, as photographed (behind the antenna housing it's filled in between). */
const BEVEL_COLORS = (
  'bdbfc5 b2b5bb adafb6 b7bbc1 b5bac3 a9adb7 848790 888e98 737680 61636b 58595f 47484d 5a5b61 a4a8af 9ea4ad aaafb6 a3a5ac 958181 ' +
  '887979 736d72 67666c 74747b 66656a 5c5b60 535257 4b4a4f 454449 434247 4d4c51 5c5b60 6b6a6f 7f7e83 95959b b4b6bd c5c8ce d1d3d9'
).split(' ');

function bevel(): SVGTemplateResult[] {
  const rgb = BEVEL_COLORS.map((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)));
  return Array.from({ length: 120 }, (_, i) => {
    const at = (i * 3) / 10;
    const a = rgb[Math.floor(at) % 36];
    const b = rgb[(Math.floor(at) + 1) % 36];
    const f = at - Math.floor(at);
    const c = a.map((v, k) => Math.round(v + (b[k] - v) * f));
    return svg`<path d=${arc(BEVEL.r, i * 3 - 1.8, i * 3 + 1.8, BEVEL.x)} stroke=${`rgb(${c.join(',')})`} />`;
  });
}

/** The raised top of the housing: the ridge that runs round inside the outline (the lower half follows the outline). */
const TOP =
  'M114.4 432C111.9 444.7 108.6 457.2 107 470C105.2 483.9 104.8 498 104.7 512C104.6 528 105.8 544 107 560C108.2 575.2 110.1 590.3 111.7 605.5L144 ' +
  '605.5L152 609C153.7 612.2 155.5 615.4 157 618.7C160.8 627.1 162.3 636.3 165.4 645C169 655.2 173.2 665.1 177.6 675C181.1 682.8 184.7 690.4 188.6 ' +
  '698C192.1 704.8 195.7 711.4 199.5 718C203.7 725.1 208.1 732.2 212.7 739C216.8 745.1 221.2 751.1 225.7 757C231.2 764.2 236.8 771.2 242.7 778C248.3 784.5 ' +
  '254 790.8 260 796.9C265.5 802.5 271.1 807.9 277 813.1C287.1 821.9 298 829.7 309 837.3C318.8 844.1 328.7 850.7 339 856.6C348.4 862 358.1 867.1 368 ' +
  '871.6C378.4 876.4 389.2 880.6 400 884.4C410.8 888.2 421.9 891.4 433 894.3C443.6 897 454.3 899.4 465 901.4C476.3 903.5 487.6 905.3 499 906.4C511.3 907.6 ' +
  '523.7 908.1 536 907.8C546.4 907.5 556.7 906.6 567 905.4C582.1 903.6 597.1 900.8 612 897.4C626.8 894 641.6 890.1 656 885.3C667.8 881.4 679.6 877.2 691 ' +
  '872.2C701.9 867.4 712.6 862.2 723 856.3C732.3 851.1 741.2 845.3 750 839.3C760.4 832.2 770.3 824.4 780 816.5C793.2 805.7 806 794.5 818 782.4C823.6 776.7 ' +
  '829.2 771.1 834.4 765C841.3 756.8 847.5 747.9 853.4 739C860.2 728.7 866.5 717.9 872.3 707C878.2 695.9 883.7 684.6 888.6 673C893 662.5 897 651.8 900.6 ' +
  '641C904.8 628.2 908.5 615.2 911.3 602C914.4 587.2 916.6 572.1 917.6 557C918.4 544.7 918.5 532.3 918 520C917.5 505.9 915.8 491.9 914 478C912.4 465.3 ' +
  '910.4 452.6 908 440C905.7 428.3 903.6 416.4 900 405C896.4 393.3 890.9 382.3 886.4 371L886 330C884.8 326.7 883.9 323.2 882.5 320C879.4 312.8 874.7 306.3 ' +
  '870 300C861.6 288.7 850 280 840 270C828.3 258.3 817 246.3 805 235C792.1 222.9 779 210.8 765 200C752.2 190.1 738.9 180.8 725 172.5C709 163 692.2 154.7 ' +
  '675 147.5C660.3 141.3 645.5 135 630 131.5C616.3 128.4 602.1 127.4 588 126.6C580.7 126.2 573.3 125.4 566 126C560.6 126.4 555.3 127.7 550 128.5L532.5 ' +
  '137.5C526.7 140.5 521.2 144.2 515 146.5C504 150.5 491.6 149.1 480 151C467.6 153 455.2 155.5 443 158.5C432.6 161.1 422.2 164 412 167.5C404.7 170 397.6 ' +
  '172.9 390.5 175.8C382.4 179.1 374.5 182.7 366.6 186.5C358.6 190.3 350.7 194.2 343 198.5C335.4 202.7 327.9 207.1 320.7 211.9C313.4 216.7 306.4 222 299.4 ' +
  '227.3C292.4 232.6 285.5 238 278.9 243.8C272.3 249.6 266.2 255.8 260 262.1C253.8 268.4 247.8 274.7 242 281.3C236.2 287.9 230.6 294.7 225.4 301.8C220.2 ' +
  '308.9 215.3 316.2 210.6 323.7C205.9 331.1 201.6 338.8 197.4 346.5C193.2 354.3 189.1 362.1 185.4 370.1C181.8 378.1 178.6 386.3 175.5 394.5C172.4 402.8 ' +
  '170.4 411.4 166.9 419.5C165.7 422.4 164.3 425.2 163 428L156 432L114.4 432Z';
/** The side wall that shows at the upper right, from the notch round to the hinge's clasp. */
const WALL = 'M637 109L643 114.100 650 117.100 659.600 117 669 109.700 674 110.500 727 129.600 748 138.600 761 145.400 786 162.700 795.600 171 803 179.800 807 181.800 856.600 233 883.300 264 890 281V366L886.400 330 882.500 320 870 300 840 270 805 235 765 200 725 172.500 675 147.500 630 131.500Z';
/** The part of that ridge that catches the light. */
const RIDGE =
  'M114.6 520Q110 470 116 433L156 432.6Q165 431 167.4 419.5L175.9 394.5 185.8 370.1 197.8 346.5 211 323.7 225.8 301.8 242.4 281.3 260.4 262.1 279.3 243.8 299.8 227.3 321.1 211.9 343.4 198.5 367 186.5 ' +
  '390.9 175.8 412.4 167.5 443.4 158.5 480 151 515 146.5 532.5 137.5 550 128.8Q566 124 588 126.6L630 131.5';

/** The antenna housing across the top of the face: all of it, its lit front panel, and that panel's upper edge. */
const HOUSING =
  'M297 266Q293 258 299 251L350 222.5 400 200 460 180 505 172.5Q526 170 536 163L551 152Q560 146 572 146.4L600 149 650 162.5 700 185 750 217.5 797 249Q806 256 799 264L752.5 310 682 381Q666 399 645 400H433Q419 398 407 386L330 299Z';
const PANEL =
  'M338 295Q356 281 375 272.5L425 247.5Q450 237 475 231 507 224.500 540 225T600 232.5 650 250 700 277.500 746 307.500L681 375Q668 391 648 391.500H434Q421 390 411 379L342 305Q335 298 338 295Z';
const PANEL_EDGE = 'M338 295Q356 281 375 272.5L425 247.5Q450 237 475 231 507 224.500 540 225T600 232.5 650 250';

/** The recessed windows of the face: the solar panel's with its clip notches, and the display's. */
const SOLAR = 'M335 398H737.5V421H770Q779 421 779 425.500T770 430H737.5V481H770Q779 481 779 485.500T770 490H737.5V508H661V514H612V508H426V512.500H376V507H335V477H330V429H335Z';
const DISPLAY = 'M362.7 597H401V584H442V597H629V586H668V597H707V705.4H362.7Z';

/** A 24-module matrix code: solid along the left and bottom, alternating along the top and right, scattered inside. */
function matrix(x: number, y: number, size: number, serial: string): SVGTemplateResult {
  const n = 24;
  const m = size / n;
  let seed = 2166136261;
  for (const c of serial) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619) >>> 0;
  let d = '';
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const on = c === 0 || r === n - 1 || (r === 0 ? c % 2 === 0 : c === n - 1 ? r % 2 === 1 : (seed >>> 16) % 100 < 46);
      if (on) d += `M${(x + c * m).toFixed(1)} ${(y + r * m).toFixed(1)}h${(m + 0.1).toFixed(2)}v${(m + 0.1).toFixed(2)}h-${(m + 0.1).toFixed(2)}z`;
    }
  return svg`<path d=${d} fill="#3c3a3e" />`;
}

export function renderMeter(v: MeterView, uid: string): TemplateResult {
  const id = (n: string) => `${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const reg = REGISTERS[v.register];
  const sans = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  const ink = '#3a383c';
  // The reading's name keeps clear of the rate's: longer ones are set closer.
  const pitch = Math.min(23.3, 236 / reg.label.length);

  const meter = svg`
    <!-- the housing: its sides, then its raised top -->
    <g clip-path=${url('body')}>
    <path d=${SILHOUETTE} fill=${url('side')} />
    <path d=${WALL} fill=${url('shine')} />
    <path d=${WALL} fill="#000" filter=${url('spark')} />
    <path d="M801 177L856.6 231 884 264" fill="none" stroke="#17151a" stroke-opacity="0.85" stroke-width="5" filter=${url('soft')} />
    <path d="M887.4 366.500L890.4 364.500 898.500 381 904.200 399 912.300 432 916.500 458 920.200 488 918 520 912.500 480 906 442 898 406Z" fill=${url('shine2')} />
    <path d=${TOP} fill=${url('top')} />
    <path d=${TOP} fill="#000" filter=${url('grain')} />
    <path d=${RIDGE} transform="translate(4 9)" fill="none" stroke=${url('ridge')} stroke-opacity="0.46" stroke-width="11" stroke-linejoin="round" filter=${url('blur')} />
    <path d=${RIDGE} fill="none" stroke=${url('ridge')} stroke-width="2" stroke-linejoin="round" filter=${url('soft')} />
    <path d="M640 146L675 158 725 183 765 211 800 241" fill="none" stroke="#777a86" stroke-opacity="0.27" stroke-width="12" filter=${url('blur')} />
    <path d="M622 129L675 146.500 725 171.500 765 199 805 234 840 269 870 299 883.500 320 887 334V368" fill="none" stroke="#050506" stroke-opacity="0.9" stroke-width="7" filter=${url('blur')} />
    </g>
    <!-- a vent slot at the lower left, a sink mark at the right -->
    <g transform="rotate(25 396 836)">
      <rect x="353" y="828" width="86" height="15" rx="7.500" fill="#050506" />
      <path d="M376 831.500Q392 838 422 837.500 424 841 418 842 388 842 376 831.500Z" fill=${url('slot')} filter=${url('soft')} />
    </g>
    <circle cx="871.7" cy="413" r="10.500" fill="#141317" /><path d="M862 408A10.500 10.500 0 0 1 880 406" fill="none" stroke="#000" stroke-width="2" />
    <circle cx="872.500" cy="413" r="4.600" fill="none" stroke="#45434a" stroke-width="1.300" />

    <!-- the lens: the housing's opening, the gasket's brass edge catching light, the glass's bevel -->
    <circle cx=${OPENING.x} cy=${C.y} r=${OPENING.r} fill="#0b090a" />
    <path d=${arc(OPENING.r, 116, 262, OPENING.x)} fill="none" stroke="#3d3c42" stroke-width="2" />
    <path d=${arc(OPENING.r - 0.6, -36, 14, OPENING.x)} fill="none" stroke="#6f543b" stroke-width="1.800" />
    <path d=${arc(OPENING.r - 0.4, 12, 66, OPENING.x)} fill="none" stroke=${url('brass')} stroke-width="2.200" />
    <g fill="none" stroke-width=${BEVEL.w} filter=${url('soft')}>${bevel()}</g>
    <!-- the face -->
    <g clip-path=${url('face')}>
      <rect x="220" y="215" width="625" height="620" fill="#e8eaee" />
      <rect x="220" y="751.500" width="625" height="90" fill="#181517" />
      <!-- marked ribs -->
      <g fill="#1d1d22">
        <rect x="780" y="423.700" width="60" height="7" /><rect x="225" y="706" width="127" height="7.600" /><rect x="712" y="703.500" width="125" height="8" />
      </g>
      <!-- date and lot, moulding slots, the round light well -->
      <g stroke=${ink}>
        ${engraved('3026', 305, 348.500, 13, 14.500, 19.400)}
        ${engraved('0314', 307, 371, 13, 14.500, 19.500)}
        ${engraved('5/8', 739, 564.500, 14, 17.500, 18)}
        ${engraved('"', 790.500, 565.500, 12, 19, 18, 1.900)}
        ${engraved('T-10', 739, 597, 14, 17.500, 17.800)}
        ${engraved('RS', 304.500, 610, 12.500, 16, 14.800)}
        ${engraved(reg.label, 362, 721, Math.min(15, pitch * 0.66), 17, pitch)}
        ${engraved(reg.rate, 607, 721, 15, 17, 22.700)}
      </g>
      <rect x="288.700" y="495" width="21.800" height="42.500" rx="1.500" fill="#fff" /><rect x="289.500" y="495.500" width="20" height="40.500" rx="1" fill=${url('well')} />
      <rect x="760" y="508" width="22.400" height="34" rx="1.500" fill="#fff" /><rect x="760.500" y="508.500" width="21" height="31.500" rx="1" fill=${url('well')} />
      <circle cx="686.700" cy="534.800" r="12.400" fill="#fff" opacity="0.8" /><circle cx="686.700" cy="534.500" r="11.500" fill=${url('light')} />
      <path d="M680 541Q687 546 694.500 540" fill="none" stroke="#3b3b39" stroke-width="2" stroke-opacity="0.7" /><circle cx="688" cy="529.500" r="2.300" fill="#e9ebeb" opacity="0.85" />

      <!-- ARB utility management systems -->
      <path d=${ARB} fill="#ee7738" stroke="#e8eaee" stroke-width="0.600" fill-rule="evenodd" />
      <path d="M240.700 480.200H302.800" stroke="#dc5b30" stroke-width="1.700" />
      <g fill="#29272b" font-family=${sans} font-size="11.600" font-weight="500">
        <text transform="translate(264.500 472.500) rotate(-90)" textLength="42.500" lengthAdjust="spacingAndGlyphs">UTILITY</text>
        <text transform="translate(276.700 472.500) rotate(-90)" textLength="84" lengthAdjust="spacingAndGlyphs">MANAGEMENT</text>
        <text transform="translate(289 472.500) rotate(-90)" textLength="56.500" lengthAdjust="spacingAndGlyphs">SYSTEMS</text>
        <text transform="translate(284.500 415.500) rotate(-90)" font-size="6.200" textLength="9" lengthAdjust="spacingAndGlyphs">TM</text>
        <text transform="translate(266.400 490) rotate(-90)" font-size="6.400" font-weight="700">R</text>
      </g>
      <circle cx="264.200" cy="487.300" r="4.300" fill="none" stroke="#29272b" stroke-width="1" />

      <path d=${NEPTUNE} fill="#ec763c" stroke="#e8eaee" stroke-width="0.800" fill-rule="evenodd" />
      ${matrix(332, 528, 46.200, v.serial)}

      <!-- the lead's loop -->
      <path d="M295.500 689.500L306.500 652.500C309 643.500 316.500 641 321.500 643 328 645.500 330 653 326.500 659.500 322.500 662.500 320.600 665.500 319.400 669.500L312 690" fill="none" stroke="#17171b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="298" cy="676.500" r="1.900" fill="none" stroke="#d8dade" stroke-width="1" />

      <!-- the solar panel in its recess -->
      <path d="M326 391L335 398V508L326 515Z" fill="#a9aab0" /><path d="M326 391H746L737.500 398H335Z" fill="#c9cad0" />
      <path d=${SOLAR} fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="2.400" transform="translate(0.500 1.200)" />
      <path d=${SOLAR} fill=${url('solar')} />
      <g stroke="#9a8a80" stroke-opacity="0.24" stroke-width="1.300">
        ${Array.from({ length: 6 }, (_, i) => svg`<path d=${`M${(394.500 + i * 57.300).toFixed(1)} 399V507`} />`)}
      </g>
      <path d="M335 398H737.500V432Q540 456 335 440Z" fill="#000" opacity="0.3" />
      <path d="M738 423.500H770V428H738ZM748 483.500H770V488H748Z" fill="#2f2f30" /><circle cx="745" cy="486.500" r="1.500" fill="#dcdcdc" />

      <!-- the display's window, the printed strip over it, and the empty glass (its segments are drawn on top) -->
      <path d="M352.500 587.200H388L401.500 575.400H588V591H352.500Z" fill="#17161a" />
      <g fill="#eceef1">${[519.2, 527.7, 536.6, 545.5, 554.6, 564.2, 573.4, 582.3].map((x) => svg`<rect x=${x - 2.5} y="578" width="5" height="10.800" rx="0.800" />`)}</g>
      <path d="M352.500 591H719L707 597V705.400L352.500 714Z" fill="#dcdee2" /><path d="M352.500 591L362.700 597V705.400L352.500 714Z" fill="#b1b2b8" />
      <path d=${DISPLAY} fill=${url('glass')} />
      <path d="M401 584H442V590H401ZM629 586H668V591.500H629Z" fill="#232520" />
      <path d="M362.700 596H707V601H362.700Z" fill="#1c2219" opacity="0.5" filter=${url('blur')} />
      <rect x=${LCD.x} y=${LCD.y} width="6" height=${LCD.h} fill="#1b1a16" opacity="0.8" filter=${url('soft')} />
      <path d=${`M${LCD.x} ${LCD.y + LCD.h}H707`} stroke="#fff" stroke-width="2" />

      <!-- the black band and its name -->
      <path d=${ECODER} fill="#e6eaf0" fill-rule="evenodd" />
      <path d="M618.800 753Q645.500 783 620 814.500 634.500 783 618.800 753Z" fill="#dfe5ee" />
      <circle cx="638.800" cy="761" r="4.600" fill="none" stroke="#9fa1a6" stroke-width="0.900" /><path d="M637.300 763.400V758.700H639.300Q640.800 758.700 640.800 760T639.300 761.200H637.300M639.300 761.200L641 763.400" fill="none" stroke="#9fa1a6" stroke-width="0.900" />

      <!-- the housing's shade on the face, and the dark edge the glass shows at the lower left -->
      <path d="M600 330V410H742L796 356 812 318 745 280Z" fill="#1c191d" opacity="0.62" filter=${url('shade')} />
      <path d=${HOUSING} transform="translate(4 7)" fill="#26232a" opacity="0.4" filter=${url('shade')} />
      <circle cx=${C.x + 27} cy=${C.y + 2} r="337" fill="none" stroke="#1b181c" stroke-opacity="0.8" stroke-width="44" filter=${url('vignette')} />
      <circle cx=${C.x} cy=${C.y} r="302.500" fill="none" stroke=${url('inner')} stroke-width="9" filter=${url('soft')} />
    </g>

    <!-- the antenna housing, with the hole for its screw -->
    <path d=${HOUSING} fill="#000" stroke="#020202" stroke-width="7" stroke-linejoin="round" opacity="0.85" filter=${url('soft')} />
    <path d=${HOUSING} fill=${url('slope')} />
    <path d=${HOUSING} fill="#000" filter=${url('grain')} mask=${url('right')} opacity="0.6" />
    <path d="M302 252L350 224.500 400 202 460 182 505 174.500Q526 172 536 165L552 154" fill="none" stroke="#6b5140" stroke-opacity="0.55" stroke-width="1.600" filter=${url('soft')} />
    <path d="M748 308.500L799.500 255Q803 258.500 799 264L752.500 310 747 313Z" fill=${url('lip')} filter=${url('soft')} />
    <path d=${PANEL} fill=${url('panel')} />
    <path d=${PANEL} fill="#000" filter=${url('grain')} />
    <path d=${PANEL_EDGE} fill="none" stroke=${url('edge')} stroke-width="3" stroke-linecap="round" filter=${url('soft')} />
    <path d="M330 299L407 386Q419 398 433 400H645Q666 399 682 381" fill="none" stroke="#050506" stroke-opacity="0.75" stroke-width="7" filter=${url('soft')} />
    <path d="M511 283Q509 292 514 299L527 317Q535 323.500 544 317 562 303 567.500 281Z" fill=${url('cone')} />
    <path d="M508.500 300L526 318" stroke="#9fb0ba" stroke-opacity="0.6" stroke-width="3" filter=${url('soft')} />
    <circle cx="543.100" cy="271.300" r="23.200" fill="#020203" />
    <path d="M543 294.600A23.200 23.200 0 0 0 564.500 279" fill="none" stroke="#8fa2ad" stroke-opacity="0.6" stroke-width="2" stroke-linecap="round" filter=${url('soft')} />
    <path d="M524 258.500A23.200 23.200 0 0 1 540 248.300M558.500 254A23.200 23.200 0 0 1 566 268" fill="none" stroke="#6d7480" stroke-opacity="0.7" stroke-width="1.500" />
    <circle cx="393.300" cy="327.500" r="8.600" fill="#030304" /><circle cx="687.500" cy="334.500" r="8.400" fill="#030304" />
    <path d="M684 342.500A8.400 8.400 0 0 0 695.500 337" fill="none" stroke="#8b8d94" stroke-opacity="0.6" stroke-width="1.300" />
  `;

  return html`<svg class="meter" viewBox=${v.trace ? `0 0 ${NEPTUNE_REF.w} ${NEPTUNE_REF.h}` : `0 0 ${VB[0]} ${VB[1]}`}
    preserveAspectRatio="xMidYMid meet" role="img" aria-label=${t('Neptune E-Coder water meter')}>
    <defs>
      <linearGradient id=${id('fade')} gradientUnits="userSpaceOnUse" x1="520" y1="0" x2="760" y2="0"><stop offset="0" stop-color="#222" /><stop offset="1" stop-color="#fff" /></linearGradient>
      <mask id=${id('right')} maskUnits="userSpaceOnUse" x="280" y="130" width="540" height="290"><rect x="280" y="130" width="540" height="290" fill=${url('fade')} /></mask>
      <clipPath id=${id('body')}><path d=${SILHOUETTE} /></clipPath>
      <clipPath id=${id('face')}><circle cx=${C.x} cy=${C.y} r=${FACE_R} /></clipPath>
      <!-- moulded plastic's sparkle: a few light specks, none between -->
      <filter id=${id('grain')} x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.57" numOctaves="2" seed="7" />
        <feColorMatrix values="0 0 0 0 0.66  0 0 0 0 0.66  0 0 0 0 0.74  0.8 0 0 0 -0.4" />
        <feComposite in2="SourceAlpha" operator="in" />
      </filter>
      <!-- the same on the lit side wall: light and dark specks -->
      <filter id=${id('spark')} x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.47" numOctaves="2" seed="3" />
        <feColorMatrix values="0 0 0 0 0.05  0 0 0 0 0.05  0 0 0 0 0.06  1.7 0 0 0 -0.74" />
        <feComposite in2="SourceAlpha" operator="in" />
      </filter>
      <filter id=${id('soft')} x="-0.1" y="-0.2" width="1.2" height="1.4"><feGaussianBlur stdDeviation="1.3" /></filter>
      <filter id=${id('blur')} x="-0.1" y="-0.2" width="1.2" height="1.4"><feGaussianBlur stdDeviation="2.6" /></filter>
      <filter id=${id('shade')} x="-0.2" y="-0.4" width="1.4" height="1.8"><feGaussianBlur stdDeviation="8" /></filter>
      <filter id=${id('vignette')} x="-0.1" y="-0.1" width="1.2" height="1.2"><feGaussianBlur stdDeviation="12" /></filter>
      <linearGradient id=${id('side')} gradientUnits="userSpaceOnUse" x1="80" y1="500" x2="800" y2="120">
        <stop offset="0" stop-color="#080607" /><stop offset="0.14" stop-color="#1c1010" /><stop offset="0.3" stop-color="#2a1a18" />
        <stop offset="0.52" stop-color="#241814" /><stop offset="0.72" stop-color="#1c1615" /><stop offset="0.85" stop-color="#141213" /><stop offset="1" stop-color="#2c2a2e" />
      </linearGradient>
      <linearGradient id=${id('shine')} gradientUnits="userSpaceOnUse" x1="680" y1="120" x2="893" y2="325">
        <stop offset="0" stop-color="#1b191c" /><stop offset="0.36" stop-color="#2c2a2f" /><stop offset="0.52" stop-color="#4c4a50" /><stop offset="0.7" stop-color="#a09ea6" />
        <stop offset="0.84" stop-color="#e2dee4" /><stop offset="1" stop-color="#fffaff" />
      </linearGradient>
      <linearGradient id=${id('shine2')} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#efeaee" /><stop offset="0.3" stop-color="#b9b4b9" /><stop offset="0.65" stop-color="#6d696e" /><stop offset="1" stop-color="#2a282c" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('ridge')} gradientUnits="userSpaceOnUse" x1="110" y1="500" x2="640" y2="130">
        <stop offset="0" stop-color="#4a4a52" stop-opacity="0.5" /><stop offset="0.25" stop-color="#6d6f78" stop-opacity="0.8" /><stop offset="0.5" stop-color="#a0a3ae" /><stop offset="0.85" stop-color="#8d909b" /><stop offset="1" stop-color="#62646d" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('inner')} gradientUnits="userSpaceOnUse" x1="300" y1="0" x2="430" y2="0"><stop offset="0" stop-color="#1b191c" stop-opacity="0.86" /><stop offset="1" stop-color="#1b191c" stop-opacity="0" /></linearGradient>
      <linearGradient id=${id('brass')} gradientUnits="userSpaceOnUse" x1="852" y1="590" x2="664" y2="826"><stop offset="0" stop-color="#6f543b" /><stop offset="0.35" stop-color="#e8cba2" /><stop offset="0.75" stop-color="#c9a57a" /><stop offset="1" stop-color="#6f543b" stop-opacity="0" /></linearGradient>
      <linearGradient id=${id('top')} gradientUnits="userSpaceOnUse" x1="200" y1="250" x2="760" y2="860">
        <stop offset="0" stop-color="#201f25" /><stop offset="0.3" stop-color="#1c1a1f" /><stop offset="0.7" stop-color="#17151a" /><stop offset="1" stop-color="#18161b" />
      </linearGradient>
      <linearGradient id=${id('slot')} x1="0" x2="1"><stop offset="0" stop-color="#c9ccd6" /><stop offset="0.35" stop-color="#6a6c78" /><stop offset="1" stop-color="#1d1c21" /></linearGradient>
      <linearGradient id=${id('slope')} gradientUnits="userSpaceOnUse" x1="330" y1="200" x2="790" y2="270">
        <stop offset="0" stop-color="#100e0f" /><stop offset="0.5" stop-color="#070606" /><stop offset="0.85" stop-color="#0f0e10" /><stop offset="1" stop-color="#1b191e" />
      </linearGradient>
      <linearGradient id=${id('panel')} gradientUnits="userSpaceOnUse" x1="400" y1="240" x2="650" y2="400">
        <stop offset="0" stop-color="#25232a" /><stop offset="0.5" stop-color="#201e24" /><stop offset="1" stop-color="#17151a" />
      </linearGradient>
      <linearGradient id=${id('edge')} gradientUnits="userSpaceOnUse" x1="338" y1="0" x2="650" y2="0">
        <stop offset="0" stop-color="#b9b9c0" /><stop offset="0.35" stop-color="#8d8e97" /><stop offset="0.75" stop-color="#55565e" /><stop offset="1" stop-color="#3a3940" stop-opacity="0" />
      </linearGradient>
      <linearGradient id=${id('lip')} gradientUnits="userSpaceOnUse" x1="800" y1="255" x2="750" y2="312">
        <stop offset="0" stop-color="#ffece8" /><stop offset="0.12" stop-color="#8e8a92" /><stop offset="0.3" stop-color="#514f57" /><stop offset="0.7" stop-color="#6b6a73" /><stop offset="1" stop-color="#9a9ba4" />
      </linearGradient>
      <linearGradient id=${id('cone')} x1="0" x2="1" y1="0" y2="0.4"><stop offset="0" stop-color="#262f36" /><stop offset="0.5" stop-color="#161b20" /><stop offset="1" stop-color="#08090b" /></linearGradient>
      <linearGradient id=${id('well')} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#151515" /><stop offset="0.65" stop-color="#252421" /><stop offset="1" stop-color="#5a5a5a" /></linearGradient>
      <radialGradient id=${id('light')} cx="0.5" cy="0.35" r="0.75"><stop offset="0" stop-color="#b9bab9" /><stop offset="0.5" stop-color="#858683" /><stop offset="1" stop-color="#55564f" /></radialGradient>
      <linearGradient id=${id('solar')} x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#0c0808" /><stop offset="0.6" stop-color="#160f0e" /><stop offset="1" stop-color="#241a17" /></linearGradient>
      <linearGradient id=${id('glass')} x1="0" x2="0.25" y1="0" y2="1"><stop offset="0" stop-color="#93a48f" /><stop offset="0.45" stop-color="#a0b19b" /><stop offset="1" stop-color="#98a993" /></linearGradient>
      <radialGradient id=${id('floor')}><stop offset="0.72" stop-color="#000" stop-opacity=${v.dark ? 0.42 : 0.2} /><stop offset="1" stop-color="#000" stop-opacity="0" /></radialGradient>
      <radialGradient id=${id('halo')}><stop offset="0.8" stop-color="#aeb8c8" stop-opacity="0.17" /><stop offset="1" stop-color="#aeb8c8" stop-opacity="0" /></radialGradient>
    </defs>
    ${v.trace
      ? meter
      : svg`<g transform=${STAGE}>
          <circle cx="545" cy="536" r="440" fill=${url('floor')} />
          ${v.dark ? svg`<circle cx=${C.x} cy=${C.y} r="478" fill=${url('halo')} />` : null}
          ${meter}
        </g>`}
  </svg>`;
}
