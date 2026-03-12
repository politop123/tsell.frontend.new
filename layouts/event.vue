<template>
  <div class="min-h-screen bg-gradient-to-b from-gray-100 to-white px-3 pb-16 dark:from-black dark:to-gray-950">
    <Navbar />
    <main class="container mx-auto max-w-5xl">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useServerEventsStore } from "~/store/server-events";
const config = useRuntimeConfig();
const route = useRoute();
const sseStore = useServerEventsStore();

const isTelegramMode = ref(false);

if (import.meta.client) {
  const eventSource = new EventSource(
    `${config.public.SSE_URL}/events?id=${route.params.reference}&token=${
      config.public.SSE_TOKEN
    }`
  );

  sseStore.setEventSource(eventSource);
}
onMounted(async () => {
  if (window.Telegram?.WebApp) {
    isTelegramMode.value = true;
  }
});
</script>
