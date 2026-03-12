<template>
  <div v-if="showLoader" :class="['global-loader', theme]" style="display: flex;flex-direction: column">
    <div class="breeding-rhombus-spinner">
      <div class="rhombus child-1"></div>
      <div class="rhombus child-2"></div>
      <div class="rhombus child-3"></div>
      <div class="rhombus child-4"></div>
      <div class="rhombus child-5"></div>
      <div class="rhombus child-6"></div>
      <div class="rhombus child-7"></div>
      <div class="rhombus child-8"></div>
      <div class="rhombus big"></div>
    </div>
    <div class="slow-connection-container">
      <p v-if="showSlowConnectionMessage" class="slow-connection-msg">
        {{ $t('$APP.SLOW_CONNECTION_1') }}
      </p>
      <p v-if="showSlowConnectionMessage" class="slow-connection-msg">
        {{ $t('$APP.SLOW_CONNECTION_2') }}
      </p>
    </div>
  </div>
</template>

<script setup>
import {onMounted, ref} from "vue";
import {useGlobalLoader} from "~/composables/usePageLoader.js";
import {useThemeStore} from "~/store/theme.js";

const {showLoader} = useGlobalLoader();

const theme = ref("light");

const showSlowConnectionMessage = ref(false);

const themeStore = useThemeStore();
const { setLocale } = useI18n();

onMounted(() => {
  setLocale(themeStore.getLanguage());
  const storedTheme = localStorage.getItem("nuxt-color-mode");

  if (storedTheme === 'system') {

    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (isDarkMode) {
      theme.value = "dark";
    } else {
      theme.value = "light";
    }
  }else {
    theme.value = storedTheme ? storedTheme : "light";
    if (!storedTheme) {
      localStorage.setItem("nuxt-color-mode", "light");
    }
  }

  const slowConnectionTimer = setTimeout(() => {
    if (showLoader.value) {
      showSlowConnectionMessage.value = true;
    }
  }, 15000);

  watch(
      () => showLoader.value,
      (newValue) => {
        if (!newValue) {
          clearTimeout(slowConnectionTimer);
          showSlowConnectionMessage.value = false;
        }
      }
  );
});
</script>

<style scoped>
.global-loader {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  transition: background-color 0.3s ease;
}

.global-loader.light {
  background-color: rgba(255, 255, 255, 1);
}

.global-loader.dark {
  background-color: rgba(17, 24, 39, 1);
}

.breeding-rhombus-spinner {
  height: 65px;
  width: 65px;
  position: relative;
  transform: rotate(45deg);
}

.breeding-rhombus-spinner .rhombus {
  height: calc(65px / 7.5);
  width: calc(65px / 7.5);
  animation-duration: 2000ms;
  top: calc(65px / 2.3077);
  left: calc(65px / 2.3077);
  position: absolute;
  animation-iteration-count: infinite;
}

.global-loader.light .breeding-rhombus-spinner .rhombus,
.global-loader.dark .breeding-rhombus-spinner .rhombus {
  background-color: rgb(125 34 206);
}

.breeding-rhombus-spinner .rhombus.child-1 {
  animation-name: breeding-rhombus-spinner-animation-child-1;
  animation-delay: calc(100ms * 1);
}

.breeding-rhombus-spinner .rhombus.child-2 {
  animation-name: breeding-rhombus-spinner-animation-child-2;
  animation-delay: calc(100ms * 2);
}

.breeding-rhombus-spinner .rhombus.child-3 {
  animation-name: breeding-rhombus-spinner-animation-child-3;
  animation-delay: calc(100ms * 3);
}

.breeding-rhombus-spinner .rhombus.child-4 {
  animation-name: breeding-rhombus-spinner-animation-child-4;
  animation-delay: calc(100ms * 4);
}

.breeding-rhombus-spinner .rhombus.child-5 {
  animation-name: breeding-rhombus-spinner-animation-child-5;
  animation-delay: calc(100ms * 5);
}

.breeding-rhombus-spinner .rhombus.child-6 {
  animation-name: breeding-rhombus-spinner-animation-child-6;
  animation-delay: calc(100ms * 6);
}

.breeding-rhombus-spinner .rhombus.child-7 {
  animation-name: breeding-rhombus-spinner-animation-child-7;
  animation-delay: calc(100ms * 7);
}

.breeding-rhombus-spinner .rhombus.child-8 {
  animation-name: breeding-rhombus-spinner-animation-child-8;
  animation-delay: calc(100ms * 8);
}

.breeding-rhombus-spinner .rhombus.big {
  height: calc(65px / 3);
  width: calc(65px / 3);
  top: calc(65px / 3);
  left: calc(65px / 3);
  animation: breeding-rhombus-spinner-animation-child-big 2s infinite;
  animation-delay: 0.5s;
}

.slow-connection-container {
  margin-top: 20px;
  text-align: center;
  margin-left: 2rem;
  margin-right: 2rem;
}

.slow-connection-msg {
  font-weight: bold;
  color: #d84c4c;
  font-size: 1.2rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
}

@keyframes breeding-rhombus-spinner-animation-child-1 {
  50% {
    transform: translate(-325%, -325%);
  }
}

@keyframes breeding-rhombus-spinner-animation-child-2 {
  50% {
    transform: translate(0, -325%);
  }
}

@keyframes breeding-rhombus-spinner-animation-child-3 {
  50% {
    transform: translate(325%, -325%);
  }
}

@keyframes breeding-rhombus-spinner-animation-child-4 {
  50% {
    transform: translate(325%, 0);
  }
}

@keyframes breeding-rhombus-spinner-animation-child-5 {
  50% {
    transform: translate(325%, 325%);
  }
}

@keyframes breeding-rhombus-spinner-animation-child-6 {
  50% {
    transform: translate(0, 325%);
  }
}

@keyframes breeding-rhombus-spinner-animation-child-7 {
  50% {
    transform: translate(-325%, 325%);
  }
}

@keyframes breeding-rhombus-spinner-animation-child-8 {
  50% {
    transform: translate(-325%, 0);
  }
}

@keyframes breeding-rhombus-spinner-animation-child-big {
  50% {
    transform: scale(0.5);
  }
}
</style>
