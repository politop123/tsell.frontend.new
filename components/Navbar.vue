<template>
  <nav class="sticky top-3 z-30 mb-6 rounded-2xl border border-gray-200 bg-white/80 p-3 shadow-sm backdrop-blur dark:border-gray-800 dark:bg-gray-950/85">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-2 sm:px-4">
      <div class="flex items-center">
        <div v-if="themeStore.pageLoader">
          <LogoSkeleton />
        </div>
        <img v-else class="h-auto w-24 rounded-xl border border-gray-200 p-2 dark:border-gray-800" :src="themeStore.getLogo()" alt="Logo" />
      </div>

      <div>
        <div v-if="themeStore.pageLoader">
          <ButtonSkeleton />
        </div>
        <button v-else aria-label="Color Mode" class="mono-btn-muted flex items-center gap-2" @click="changeColor">
          <img style="height: 24px" src="/color_mode.svg" alt="theme" />
          <span class="text-sm">Theme</span>
          <ColorScheme />
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useThemeStore } from "~/store/theme";
import LogoSkeleton from "~/components/skeleton/LogoSkeleton.vue";
import ButtonSkeleton from "~/components/skeleton/ButtonSkeleton.vue";

const colorMode = useColorMode();
const themeStore = useThemeStore();
const changeColor = () =>
  (colorMode.preference = colorMode.value === "light" ? "dark" : "light");
</script>
