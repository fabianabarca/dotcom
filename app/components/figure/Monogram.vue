<template>
  <!--
    Construction drawing of the FA monogram. Unit u = 80.
    F is an L-shaped form on a 2u square; A is the same form turned 45° about its centre.
  -->
  <svg
    viewBox="48 64 456 280"
    class="monogram block h-auto w-full"
    role="img"
    aria-labelledby="monogram-title"
    fill="none"
  >
    <title id="monogram-title">FA</title>
    <defs>
      <pattern
        id="monogram-grid"
        width="40"
        height="40"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M40 0H0V40"
          stroke="var(--ui-border-muted)"
          stroke-width="1"
        />
      </pattern>
    </defs>
    <rect
      x="40"
      y="40"
      width="480"
      height="320"
      fill="url(#monogram-grid)"
    />

    <g
      stroke="var(--ui-text-muted)"
      stroke-width="1"
    >
      <!-- 2u, measured along the top of F -->
      <path
        data-mono="dimension"
        d="M80 96H240M80 90V102M240 90V102"
      />
      <!-- u, measured along the foot of F -->
      <path
        data-mono="dimension"
        d="M80 304H160M80 298V310M160 298V310"
      />
      <!-- The unrotated form and the path of its corner -->
      <rect
        data-mono="ghost"
        x="277.14"
        y="148.28"
        width="160"
        height="160"
        stroke-dasharray="4 4"
      />
      <path
        data-mono="arc"
        d="M277.14 148.28A113.14 113.14 0 0 1 357.14 115.15"
        stroke="var(--ui-primary)"
      />
      <path
        data-mono="ghost"
        d="M351.14 228.28H363.14M357.14 222.28V234.28"
      />
    </g>

    <polygon
      points="80,120 240,120 240,200 160,200 160,280 80,280"
      fill="var(--ui-primary)"
    />
    <polygon
      data-mono="turn"
      class="monogram-turn"
      points="357.14,115.15 470.27,228.28 413.71,284.85 357.14,228.28 300.57,284.85 244,228.28"
      fill="var(--ui-primary)"
    />

    <g
      class="font-mono"
      fill="var(--ui-text-muted)"
      font-size="14"
    >
      <text
        data-mono="note"
        x="300"
        y="106"
        text-anchor="end"
        fill="var(--ui-primary)"
      >45°</text>
      <text
        data-mono="note"
        x="160"
        y="84"
        text-anchor="middle"
      >2u</text>
      <text
        data-mono="note"
        x="120"
        y="326"
        text-anchor="middle"
      >u</text>
    </g>
  </svg>
</template>

<style scoped>
/* The second form turns about the centre of its bounding square (see constructMonogram). */
.monogram-turn {
  transform-origin: 357.14px 228.28px;
}
</style>
