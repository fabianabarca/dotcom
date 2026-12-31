<script lang="ts">
// Rendered without a template so no whitespace is introduced around the emphasis.
export default defineComponent({
  props: {
    text: { type: String, required: true }
  },
  setup(props) {
    return () => splitHeadline(props.text).map(part => part.emphasis
      ? h('em', { class: 'serif-italic' }, part.text)
      : part.text)
  }
})
</script>
