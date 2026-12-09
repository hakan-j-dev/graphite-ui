<script lang="ts">
  import FormAIComposition, {
    formAISample,
    type FormAIField,
  } from "./FormAIComposition.svelte";
  let {
    fluid = false,
    scope = "all",
    individual = "text",
    disabled = false,
    readonly = false,
    invalid = false,
    editedField,
  }: {
    fluid?: boolean;
    scope?: "none" | "all" | "one";
    individual?: FormAIField;
    disabled?: boolean;
    readonly?: boolean;
    invalid?: boolean;
    editedField?: FormAIField;
  } = $props();
  let values = $state({ ...formAISample, date: "" });
  const edited = $derived({
    text: editedField === "text",
    area: editedField === "area",
    number: editedField === "number",
    date: editedField === "date",
    dropdown: editedField === "dropdown",
    combo: editedField === "combo",
    multi: editedField === "multi",
    filterable: editedField === "filterable",
    select: editedField === "select",
  });
</script>

<FormAIComposition
  {fluid}
  {scope}
  {individual}
  {disabled}
  {readonly}
  {edited}
  invalidFields={invalid
    ? [
        "text",
        "area",
        "number",
        "date",
        "dropdown",
        "combo",
        "multi",
        "filterable",
        "select",
      ]
    : []}
  bind:values
/>
