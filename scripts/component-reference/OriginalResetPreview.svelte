<script lang="ts">
  import TextInput from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/TextInput/TextInput.svelte";
  import Select from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Select/Select.svelte";
  import SelectItem from "../../references/carbon-reference/node_modules/carbon-components-svelte/src/Select/SelectItem.svelte";
</script>

<form>
  <TextInput id="title" labelText="제목" value="가람" />
  <Select id="region" labelText="지역" selected="동부">
    <SelectItem text="동부" value="동부" /><SelectItem
      text="서부"
      value="서부"
    />
  </Select>
  <button type="reset">초기화</button>
</form>
