<template>
  <button 
    class="cyber-btn" 
    :disabled="loading"
    :data-hover-text="hoverText"
    :data-hover-color="hoverColor"
  >
    <span class="btn-content">
      {{ loading ? loadingText : '' }}
      <slot v-if="!loading" />
    </span>
    <div class="btn-glitch"></div>
  </button>
</template>

<script setup lang="ts">
defineProps({
  loading: Boolean,
  loadingText: { type: String, default: 'PROCESSING...' },
  hoverText: String,
  hoverColor: { type: String, default: "var(--text-secondary)" },
})
</script>

<style scoped>

.cyber-btn {
  width: 100%;
  height: 50px;
  box-sizing: border-box;
  margin-top: 40px;

  background: transparent;
  border: 1px solid #333;
  color: var(--text-primary);
  font-family: inherit;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
}

/* 登录按钮悬停 */
.cyber-btn:not(.btn-reg):hover {
  border-color: var(--text-secondary);
  background: rgba(121, 214, 63, 0.1);
  box-shadow: 0 0 15px rgba(121, 214, 63, 0.2);
}

/* 注册按钮悬停 */
.cyber-btn.btn-reg:hover {
  border-color: var(--text-tertiary);
  background: rgba(255, 71, 87, 0.1);
  box-shadow: 0 0 15px rgba(255, 71, 87, 0.2);
}

.btn-content {
  position: relative;
  z-index: 2;
  letter-spacing: 2px;
}
</style>