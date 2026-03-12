<template>
  <div class="dark:bg-gray-800 bg-gray-200 min-h-screen flex-wrap">
    <Navbar/>
    <div class="container mx-auto">
      <slot/>
    </div>
  </div>
</template>

<script setup lang="ts">
import {onMounted} from "vue";
import {useServerEventsStore} from "~/store/server-events";
const config = useRuntimeConfig();
const route = useRoute();
const sseStore = useServerEventsStore();

const isTelegramMode = ref(false);

if(import.meta.client) {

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
