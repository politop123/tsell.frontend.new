import { ref } from "vue";
import { defineStore } from "pinia";

export const useServerEventsStore = defineStore("sse", () => {
  const eventSource = ref({});
  const eventHandler = ref({});

  function getEventSource() {
    return eventSource.value;
  }

  function setEventSource(data) {
    eventSource.value = data;
  }

  function addSseHandler(type, handler) {
    const currentHandlers = eventHandler.value;
    currentHandlers[type] = handler;

    const source = getEventSource();
    source.addEventListener(type, handler);
  }

  function removeSseHandler(type) {
    const currentHandlers = eventHandler.value;
    const currentHandler = currentHandlers[type];
    const source = getEventSource();
    source.removeEventListener(type, currentHandler);

    delete currentHandlers[type];
  }

  return {
    getEventSource,
    addSseHandler,
    removeSseHandler,
    setEventSource,
  };
});
