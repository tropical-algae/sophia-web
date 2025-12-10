<template>
  <div 
    class="bubble-wrapper" 
    :class="{ 'is-user': role === 'user', 'is-ai': role === 'assistant' }"
  >
    <div class="avatar">
      {{ role === 'user' ? 'U' : 'AI' }}
    </div>

    <div class="bubble-content">
      <div v-if="role === 'user'" class="text-raw">{{ content }}</div>
      <div v-else class="markdown-body" v-html="mdContent"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'

const props = defineProps<{
  role: 'user' | 'assistant'
  content: string
}>()

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true
})

const mdContent = computed(() => md.render(props.content))
</script>

<style scoped>
.bubble-wrapper {
  display: flex;
  gap: 15px;
  /* margin-bottom: 30px; */
  opacity: 0; 
  /* transform: translateY(30px); */
  /* will-change: transform, opacity; */
}

.is-user {
  flex-direction: row-reverse;
}

.avatar {
  width: 30px;
  height: 30px;
  border: 1px solid #333;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  color: var(--text-muted, #999);
  flex-shrink: 0;
  background: #000;
}

.is-ai .avatar {
  border-color: var(--text-secondary, #79d63f);
  color: var(--text-secondary, #79d63f);
  box-shadow: 0 0 10px rgba(121, 214, 63, 0.2);
}

.bubble-content {
  max-width: 80%;
  padding: 10px 15px;
  font-family: sans-serif;
  line-height: 1.6;
  font-size: 0.95rem;
  color: var(--text-primary, #f7f7f7);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 4px;
  overflow-wrap: break-word;
}

.is-user .bubble-content {
  background: rgba(121, 214, 63, 0.1);
  border-color: rgba(121, 214, 63, 0.2);
  color: var(--text-secondary, #79d63f);
}


:deep(.markdown-body p) {
  margin-bottom: 0.5em;
}
:deep(.markdown-body p:last-child) {
  margin-bottom: 0;
}
:deep(.markdown-body pre) {
  background: #111;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
  border: 1px solid #333;
  margin: 10px 0;
}
:deep(.markdown-body code) {
  font-family: 'Courier New', monospace;
  background: rgba(255,255,255,0.1);
  padding: 2px 4px;
  border-radius: 2px;
  font-size: 0.9em;
}
:deep(.markdown-body ul), :deep(.markdown-body ol) {
  padding-left: 20px;
  margin: 10px 0;
}
</style>