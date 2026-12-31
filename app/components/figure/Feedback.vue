<template>
  <!-- Block diagram of a closed-loop system: input, summing junction, system, output, feedback path -->
  <svg
    viewBox="0 0 400 200"
    class="block h-auto w-full"
    role="img"
    aria-labelledby="feedback-title"
    fill="none"
    stroke="currentColor"
    stroke-width="1.25"
  >
    <title id="feedback-title">x → Σ → H → y, G</title>

    <path d="M8 60H70M106 60H154M256 60H386" />
    <circle
      cx="90"
      cy="60"
      r="16"
    />
    <path d="M84 60H96M90 54V66" />
    <rect
      x="160"
      y="32"
      width="96"
      height="56"
    />
    <g
      fill="currentColor"
      stroke="none"
    >
      <path d="M74 60l-9-4.5v9zM158 60l-9-4.5v9zM392 60l-9-4.5v9z" />
      <circle
        cx="320"
        cy="60"
        r="3"
      />
    </g>

    <g stroke="var(--ui-primary)">
      <path d="M320 60V156H260M176 156H90V82" />
      <rect
        x="176"
        y="134"
        width="80"
        height="44"
      />
      <path
        d="M256 156l9-4.5v9zM90 76l-4.5 9h9z"
        fill="var(--ui-primary)"
        stroke="none"
      />
    </g>

    <g
      class="font-mono"
      font-size="14"
      stroke="none"
      fill="currentColor"
    >
      <text
        x="10"
        y="50"
      >x</text>
      <text
        x="126"
        y="50"
      >e</text>
      <text
        x="208"
        y="65"
        text-anchor="middle"
      >H</text>
      <text
        x="378"
        y="50"
      >y</text>
      <text
        x="70"
        y="94"
      >−</text>
      <text
        x="216"
        y="161"
        text-anchor="middle"
        fill="var(--ui-primary)"
      >G</text>
    </g>
  </svg>
</template>
