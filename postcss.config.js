<template>
  <div>
    <div
        v-if="showFullScreenChoice"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-80"
        style="backdrop-filter: blur(4px);"
    >
      <div class="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-lg w-full p-8 text-center">
        <h2 class="text-3xl font-bold mb-4 dark:text-white">Виберіть де придбати квиток</h2>
        <div class="flex flex-col md:flex-row gap-4 mt-6">
          <a
              :href="telegramLink"
              target="_blank"
              class="flex-1 bg-blue-700 text-white font-bold py-3 rounded-lg text-lg transition flex items-center justify-center"
          >
            &nbsp;В Telegram боті
            <svg xmlns="http://www.w3.org/2000/svg" class="ml-2 h-6 w-6" fill="none" viewBox="0 0 24 24"
                 stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <button
              @click="closeFullScreenChoice"
              class="flex-1 bg-gray-700 hover:bg-gray-700  text-white font-bold py-3 rounded-lg text-lg transition"
          >
            Продовжити на сайті
          </button>
        </div>
        <div class="mt-4 text-sm text-orange-600 dark:text-gray-500">
          *При оплаті через Telegram квиток буде відправлений прямо у мессенджер.
          <br>
          <br>
          **При оплаті через сайт квиток можна буде завантажити з сайту або у email.
        </div>
      </div>
    </div>

    <!-- ОСНОВНОЙ ШАБЛОН -->
    <div class="pb-60 pt-2 pl-2 pr-2 mt-5">

      <div v-if="myOrders.length > 0">
        <div class="mx-auto dark:bg-gray-900 bg-white rounded-xl overflow-hidden mt-5 p-5">
          <h2 class="dark:text-white text-gray-900 text-2xl font-bold mb-2">
            У Вас {{ myOrders.length }} незавантажених замовлень на цю подію
          </h2>
          <div v-for="order in myOrders" :key="order.reference">
            <NuxtLink :to="`/payment/${order.reference}`">
              <div class="mx-auto text-white bg-red-600 rounded-xl overflow-hidden mt-5 p-5">
                <span>Замовлення #{{ order.reference }}</span><br/><br/>
                <span>Квитків: <b>{{ order.qty }}</b></span><br/>
                Натисніть щоб завантажити квитки
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="mx-auto dark:bg-gray-900 bg-white rounded-xl overflow-hidden mt-5 p-5">
        <div class="flex justify-center items-center">
          <div class="w-full" v-if="themeStore.pageLoader && localLoader">
            <CoverSkeleton/>
          </div>
          <div v-else>
            <img
                v-if="event.cover"
                class="dark:bg-gray-200 p-1 h-auto w-100 object-cover rounded-xl"
                :src="event.cover"
            />
            <img
                v-else
                class="h-auto w-100 object-cover rounded-xl p-3"
                src="/public/default_cover.webp"
            />
          </div>
        </div>

        <div v-if="!themeStore.pageLoader && !localLoader">
          <h1 class="text-xl font-bold mb-2 mt-2">{{ event.title }}</h1>
          <h3>
            {{ $t('$APP.EVENT_DATE') }}:
            {{ eventStore.formattedEventStart() }} - {{ eventStore.formattedEventEnd() }}
          </h3>
          <br/><br/>
          <div v-if="event.description">
            <div v-html="event.description"></div>
          </div>
          <div v-if="!eventStore.isSaleActive" class="mt-5">
            <b>{{ $t('$APP.EVENT_SALE_NOT_AVAILABLE') }}</b>
          </div>
        </div>
      </div>


      <div v-if="themeStore.pageLoader && localLoader">
        <div class="mx-auto dark:bg-gray-900 bg-white rounded-xl overflow-hidden mt-5 p-5">
          <div class="dark:bg-gray-900 bg-white rounded-lg p-4"><TariffSkeleton/></div>
        </div>
        <div class="mx-auto dark:bg-gray-900 bg-white rounded-xl overflow-hidden mt-5 p-5">
          <div class="dark:bg-gray-900 bg-white rounded-lg p-4"><TariffSkeleton/></div>
        </div>
        <div class="mx-auto dark:bg-gray-900 bg-white rounded-xl overflow-hidden mt-5 p-5">
          <div class="dark:bg-gray-900 bg-white rounded-lg p-4"><TariffSkeleton/></div>
        </div>
        <div class="mx-auto dark:bg-gray-900 bg-white rounded-xl overflow-hidden mt-5 p-5">
          <div class="dark:bg-gray-900 bg-white rounded-lg p-4"><TariffSkeleton/></div>
        </div>
      </div>
      <div v-else>
        <div v-if="eventStore.isSaleActive">
          <div v-for="tariff in event.tariffs" :key="tariff.reference">
            <div
                v-if="eventStore.isTariffSaleActive(tariff.reference)"
                class="mx-auto dark:bg-gray-900 bg-white rounded-xl overflow-hidden mt-5 p-5"
            >
              <div class="dark:bg-gray-900 bg-white rounded-lg p-4">
                <h2 class="dark:text-white text-gray-900 text-2xl font-bold mb-2">
                  {{ $t('$APP.TARIFF') }}: {{ tariff.title }}
                </h2>
                <p v-if="tariff.sub_title" class="dark:text-white text-gray-400 mb-4 mt-2">
                  {{ tariff.sub_title }}
                </p>
                <p class="dark:text-white text-gray-900 text-xl font-bold mb-2">
                  {{ tariff.price }} {{ event.currency }}
                </p>
                <div class="flex items-center justify-between">
                  <button
                      @click="removeFromCart(tariff)"
                      :style="{opacity: cartStore.cartTariffLoaderExist(tariff.reference) ? '0.5' : '1'}"
                      :disabled="cartStore.cartTariffLoaderExist(tariff.reference)"
                      class="h-12 w-12 bg-red-600 text-white font-bold py-1 px-3 rounded-3xl">-
                  </button>
                  <img width="50" v-if="cartStore.cartTariffLoaderExist(tariff.reference)" src="/loader2.svg"/>
                  <input v-else :value="cartStore.getTariffQty(tariff.reference)" readonly
                         class="h-12 w-12 text-center bg-gray-100 text-black font-bold rounded-lg mx-2"/>
                  <button
                      @click="addToCart(tariff)"
                      :style="{opacity: cartStore.cartTariffLoaderExist(tariff.reference) ? '0.5' : '1'}"
                      :disabled="cartStore.cartTariffLoaderExist(tariff.reference)"
                      class="h-12 w-12 bg-green-700 hover:bg-green-400 text-white font-bold py-1 px-3 rounded-3xl">+
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SupportBlock/>
    </div>

    <div class="dark:bg-gray-900 bg-white fixed bottom-0 left-0 right-0 py-4"
         v-if="cartStore.getTotalSum() > 0 && !themeStore.pageLoader">
      <div class="container mx-auto px-4 text-center">
        <div v-if="eventStore.isSaleActive">
          <NuxtLink :to="`/order/${route.params.reference}`">
            <button
                class="w-full bg-purple-700 hover:bg-purple-400 text-white font-bold py-3 px-6 rounded-lg">
              {{ $t('$APP.NEXT') }}: {{ cartStore.getTotalSum() }} {{ event.currency }}
            </button>
          </NuxtLink>
        </div>
        <div v-else>
          <button
              class="w-full bg-purple-700 opacity-50 text-white font-bold py-3 px-6 rounded-lg">
            {{ $t('$APP_EVENT_SALE_NOT_AVAILABLE') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useClientAuthStore } from '~/store/client_auth';
import { useEventStore } from '~/store/event';
import { useCartStore } from '~/store/cart';
import { useRoute } from 'vue-router';
import { useThemeStore } from '~/store/theme';
import CoverSkeleton from '~/components/skeleton/CoverSkeleton.vue';
import TariffSkeleton from '~/components/skeleton/CoverSkeleton.vue';
import { useI18n } from 'vue-i18n';
import { useServerEventsStore } from "~/store/server-events";
import { useOrderStore } from "~/store/order";

definePageMeta({
  layout: 'event',
});

const store = useClientAuthStore();
const eventStore = useEventStore();
const orderStore = useOrderStore();
const cartStore = useCartStore();
const route = useRoute();
const sseStore = useServerEventsStore();
const themeStore = useThemeStore();
const localLoader = ref(true);
const ifNotifyOpen = ref(false);
const config = useRuntimeConfig();

const telegramLink = `${config.public.SELL_BOT_URL}?start=${route.params.reference}`;

// Модалка: показывать один раз
const showFullScreenChoice = ref(false);
const closeFullScreenChoice = () => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('continue_on_site', '1');
  }
  showFullScreenChoice.value = false;
};
onMounted(() => {
  if (typeof window !== 'undefined' && !localStorage.getItem('continue_on_site')) {
    showFullScreenChoice.value = true;
  }
});

if (route.params.reference === 'DV8TQ') {
  window.location.href = 'https://ticket.tsell.cc/uk_UA/DV8TQH';
}

const isInitialized = ref(false);
const { setLocale } = useI18n();

const event = computed(() => eventStore.getOne());
const myOrders = computed(() => orderStore.getMyOrders());

const addToCart = async (tariff: any) => {
  cartStore.addTariffCartLoader(tariff.reference);

  const params = {
    client_token: store.getToken(route.params.reference),
    tariff_reference: tariff.reference,
  };

  await cartStore.addToCart(params);

  // @ts-ignore
  params.event_reference = route.params.reference;
  await cartStore.requestCurrentCart(params);

  setTimeout(() => {
    cartStore.removeTariffCartLoader(tariff.reference);
  }, 500);

  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ ecommerce: null });
    window.dataLayer.push({
      event: 'add_to_cart',
      ecommerce: {
        items: [
          {
            item_name: tariff.title,
            item_id: tariff.reference,
            price: tariff.price,
            item_category: 'Тариф',
            quantity: 1,
          },
        ],
      },
    });
  }
};

const removeFromCart = async (tariff: any) => {
  cartStore.addTariffCartLoader(tariff.reference);

  const params = {
    client_token: store.getToken(route.params.reference),
    tariff_reference: tariff.reference,
  };

  await cartStore.removeFromCart(params);

  // @ts-ignore
  params.event_reference = route.params.reference;
  await cartStore.requestCurrentCart(params);

  setTimeout(() => {
    cartStore.removeTariffCartLoader(tariff.reference);
  }, 500);
};

const toggleNotify = async () => {
  ifNotifyOpen.value = !ifNotifyOpen.value;
};

const initializeApp = async () => {
  let token = store.getToken(route.params.reference);
  let clientId = store.getClientId(route.params.reference);

  await themeStore.findOne({ eventReference: route.params.reference });

  if (!token || !clientId) {
    const response = await store.requestToken({ event_reference: route.params.reference });
    // @ts-ignore
    token = response.data.token;
    clientId = response.data.client_id;
    store.setToken(token, route.params.reference);
    store.setClientId(clientId, route.params.reference);
  }

  setLocale(themeStore.getLanguage());
  isInitialized.value = true;
};

const loadFacebookPixel = () => {
  const pixelId = "528610898321893";
  const requiredGtmId = "GTM-KS5P8FQ";
  const gtmId = eventStore.getGtmId();

  if (gtmId !== requiredGtmId) return;
  console.log("Pixel start");

  if (!document.querySelector('#fb-pixel-script')) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    script.id = 'fb-pixel-script';
    document.head.appendChild(script);
  }

  (function waitForFbq(attempts = 0) {
    if (typeof window.fbq === 'function') {
      window.fbq('init', pixelId);
      window.fbq('track', 'PageView');
    } else if (attempts < 10) {
      setTimeout(() => waitForFbq(attempts + 1), 500);
    }
  })();

  if (!window.fbq) {
    const n: any = function (...args: any[]) {
      (n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args));
    };
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    window.fbq = n;
  }
};

onMounted(async () => {
  await initializeApp();
  loadFacebookPixel();

  try {
    await eventStore.findOne({
      clientToken: store.getToken(route.params.reference),
      eventReference: route.params.reference,
    });

    await orderStore.findMyOrders({
      clientToken: store.getToken(route.params.reference),
      eventReference: route.params.reference,
    });
  } catch (e) {
    console.error('Event get error:', e);
  }

  await cartStore.requestCurrentCart({
    client_token: store.getToken(route.params.reference),
    event_reference: route.params.reference,
  });

  sseStore.addSseHandler("new_cart_item", () => {
    eventStore.findOne({
      clientToken: store.getToken(route.params.reference),
      eventReference: route.params.reference,
    });
  });

  sseStore.addSseHandler("deleted_cart_item", () => {
    eventStore.findOne({
      clientToken: store.getToken(route.params.reference),
      eventReference: route.params.reference,
    });
  });

  localLoader.value = false;
});
</script>
