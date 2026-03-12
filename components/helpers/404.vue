<template>
  <div class="flex items-center justify-center h-screen bg-white dark:bg-gray-800">
    <div class="text-center px-8 py-12 bg-gray-100 dark:bg-gray-900 rounded-lg shadow-lg">
      <h1 class="text-6xl font-extrabold text-purple-700">404</h1>
      <h2 class="text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-4">Ooooops...</h2>
      <p class="text-gray-600 dark:text-gray-400 mt-2">
        {{ $t('$APP.TEXT_404') }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from "vue-i18n";
import { useThemeStore } from "~/store/theme.js";

const themeStore = useThemeStore();
const { setLocale } = useI18n();

onMounted(() => {
  setLocale(themeStore.getLanguage());
});
</script>
