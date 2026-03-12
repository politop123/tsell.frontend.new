<template>
  <UApp>
    <NuxtLayout>
    <GlobalLoader />
    <NuxtPage />
  </NuxtLayout>
  </UApp>
</template>

<script setup>
import { onMounted, watchEffect } from "vue";
import { useEventStore } from "~/store/event";
import { useRoute } from "vue-router";
import GlobalLoader from "~/components/pageLoader/pageLoader1.vue";

const eventStore = useEventStore();
const route = useRoute();

onMounted(async () => {
  await eventStore.findOne({ eventReference: route.params.reference });

  const {$startTracking} = useNuxtApp()
  $startTracking()

  watchEffect(() => {
    if (typeof window === "undefined") return;

    const gtmId = eventStore.getGtmId();


    if (!document.querySelector(`script[src*="${gtmId}"]`)) {
      const scriptTag = document.createElement("script");
      scriptTag.async = true;
      scriptTag.src = `https://www.googletagmanager.com/gtag/js?id=${gtmId}`;
      document.head.appendChild(scriptTag);

      scriptTag.onload = () => {
        window.dataLayer = window.dataLayer || [];

        function gtag() {
          window.dataLayer.push(arguments);
        }

        gtag("js", new Date());
        gtag("config", gtmId);
      };
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "page_view",
      page_path: window.location.pathname,
      page_title: document.title,
    });

    if (gtmId === "GTM-KS5P8FQ") {
      if (!document.querySelector(`script[src*="fbevents.js"]`)) {
        const fbScript = document.createElement("script");
        fbScript.async = true;
        fbScript.src = "https://connect.facebook.net/en_US/fbevents.js";
        document.head.appendChild(fbScript);

        fbScript.onload = () => {
          console.log("Facebook Pixel script loaded.");
          window.fbq = window.fbq || function () {
            (window.fbq.callMethod)
                ? window.fbq.callMethod.apply(window.fbq, arguments)
                : window.fbq.queue.push(arguments);
          };

          if (!window._fbq) window._fbq = window.fbq;
          window.fbq.push = window.fbq;
          window.fbq.loaded = true;
          window.fbq.version = "2.0";
          window.fbq.queue = [];

          window.fbq("init", "528610898321893");

          setTimeout(() => {
            window.fbq("track", "PageView");
          }, 1000);
        };
      } else {
        if (typeof window.fbq !== "undefined") {
          window.fbq("track", "PageView");
        }
      }
    }
  });
});
</script>
