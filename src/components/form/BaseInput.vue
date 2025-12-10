<template>
  <div class="input-group">
    <input 
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      :type="type" 
      placeholder=" " 
    />
    <label>{{ label }}</label>
    <div class="bar"></div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  modelValue: String,
  label: String,
  type: { type: String, default: 'text' },
})
defineEmits(['update:modelValue'])
</script>

<style scoped>

.input-group {
  position: relative;
  margin-top: 20px;
}

.input-group input {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid #333;
  padding: 10px 0;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.3s;
}

.input-group label {
  position: absolute;
  left: 0;
  top: 10px;
  color: var(--text-quaternary);
  font-size: 0.85rem;
  pointer-events: none;
  transition: all 0.3s ease;
}

/* 浮动标签逻辑 */
.input-group input:focus ~ label,
.input-group input:not(:placeholder-shown) ~ label {
  top: -14px;
  font-size: 0.7rem;
  color: var(--text-muted);
}

/* 底部进度条装饰 (Active Bar) */
.bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0%;
  height: 2px;
  background-color: var(--text-secondary);
  transition: width 0.4s ease;
}

.input-group input:focus ~ .bar {
  width: 100%;
}
</style>