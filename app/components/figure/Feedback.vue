<script setup lang="ts">
const figure = useTemplateRef<SVGSVGElement>('figure')

useFigure(figure, drawFeedback)
</script>

<template>
  <!--
    Block diagram of a closed-loop system: input, summing junction, system, output, feedback path.
    `data-loop` marks the strokes that are drawn; `data-loop-mark` the arrowheads and labels that follow them.
  -->
  <svg
    ref="figure"
    viewBox="0 0 400 200"
    class="block h-auto w-full"
    role="img"
    aria-labelledby="feedback-title"
    fill="none"
    stroke="currentColor"
    stroke-width="1.25"
  >
    <title id="feedback-title">x → Σ → H → y, G</title>

    <path
      data-loop="input"
      d="M8 60H70"
    />
    <circle
      data-loop="junction"
      cx="90"
      cy="60"
      r="16"
    />
    <path
      data-loop-mark="junction"
      d="M84 60H96M90 54V66"
    />
    <path
      data-loop="error"
      d="M106 60H154"
    />
    <rect
      data-loop="system"
      x="160"
      y="32"
      width="96"
      height="56"
    />
    <path
      data-loop="output"
      d="M256 60H386"
    />
    <g
      fill="currentColor"
      stroke="none"
    >
      <path
        data-loop-mark="input"
        d="M74 60l-9-4.5v9z"
      />
      <path
        data-loop-mark="error"
        d="M158 60l-9-4.5v9z"
      />
      <path
        data-loop-mark="output"
        d="M392 60l-9-4.5v9z"
      />
      <circle
        data-loop-mark="node"
        cx="320"
        cy="60"
        r="3"
      />
    </g>

    <g stroke="var(--ui-primary)">
      <path
        data-loop="tap"
        d="M320 60V156H260"
      />
      <rect
        data-loop="feedback"
        x="176"
        y="134"
        width="80"
        height="44"
      />
      <path
        data-loop="back"
        d="M176 156H90V82"
      />
      <g
        fill="var(--ui-primary)"
        stroke="none"
      >
        <path
          data-loop-mark="tap"
          d="M256 156l9-4.5v9z"
        />
        <path
          data-loop-mark="back"
          d="M90 76l-4.5 9h9z"
        />
      </g>
    </g>

    <g
      class="font-mono"
      font-size="14"
      stroke="none"
      fill="currentColor"
    >
      <text
        data-loop-mark="x"
        x="10"
        y="50"
      >x</text>
      <text
        data-loop-mark="e"
        x="126"
        y="50"
      >e</text>
      <text
        data-loop-mark="system"
        x="208"
        y="65"
        text-anchor="middle"
      >H</text>
      <text
        data-loop-mark="y"
        x="378"
        y="50"
      >y</text>
      <text
        data-loop-mark="minus"
        x="70"
        y="94"
      >−</text>
      <text
        data-loop-mark="feedback"
        x="216"
        y="161"
        text-anchor="middle"
        fill="var(--ui-primary)"
      >G</text>
    </g>
  </svg>
</template>
