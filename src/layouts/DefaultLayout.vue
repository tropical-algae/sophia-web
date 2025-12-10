<script setup lang="ts">
</script>

<template>
  <main class="default-layout">
    <!-- <div class="default-layout-nav">
      <RouterView name="nav_bar" v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </div> -->

    <div class="default-layout-content">
      <RouterView v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </div>

  </main>
</template>
