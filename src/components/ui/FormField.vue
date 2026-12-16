<script setup>
import { computed, useAttrs } from 'vue';

defineOptions({
  inheritAttrs: false,
});

const model = defineModel({
  type: String,
  default: '',
});

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  as: {
    type: String,
    default: 'input',
    validator: (val) => ['input', 'textarea'].includes(val),
  },
  required: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
  hint: {
    type: String,
    default: '',
  },
});

const attrs = useAttrs();

const errorId = computed(() => `${props.id}-error`);
const hintId = computed(() => `${props.id}-hint`);

const describedBy = computed(() => {
  if (props.error) return errorId.value;
  if (props.hint) return hintId.value;
  return undefined;
});

const controlClass = computed(() => {
  const base =
    props.as === 'textarea'
      ? 'textarea textarea-bordered w-full leading-relaxed focus:outline-none'
      : 'input input-bordered w-full focus:outline-none';

  const stateClass = props.error
    ? props.as === 'textarea'
      ? 'textarea-error border-error'
      : 'input-error border-error'
    : 'focus:border-[#f97316]';

  return [base, stateClass, attrs.class].filter(Boolean).join(' ');
});

const forwardedAttrs = computed(() => {
  const { class: _ignored, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <div class="form-control w-full">
    <label :for="id" class="label pb-1.5">
      <span class="label-text font-medium">
        {{ label }}
        <span v-if="required" class="text-error ml-0.5" aria-hidden="true">*</span>
      </span>
    </label>

    <textarea
      v-if="as === 'textarea'"
      :id="id"
      v-model="model"
      :required="required"
      :disabled="disabled"
      :aria-invalid="Boolean(error)"
      :aria-describedby="describedBy"
      v-bind="forwardedAttrs"
      :class="controlClass"
    />

    <input
      v-else
      :id="id"
      v-model="model"
      :required="required"
      :disabled="disabled"
      :aria-invalid="Boolean(error)"
      :aria-describedby="describedBy"
      v-bind="forwardedAttrs"
      :class="controlClass"
    />

    <div class="min-h-5 mt-1">
      <p
        v-if="error"
        :id="errorId"
        role="alert"
        class="text-xs text-error leading-snug"
      >
        {{ error }}
      </p>
      <p
        v-else-if="hint"
        :id="hintId"
        class="text-xs opacity-65 leading-snug"
      >
        {{ hint }}
      </p>
    </div>
  </div>
</template>
