
<template>
  <div class="home-intro">
    <img :src="bgImg" class="bg-img router-bg-fadein" />
    <div class="container-main">

      <div class="home-titles router-elem-fadeout">
        <h1 class="home-title">
          <span class="router-elem-fadein">SOPHIA</span>
          <span class="router-elem-fadein">LLM-AGENT</span>
        </h1>
        <div class="home-subtitle router-elem-fadein">STILL REMEBER ME?</div>
      </div>

      <footer class="site-footer router-elem-fadeout">
        <div class="footer-left">
          <a 
            v-for="link in socialLinks" 
            :key="link.name" 
            :href="link.url" 
            target="_blank" 
            class="normal-link router-elem-fadein"
          >
            {{ link.name }}
          </a>
        </div>

        <div class="footer-right">
          <span class="copyright router-elem-fadein">© 2025 Vervaunt</span>
          
          <span class="router-elem-fadein">
            Made by 
            <a href="https://field.io" target="_blank" class="normal-link">Tropical Algae</a>
          </span>
        </div>
      </footer>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import homeBgImg from "@/assets/image.png"

const bgImg = homeBgImg;
const socialLinks = ref([
  { name: "LinkedIn", url: "https://linkedin.com" },
  { name: "Instagram", url: "https://instagram.com" }
]);

</script>
