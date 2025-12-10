<template>
  <div ref="cursorFollowerRef" class="cursor-follower">
    <span>+</span>
    <div class="cursor-content">
      <span class="cursor-text">{{ default_prompt }}</span>
      <span class="cursor-status" ref="statusRef">DONE.</span>
    </div>
  </div>

  <div class="transition-overlay"></div>
  <div class="transition-overlay-delay"></div>
  <NavBar />
  <transition 
    :css="false" 
    mode="out-in" 
    @leave="onLeave" 
    @enter="onEnter"
  >
    <component 
      :is="layoutComponent" 
      :key="route.fullPath" 
      class="layout-wrapper"
    />
  </transition>
</template>

<script setup lang="ts">
import { computed, onMounted, watch, ref } from "vue"
import { useRoute } from "vue-router"
import gsap from "gsap"
import DefaultLayout from "@/layouts/DefaultLayout.vue"
import NavBar from "@/views/NavBar.vue"
import { useStatusStore, isRouterAnimating } from "@/stores/status"
import { waitForAssets } from "@/scripts/utils/preload"
import { nextThemeColor } from "@/stores/status"


gsap.ticker.lagSmoothing(0)

const route = useRoute()
const statusStore = useStatusStore()
const layoutComponent = computed(() => {
  const layout = route.meta.layout || "default"
  switch (layout) {
    // case "auth": return AuthLayout
    // case "empty": return EmptyLayout
    default: return DefaultLayout
  }
})

let cursorXTo: gsap.QuickToFunc
let cursorYTo: gsap.QuickToFunc
let cursorTween: gsap.core.Tween | null = null
const cursorFollowerRef = ref<HTMLElement | null>(null)
const statusRef = ref<HTMLElement | null>(null)
const default_prompt = "Something else?"
const randomChar = "!@#$%^&*()<>?/.,;'-=_+`~|[]{}"
const overlays = [".transition-overlay", ".transition-overlay-delay"]


const initCursor = () => {
  if (!cursorFollowerRef.value) return
  
  cursorXTo = gsap.quickTo(cursorFollowerRef.value, "x", { duration: 0.8, ease: "power3" })
  cursorYTo = gsap.quickTo(cursorFollowerRef.value, "y", { duration: 0.8, ease: "power3" })
  
  gsap.set(cursorFollowerRef.value, { xPercent: 0, yPercent: 0, scale: 0, opacity: 0 })
  gsap.to(cursorFollowerRef.value, { scale: 1, opacity: 0.8, duration: 0.5, delay: 0.5 })
  
  window.addEventListener("mousemove", (e) => {
    cursorXTo(e.clientX + 15)
    cursorYTo(e.clientY - 30)
  })
  document.addEventListener("mouseover", onGlobalHover)
  document.addEventListener("mouseout", onGlobalOut)
}


const runCursorScramble = (text: string) => {
  const textEl = cursorFollowerRef.value?.querySelector(".cursor-text")
  if (!textEl) return
  if (cursorTween) cursorTween.kill()

  cursorTween = gsap.to(textEl, {
    duration: 0.3,
    scrambleText: { text: text, chars: randomChar, speed: 1, revealDelay: 0.15 },
    ease: "none"
  })
}

const onGlobalHover = (e: Event) => {
  const target = (e.target as HTMLElement).closest("[data-hover-text]") as HTMLElement
  if (target) {
    const text = target.dataset.hoverText || ""
    runCursorScramble(text)
  }
}

const onGlobalOut = (e: Event) => {
  const target = (e.target as HTMLElement).closest("[data-hover-text]")
  if (target) {
    runCursorScramble(default_prompt)
  }
}


const onLeave = (el: Element, done: () => void) => {
  if (isRouterAnimating.value) return
  gsap.killTweensOf(overlays)

  const tl = gsap.timeline({ onComplete: done })
  const targets = el.querySelectorAll(".router-elem-fadeout")

  isRouterAnimating.value = true
  statusStore.sysStatus = "WAITING..."

  gsap.set(".transition-overlay-delay", { y: "100%", opacity: 1, background: nextThemeColor.value })
  gsap.set(".transition-overlay", { y: "100%", opacity: 1 })

  tl.to(".transition-overlay", {
    duration: 1.2,
    y: "0%",
    ease: "power3.inOut"
  }, 0)

  tl.to(".transition-overlay-delay", {
    duration: 1.2,
    y: "0%",
    ease: "power3.inOut"
  }, 0.2)

  if (targets.length > 0) {
    tl.to(targets, {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.inOut"
    }, 0)
  }
}

const onEnter = async (el: Element, done: () => void) => {
  gsap.killTweensOf(overlays)

  try {
    await waitForAssets(el, 5000) 
  } catch (e) {
    console.warn("Asset loading timeout")
  }

  const tl = gsap.timeline({ 
    onComplete: () => {
      isRouterAnimating.value = false
      statusStore.sysStatus = "DONE."
      gsap.set(".transition-overlay-delay", { y: "100%" })
      done()
    }
  })
  const elems = el.querySelectorAll(".router-elem-fadein")
  const bgImg = el.querySelector(".router-bg-fadein")
  var elemsFadeinDelay = "<0.1"

  gsap.set(elems, { y: 80, opacity: 0 })
  gsap.set(".transition-overlay", { y: "100%" })

  tl.to(".transition-overlay-delay", {
    opacity: 0,
    duration: 0.5,
    ease: "power3.out",
  })

  if (bgImg) {
    gsap.set(bgImg, { scale: 1.3, opacity: 0 })
    tl.to(bgImg, {
      scale: 1,
      opacity: 1,
      duration: 1.5,
      ease: "power2.out",
    }, "<")
    elemsFadeinDelay = "<0.75"
  }

  if (elems.length > 0) {
    tl.to(elems, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.15,
      ease: "power2.out"
    }, elemsFadeinDelay)
  }
}

const onStatusChange = (newText: string) => {
  if (!statusRef.value) return
  gsap.killTweensOf(statusRef.value)
  gsap.to(statusRef.value, {
    duration: 0.3,
    scrambleText: {
      text: newText,
      chars: randomChar,
      speed: 1,
      revealDelay: 0.3
    },
    ease: "none"
  })
}

watch(
  () => statusStore.sysStatus, 
  (newValue) => {
    onStatusChange(newValue)
  }
)

onMounted(() => {
  initCursor()
})

</script>
