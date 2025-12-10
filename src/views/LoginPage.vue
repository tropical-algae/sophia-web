<template>
  <div class="auth-container">
    <div class="auth-panel router-elem-fadeout">
      
      <div class="panel-header router-elem-fadein">
        <div class="auth-mode-switch">
          <button 
            class="normal-link" 
            :class="{ active: !isRegister }"
            @click="switchMode(false)"
            data-hover-text="MODE: LOGIN"
          >
            LOGIN
          </button>
          <span>/</span>
          <button 
            class="normal-link" 
            :class="{ active: isRegister }"
            @click="switchMode(true)"
            data-hover-text="MODE: REGISTER"
          >
            REGISTER
          </button>
        </div>
        <div class="auth-mode-status">
          <span>MODE: </span>
          <span ref="authTypeRef">AUTHENTICATION</span>
        </div>
      </div>

      <div class="panel-form router-elem-fadein" ref="formWrapperRef">
        <div class="form-content login-form" ref="loginFormRef">
          <BaseInput v-model="loginForm.username" label="IDENTITY_ID"/>
          <BaseInput v-model="registerForm.email" label="ACCESS_KEY" type="password"/>
          <BaseButton 
            @click="onLogin"
            :loading="loading"
            loading-text="AUTHENTICATING..."
            hover-text="EXECUTE LOGIN"
          >
            INITIATE SESSION
          </BaseButton>
        </div>

        <div class="form-content register-form" ref="registerFormRef">
          <BaseInput v-model="registerForm.email" label="CONTACT_MAIL" type="email"/>
          <BaseInput v-model="registerForm.username" label="NEW_NICKNAME"/>
          <BaseInput v-model="registerForm.password" label="SET_PASSWD" type="password"/>
          <BaseInput v-model="registerForm.confirmPassword" label="CONFIRM_PASSWD" type="password"/>
          <BaseButton 
            @click="onRegister"
            :loading="loading"
            loading-text="REGISTERING..."
            hover-text="EXECUTE REGISTRATION"
          >
            CREATE RECORD
          </BaseButton>
        </div>

      </div>
      
      <div class="panel-footer router-elem-fadein">
        <span class="decor-line"></span>
        <span class="decor-text">SECURE CONNECTION ESTABLISHED</span>
      </div>

    </div>
    <div class="bg-serial router-elem-fadein">REF: 09-244-X // SECTOR 7</div>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from "vue"
import { useRouter } from "vue-router"
import { useUserStore } from "@/stores/user"
import gsap from "gsap"
import BaseInput from "@/components/form/BaseInput.vue"
import BaseButton from "@/components/form/BaseButton.vue"


const router = useRouter()
const userStore = useUserStore()

const isRegister = ref(false)
const loading = ref(false)
const authTypeRef = ref<HTMLElement | null>(null)
const formWrapperRef = ref<HTMLElement | null>(null)
const loginFormRef = ref<HTMLElement | null>(null)
const registerFormRef = ref<HTMLElement | null>(null)

const loginForm = reactive({ username: "", password: "" })
const registerForm = reactive({ 
  email: "", 
  username: "", 
  password: "", 
  confirmPassword: "" 
})

const switchMode = (targetIsRegister: boolean) => {
  if (isRegister.value === targetIsRegister) return
  isRegister.value = targetIsRegister

  const tl = gsap.timeline()
  
  if (authTypeRef.value) {
    gsap.to(authTypeRef.value, {
      duration: 0.8,
      scrambleText: {
        text: targetIsRegister ? "REGISTRATION" : "AUTHENTICATION",
        chars: "XO01",
        speed: 0.3
      },
    })
  }

  const targetForm = targetIsRegister ? registerFormRef.value : loginFormRef.value
  const leavingForm = targetIsRegister ? loginFormRef.value : registerFormRef.value
  
  if (!targetForm || !leavingForm || !formWrapperRef.value) return

  gsap.set(targetForm, { display: "block", opacity: 0, x: targetIsRegister ? 50 : -50 })
  const targetHeight = targetForm.offsetHeight
  tl.to(formWrapperRef.value, {
    height: targetHeight,
    duration: 0.6,
    ease: "power3.inOut"
  }, 0)
  tl.to(leavingForm, {
    opacity: 0,
    x: targetIsRegister ? -50 : 50,
    duration: 0.4,
    ease: "power2.in",
    onComplete: () => {
      gsap.set(leavingForm, { display: "none" })
    }
  }, 0)
  tl.to(targetForm, {
    opacity: 1,
    x: 0,
    duration: 0.5,
    ease: "power2.out",
    delay: 0.2
  }, 0)
}

const onLogin = async () => {
  loading.value = true
  try {
    await userStore.handleLogin(loginForm)
    const tl = gsap.timeline()
    tl.to(".auth-panel", { y: -50, opacity: 0, duration: 0.5 })
      .add(() => {
        router.push("/chat")
      })
  } catch (error) {
    shakePanel()
  } finally {
    loading.value = false
  }
}

const onRegister = async () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    alert("REGISTRATION COMPLETE. PLEASE LOGIN.")
    switchMode(false)
  }, 1500)
}

const shakePanel = () => {
  gsap.to(".auth-panel", {
    x: 10,
    duration: 0.1,
    repeat: 5,
    yoyo: true,
    ease: "none",
    onComplete: () => {
      gsap.set(".auth-panel", { x: 0 })
    }
  })
}

onMounted(async () => {
  await nextTick();
  if (formWrapperRef.value && loginFormRef.value) {
    gsap.set(formWrapperRef.value, { height: loginFormRef.value.offsetHeight })
    gsap.set(registerFormRef.value, { display: "none" })
  }
})
</script>

<style scoped>
.auth-container {
  width: 100vw;
  height: 100vh;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
}


.bg-serial {
  position: absolute;
  bottom: 20px;
  left: 20px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.428);
  letter-spacing: 2px;
}

.auth-panel {
  width: 420px;
  padding: 40px;
  position: relative;
  display: grid;
  gap: 20px;
  z-index: 10;
}

.auth-panel .panel-header {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: start;
  /* margin-bottom: 40px; */
  border-bottom: 1px solid #333;
  padding-bottom: 10px;
}

.auth-mode-switch {
  display: flex;
  gap: 10px;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.auth-mode-switch button {
  background: none;
  border: none;
  font-weight: bold;
  transition: color 0.3s;
  padding: 0;
  margin: 0;
}

.auth-mode-switch button.active {
  color: var(--text-secondary);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.auth-mode-status {
  font-size: 0.5rem;
  min-width: 50%;
  color: var(--text-primary);
  background: var(--text-secondary);
  letter-spacing: 1px;
  font-weight: bold;
}

.auth-panel .panel-form {
  position: relative;
  overflow: visible;
  min-height: 200px;
}

.form-content {
  position: absolute;
  top: 0;
  left: 0;
  padding: 10px 0;
  width: 100%;
}

.auth-panel .panel-footer {
  display: flex;
  align-items: center;
  gap: 10px;
  opacity: 0.5;
}

.decor-line {
  flex: 1;
  height: 1px;
  background: #333;
}

.decor-text {
  font-size: 10px;
  color: var(--text-quaternary);
}
</style>