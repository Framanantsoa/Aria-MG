<script setup>
import { computed, useAttrs } from 'vue';

defineOptions({
  inheritAttrs: false,
});

const model = defineModel({
  type: [Boolean, Array],
  default: false,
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
  value: {
    type: [String, Number, Boolean],
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
});

const attrs = useAttrs();

const errorId = computed(() => `${props.id}-error`);

const isChecked = computed(() => {
  if (Array.isArray(model.value)) {
    return model.value.includes(props.value);
  }
  return Boolean(model.value);
});

const checkboxClass = computed(() => {
  const base = 'checkbox checkbox-sm shrink-0 rounded-md';
  const stateClass = props.error
    ? 'checkbox-error border-error'
    : 'border-[#f97316]/60 checked:border-[#f97316] checked:bg-[#f97316] checked:text-white';
  return [base, stateClass, attrs.class].filter(Boolean).join(' ');
});

const forwardedAttrs = computed(() => {
  const { class: _ignored, ...rest } = attrs;
  return rest;
});

function onChange(event) {
  const checked = event.target.checked;

  if (Array.isArray(model.value)) {
    const next = [...model.value];
    const idx = next.indexOf(props.value);
    if (checked && idx === -1) {
      next.push(props.value);
    } else if (!checked && idx !== -1) {
      next.splice(idx, 1);
    }
    model.value = next;
  } else {
    model.value = checked;
  }
}
</script>

<template>
  <div class="w-full min-w-0">
    <label
      :for="id"
      class="flex items-center gap-2 sm:gap-2.5 px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border transition-colors"
      :class="[
        disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
        isChecked
          ? 'border-[#f97316] bg-[#f97316]/10'
          : error
            ? 'border-error/70 bg-error/5'
            : 'border-base-300 hover:border-[#f97316]/50',
      ]"
    >
      <input
        :id="id"
        type="checkbox"
        :checked="isChecked"
        :disabled="disabled"
        :aria-invalid="Boolean(error)"
        :aria-describedby="error ? errorId : undefined"
        v-bind="forwardedAttrs"
        :class="checkboxClass"
        @change="onChange"
      />
      <span class="text-xs sm:text-sm font-medium select-none leading-tight sm:leading-snug truncate">
        {{ label }}
      </span>
    </label>

    <p v-if="error" :id="errorId" role="alert" class="text-xs text-error mt-1 leading-snug">
      {{ error }}
    </p>
  </div>
</template>
