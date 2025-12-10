<template>
  <nav class="top-nav">
    <div class="nav-container">
      <router-link 
        v-for="item in menuItems" 
        :key="item.path"
        :to="item.path"
        class="nav-item"
        active-class="active"
        :data-hover-text="'Check Page ' + item.text"
        @mouseenter="(e) => onHover(e.currentTarget as HTMLElement, true)"
        @mouseleave="(e) => onHover(e.currentTarget as HTMLElement, false)"
      >
        <span 
          v-for="(char, index) in item.text.split('')" 
          :key="index" 
          class="char-box"
        >
          <span class="char-inner">
            <span class="char-original" :class="{ 'space': char === ' ' }">{{ char }}</span>
            <span class="char-clone" :class="{ 'space': char === ' ' }">{{ char }}</span>
          </span>
        </span>

      </router-link>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from "vue";
import gsap from "gsap";

interface MenuItem {
  text: string;
  path: string;
}

const menuItems = ref<MenuItem[]>([
  { text: "HOME", path: "/" },
  // { text: "PROFILE", path: "/profile" },
  { text: "CHAT", path: "/chat" },
  { text: "LOGIN", path: "/login" },
]);


const onHover = (el: HTMLElement, isEnter: boolean) => {
  const chars = el.querySelectorAll(".char-inner");

  gsap.to(chars, {
    yPercent: isEnter ? -100 : 0,
    duration: 0.4,
    stagger: 0.03,
    ease: "power3.out",
    overwrite: "auto"
  });

};
</script>

<style scoped>
.top-nav {
  position: fixed;
  /* top: 20px; */
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  padding: 12px 40px;
  /* background: rgba(30, 30, 30, 0.6); */
  /* backdrop-filter: blur(10px); */
  /* border-radius: 50px; */
  /* border: 1px solid rgba(255, 255, 255, 0.1); */
  /* box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2); */
}

.nav-container {
  display: flex;
  align-items: center;
  gap: 40px;
}

.nav-item {
  position: relative;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 1px;
  color: #a0a0a0;
  display: flex;
  overflow: hidden; 
  padding: 5px 0;
}

.char-box {
  position: relative;
  display: inline-block;
  overflow: hidden;
  height: 1.2em;
}

.char-original.space,
.char-clone.space {
  min-width: 0.4em;
}

.char-inner {
  display: block;
  transform: translateY(0); 
  will-change: transform;
}

.char-original,
.char-clone {
  display: block;
  line-height: 1.2em;
  transition: color 0.3s ease;
}

.char-clone {
  color: var(--text-secondary);
  font-weight: 800;
}

.nav-item.active .char-original {
  color: var(--text-secondary);
}

</style>