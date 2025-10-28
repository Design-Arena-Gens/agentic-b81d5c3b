"use client";

import styles from "./BeachScene.module.css";

export function BeachScene() {
  return (
    <div className={styles.wrapper}>
      <svg
        className={styles.canvas}
        viewBox="0 0 960 720"
        role="img"
        aria-labelledby="sceneTitle sceneDesc"
      >
        <title id="sceneTitle">Dynamic beach volleyball spike</title>
        <desc id="sceneDesc">
          Teenage volleyball player leaping from the sand to spike a volleyball on a
          sunny beach, with ocean waves and kicked-up sand around her feet.
        </desc>
        <defs>
          <linearGradient id="skyGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#78d6ff" />
            <stop offset="0.55" stopColor="#6bc5ff" />
            <stop offset="1" stopColor="#fcd4a7" />
          </linearGradient>
          <linearGradient id="oceanGradient" x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0" stopColor="#1f8ddc" />
            <stop offset="1" stopColor="#03588c" />
          </linearGradient>
          <linearGradient id="sunsetGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffcf66" stopOpacity="0.95" />
            <stop offset="1" stopColor="#ff8d3c" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="ballGradient" cx="0.35" cy="0.35" r="0.75">
            <stop offset="0" stopColor="#fff8e1" />
            <stop offset="0.6" stopColor="#fbe68d" />
            <stop offset="1" stopColor="#f3b640" />
          </radialGradient>
          <linearGradient id="jerseyGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff5d7d" />
            <stop offset="1" stopColor="#ff2562" />
          </linearGradient>
          <linearGradient id="shortsGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1a2d6d" />
            <stop offset="1" stopColor="#284bbf" />
          </linearGradient>
          <filter id="motionBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6 2" />
          </filter>
          <filter id="sandSpray">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>
        <rect width="960" height="720" fill="url(#skyGradient)" />
        <circle cx="760" cy="120" r="110" fill="url(#sunsetGlow)" opacity="0.8" />
        <path
          d="M0 410 C200 370 420 380 640 410 C780 430 900 420 960 410 L960 520 L0 520 Z"
          fill="url(#oceanGradient)"
          className={styles.ocean}
        />
        <path
          d="M0 470 Q180 440 360 470 T720 470 T960 470 L960 520 L0 520 Z"
          fill="#58b5ff"
          opacity="0.52"
        />
        <path
          d="M0 520 C120 500 300 490 480 505 C660 520 820 550 960 540 L960 720 L0 720 Z"
          fill="#f5c27b"
        />
        <path
          d="M0 560 Q220 540 420 560 T840 560 T960 558 L960 720 L0 720 Z"
          fill="#f1ad5c"
          opacity="0.8"
        />

        <g className={styles.playerShadow}>
          <ellipse cx="440" cy="612" rx="110" ry="18" fill="#c4925c" opacity="0.55" />
        </g>

        <g className={styles.player}>
          <g className={styles.leftLeg}>
            <path
              d="M420 470 C410 545 400 605 390 650 C420 647 450 635 474 618 C462 564 456 530 452 498 Z"
              fill="#facc9a"
            />
            <path
              d="M384 654 C396 642 421 650 440 664 C418 676 398 676 380 668 Z"
              fill="#f7b97d"
            />
          </g>
          <g className={styles.rightLeg}>
            <path
              d="M452 498 C466 553 506 626 548 660 C578 642 598 620 616 592 C585 570 556 538 534 502 Z"
              fill="#f8c89a"
            />
            <path
              d="M615 594 C595 618 564 628 550 626 C566 602 585 570 602 566 Z"
              fill="#f7b97d"
            />
          </g>
          <g className={styles.torso}>
            <path
              d="M430 360 C464 340 510 332 540 360 C560 380 568 412 565 446 C530 458 492 468 448 468 C444 430 436 390 430 360 Z"
              fill="url(#jerseyGradient)"
            />
            <path
              d="M443 430 Q495 408 536 438 L530 458 Q494 472 456 466 Z"
              fill="#ff8099"
              opacity="0.65"
            />
          </g>
          <g className={styles.rightArm}>
            <path
              d="M536 364 C572 340 602 318 630 298 C646 322 658 350 666 382 C632 396 596 410 560 424 Z"
              fill="#facb9b"
            />
            <path d="M644 286 C660 272 690 270 712 284 C692 298 666 308 646 314 Z" fill="#f4b780" />
          </g>
          <g className={styles.leftArm}>
            <path
              d="M438 364 C406 362 370 354 340 330 C352 300 376 276 402 262 C420 296 432 335 438 364 Z"
              fill="#facc9a"
            />
            <path
              d="M330 320 C314 302 308 272 316 246 C336 262 352 286 360 310 Z"
              fill="#f4b780"
            />
          </g>
          <g className={styles.shortLine}>
            <path
              d="M444 468 C486 468 520 462 552 448 C556 458 558 468 556 480 C520 500 480 506 436 506 Z"
              fill="url(#shortsGradient)"
            />
          </g>
          <g className={styles.core}>
            <path d="M484 320 Q518 302 540 322 C520 340 498 348 476 344 Z" fill="#f8c89a" />
            <path d="M432 332 Q446 318 468 314 C462 332 456 350 452 368 Z" fill="#f7be8c" />
          </g>
          <g className={styles.head}>
            <path d="M474 292 C496 284 524 284 544 298 C530 312 504 316 482 308 Z" fill="#522620" />
            <circle cx="500" cy="300" r="42" fill="#fcd6aa" />
            <path
              d="M486 282 C502 260 532 258 554 276 C546 248 518 234 494 240 C470 246 452 268 452 296 C462 292 472 288 486 282 Z"
              fill="#643022"
            />
            <path d="M492 300 C502 292 516 292 526 298" stroke="#d98c5c" strokeWidth="4" strokeLinecap="round" />
            <path d="M500 320 C508 326 520 326 528 318" stroke="#de8f5e" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>

        <g className={styles.ballGroup}>
          <circle cx="690" cy="200" r="46" fill="url(#ballGradient)" />
          <path
            d="M650 210 C670 216 706 218 732 206"
            stroke="#fffbe1"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="690" cy="200" r="46" fill="url(#ballGradient)" filter="url(#motionBlur)" opacity="0.3" />
        </g>

        <g className={styles.sandSpray}>
          <path
            d="M360 612 C380 590 416 580 440 590 C426 610 404 624 380 630 Z"
            fill="#f9d49c"
            filter="url(#sandSpray)"
            opacity="0.8"
          />
          <path
            d="M520 606 C548 586 584 580 612 592 C590 610 560 624 532 628 Z"
            fill="#f9d49c"
            filter="url(#sandSpray)"
            opacity="0.85"
          />
          <circle cx="365" cy="600" r="6" fill="#fff0c5" />
          <circle cx="372" cy="586" r="4" fill="#ffe6aa" />
          <circle cx="386" cy="596" r="3" fill="#ffe6aa" />
          <circle cx="596" cy="590" r="5" fill="#ffe0a0" />
          <circle cx="610" cy="578" r="4" fill="#ffe6aa" />
          <circle cx="624" cy="586" r="3" fill="#ffe2a2" />
        </g>

        <g className={styles.motionLines}>
          <path d="M610 178 Q638 148 672 138" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
          <path d="M596 230 Q632 236 668 228" stroke="#ffe6b8" strokeWidth="8" strokeLinecap="round" opacity="0.5" />
        </g>

        <g className={styles.waveSpray}>
          <path
            d="M720 436 Q748 428 780 432"
            stroke="#ffffff"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M660 444 Q688 440 716 444"
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.28"
          />
        </g>
      </svg>
    </div>
  );
}
