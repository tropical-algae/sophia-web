<template>
  <ChatSidebar ref="sidebarRef" />

  <div class="chat-layout">

    <main class="main-container" ref="mainRef">
      
      <header class="chat-header">
        <button class="menu-btn" @click="toggleSidebar">
          <span class="line line-1"></span>
          <span class="line line-2"></span>
        </button>
      </header>

      <div class="messages-scroll-area" ref="scrollAreaRef">
        <div class="spacer-top"></div>
        <ChatBubble 
          v-for="(msg) in messages" 
          :key="msg.id"
          :role="msg.role"
          :content="msg.content"
          class="chat-bubble-trigger" 
        />
        <div class="spacer-bottom" ref="bottomSpacerRef"></div>
      </div>

      <div class="input-area">
        <div class="input-wrapper">
          <textarea 
            id="chat-input-textarea"
            v-model="inputContent"
            rows="1"
            placeholder="INPUT_COMMAND..." 
            @keydown.enter.prevent="sendMessage"
            ref="textareaRef"
          ></textarea>
          <div class="chat-items">
            <div class="footer-left">
              <div>Model</div>
              <div>Tools</div>
            </div>
            <button class="chat-send-btn" @click="sendMessage">SEND</button>
          </div>
        </div>
      </div>

    </main>

    <div 
      class="sidebar-overlay" 
      v-if="isSidebarOpen"
      @click="toggleSidebar"
    ></div>

  </div>
</template>
<script setup lang="ts">
import { ref, reactive, nextTick, onMounted, onUnmounted } from "vue"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import ChatSidebar from "@/components/chat/ChatSidebar.vue"
import ChatBubble from "@/components/chat/ChatBubble.vue"


const isSidebarOpen = ref(false)
const inputContent = ref("")
const sidebarRef = ref<any>(null)
const mainRef = ref<HTMLElement | null>(null)
const scrollAreaRef = ref<HTMLElement | null>(null)
const bottomSpacerRef = ref<HTMLElement | null>(null)

interface Message {
  id: number
  role: "user" | "assistant"
  content: string
}

const ccc = "  # 任务描述\n你是一名资深的学术期刊分析专家，你需要根据我提供的期刊信息，在我提供的`领域列表`中选择与该期刊方向契合的领域:\n- `期刊信息`: ${journal_info}\n- `领域列表`: ${domains}\n\n# 详细要求\n- 分析归属领域时，需要结合该期刊聚焦的方向考虑其是否存在领域交叉，具体要求如下：\n- 若论文完全聚焦于一个领域，只选择1个最相关的领域\n- 若论文存在领域交叉情况，使用发散性思维判断哪些领域与该期刊主题契合（可以适当放宽匹配要求，不用过于严苛）\n- 这是一个提取任务而非生成任务，你必须从我提供的`领域列表`中提取领域\n\n# 输出格式要求\n- 你的输出是一组领域，领域名之间使用逗号分割，输出不可包含除逗号以外的其他标点符号。以下是一个格式示例：领域1，领域2，领域3\n- 你输出的领域只能存在于`领域列表`中，且文本保持完全一致\n- 禁止对输出进行任何解释，说明，阐述或分析。直接根据示例的格式输出结果"

const messages = reactive<Message[]>([
  { id: 1, role: "assistant", content: "System initialized. Ready for input." },
  { id: 2, role: "user", content: "Show me the project logs." },
  { id: 3, role: "assistant", content: ccc },
  { id: 4, role: "user", content: "Retrieving logs...\n\n- [x] Core loaded\n- [ ] Network unstable" },
  { id: 5, role: "assistant", content: ccc + ccc + ccc + ccc + ccc },
  { id: 6, role: "user", content: "Retrieving logs...\n\n- [x] Core loaded\n- [ ] Network unstable" },
  ...Array.from({ length: 18 }).map((_, i) => ({
    id: 10 + i,
    role: i % 2 === 0 ? "user" : "assistant",
    content: `Data block #${3990 + i} verified.`
  } as Message))
])

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
  const sidebarEl = sidebarRef.value?.$el
  if (!sidebarEl || !mainRef.value) return

  if (isSidebarOpen.value) {
    gsap.to(sidebarEl, { x: 0, duration: 1, ease: "power4.out" })
    gsap.to(mainRef.value, { filter: "blur(3px) brightness(0.7)", scale: 0.98, duration: 1, ease: "power2.out" })
  } else {
    gsap.to(sidebarEl, { x: "-100%", duration: 1, ease: "power4.inOut" })
    gsap.to(mainRef.value, { filter: "blur(0px) brightness(1)", scale: 1, duration: 1, ease: "power2.inOut" })
  }
}

const initScrollAnimations = async () => {
  if (!scrollAreaRef.value) return

  ScrollTrigger.getAll().forEach(t => t.kill())
  const bubbles = gsap.utils.toArray(".chat-bubble-trigger")
  gsap.set(bubbles, { opacity: 0 }) 

  ScrollTrigger.batch(".chat-bubble-trigger", {
    scroller: scrollAreaRef.value,
    // markers: true,
    start: "top 95%", 
    end: "bottom 5%",

    // 入场
    onEnter: batch => {
      gsap.fromTo(batch, 
        { y: 100, opacity: 0 },
        { 
          opacity: 1, 
          y: 0, 
          stagger: 0.1, 
          duration: 1, 
          ease: "power3.out",
          overwrite: true 
        }
      )
    },

    // 从上面回来
    onEnterBack: batch => {
      gsap.to(batch, {
        opacity: 1, 
        y: 0, 
        stagger: 0.1, 
        duration: 1, 
        ease: "power3.out",
        overwrite: true 
      })
    },

    // 向上离开
    onLeaveBack: batch => {
      gsap.to(batch, {
         opacity: 0, 
         y: 100, 
         duration: 1,
         ease: "power2.in",
         overwrite: true 
      })
    },

    onLeave: batch => {
      gsap.to(batch, { 
        opacity: 0, 
        y: -100,
        duration: 1, 
        ease: "power2.in",
        overwrite: true 
      })
    }
  })
}

const sendMessage = async () => {
  if (!inputContent.value.trim()) return

//   messages.push({ ... })

  await nextTick()
  
  scrollToBottom()

  const lastMsg = document.querySelector(".chat-bubble-trigger:last-child")
  if (lastMsg) {
    // gsap.set(lastMsg, { opacity: 0, y: 30 })
    gsap.fromTo(lastMsg, 
      { y: 100, opacity: 0 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: "back.out(1.2)",
        overwrite: true 
      }
    )
  }

  // TODO 打字机结束后刷新ScrollTrigger
  // setTimeout(() => {
  //   ScrollTrigger.refresh()
  // }, 600)
}

const scrollToBottom = () => {
  if (bottomSpacerRef.value) {
    bottomSpacerRef.value.scrollIntoView({ behavior: "smooth" })
  }
}

onMounted(async () => {
  await nextTick()

  // 动态调整输入框高度
  const chatTexture = document.getElementById("chat-input-textarea")
  chatTexture?.addEventListener("input", (e: Event) => {
    const target = e.target as HTMLTextAreaElement;
    chatTexture.style.height = "auto"
    chatTexture.style.height = target.scrollHeight + "px";
  })

  // 预先初始化 filter 和 transform 变化
  if (mainRef.value) {
    gsap.set(mainRef.value, { 
      filter: "blur(0px) brightness(1)", 
      scale: 1,
      force3D: true 
    })
  }
  initScrollAnimations()
  ScrollTrigger.refresh()
})

onUnmounted(() => {
  ScrollTrigger.getAll().forEach(t => t.kill())
})
</script>

<style scoped>
.chat-layout {
  position: relative;
  width: 100vw;
  height: 100vh;
  background-color: var(--bg-primary);
  overflow: hidden;
}

.main-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: var(--bg-primary);
  transform-origin: center center; 
  will-change: transform, filter;
  position: relative;
  z-index: 10;
}

.chat-header {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  /* background: rgba(0,0,0,0.4); */
  /* backdrop-filter: blur(5px); */
  position: absolute;
  top: 0;
  width: 100%;
  z-index: 20;
}

.menu-btn {
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.line {
  width: 24px;
  height: 2px;
  background-color: var(--text-primary);
  transition: 0.3s;
}

.menu-btn:hover .line-1 { transform: translateX(-4px); }
.menu-btn:hover .line-2 { transform: translateX(4px); }


.messages-scroll-area {
  flex: 1;
  /* height: 100vh; */
  overflow-y: auto;
  padding: 0 20px;
  width: 75%;
  scrollbar-width: none; 
  /* background-color: teal; */

  --mask: linear-gradient(to bottom, transparent, black 5%, black 95%, transparent);
  -webkit-mask-image: var(--mask);
  mask-image: var(--mask);
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;

}
.messages-scroll-area::-webkit-scrollbar {
  display: none;
}

.chat-bubble-trigger {
  margin-bottom: 30px;
}

.spacer-top { height: 80px; }
.spacer-bottom { height: 160px; }

.input-area {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 20px;
  /* background: linear-gradient(to top, var(--bg-primary) 80%, transparent); */
  z-index: 20;
  display: flex;
  justify-content: center;
}

.input-wrapper {
  width: 100%;
  max-width: 800px;
  background: rgb(from var(--bg-primary) r g b / 0.3);
  border: 1px solid var(--text-secondary);
  backdrop-filter: blur(3px);
  border-radius: 16px;
  padding: 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 0.3s;
}

.input-wrapper:focus-within {
  border-color: var(--text-secondary, var(--text-primary));
}

.input-wrapper textarea {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--text-primary);
  resize: none;
  outline: none;
  max-height: 150px;
  padding: 8px 0;
  font-size: 1rem;
  scrollbar-width: none;
  -ms-overflow-style: none;
  overflow: auto;
}

.input-wrapper textarea::-webkit-scrollbar {
  display: none;
}

.chat-items {
  display: flex;
  flex-direction: row;
  align-items: center;
  font-size: 1rem;
  color: var(--text-quaternary)
}

.chat-send-btn {
  background: var(--text-secondary, var(--text-secondary));
  color: var(--bg-primary) !important;
  font-size: 0.8rem !important;
  border: none;
  padding: 4px 18px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}

.chat-send-btn:hover {
  background: #fff;
}

.sidebar-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 40;
  cursor: pointer;
}
</style>