import { defineStore } from "pinia"
import {ref } from "vue"

export const isRouterAnimating = ref(false)
export const nextThemeColor = ref('#ffffff');

export const useStatusStore = defineStore('status', () => {
    const sysStatus = ref("DONE.")

    return {sysStatus}
})