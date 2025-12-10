<template>
  <aside class="chat-sidebar" ref="sidebarRef">
    <div class="sidebar-header">HISTORY_LOGS</div>
    <div class="history-list">
      <div v-for="i in 10" :key="i" class="history-item">
        <span class="date">2025-12-0{{ i }}</span>
        <span class="title">Project Alpha Discussion {{ i }}</span>
      </div>
    </div>
    <div class="sidebar-footer">
      <button class="new-chat-btn"> + NEW_SESSION</button>
    </div>
  </aside>
</template>

<script setup lang="ts">
// 侧边栏逻辑较简单，主要是样式
</script>

<style scoped>
.chat-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 260px;
  height: 100vh;
  background: #050505;
  border-right: 1px solid #333;
  z-index: 50;
  transform: translateX(-100%); /* 默认隐藏 */
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.sidebar-header {
  font-family: 'Courier New', monospace;
  color: var(--text-muted);
  margin-bottom: 20px;
  letter-spacing: 2px;
  font-size: 0.8rem;
}

.history-item {
  padding: 12px 0;
  border-bottom: 1px solid #222;
  cursor: pointer;
  transition: all 0.3s;
  color: var(--text-quaternary);
}

.history-item:hover {
  color: var(--text-primary);
  padding-left: 10px;
}

.history-item .date {
  display: block;
  font-size: 10px;
  font-family: 'Courier New', monospace;
  opacity: 0.5;
  margin-bottom: 4px;
}

.history-item .title {
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
}

.sidebar-footer {
  margin-top: auto;
}

.new-chat-btn {
  width: 100%;
  padding: 12px;
  background: transparent;
  border: 1px solid var(--text-secondary);
  color: var(--text-secondary);
  font-family: 'Courier New', monospace;
  cursor: pointer;
  transition: all 0.3s;
}

.new-chat-btn:hover {
  background: rgba(121, 214, 63, 0.1);
}
</style>