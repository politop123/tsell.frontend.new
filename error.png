<template>
  <div>
    <div class="mx-auto  rounded-xl overflow-hidden mt-5 p-5 text-center">

      <SupportBlock/>

      <div class="dark:bg-gray-900 bg-white rounded-lg p-4 mt-2">
        <div v-if="themeStore.pageLoader">
          <OrderLoader/>
        </div>
        <div v-else>
          <h1 class="text-2xl">{{ $t('$APP.ORDER') }} #{{ route.params.reference }}</h1>
          <div v-if="order.status === 'CREATED'||order.status === 'IN_PROGRESS' || order.status === 'AWAITING_PAYMENT'">
            <div class="flex justify-center">
              <img v-if="colorMode.value == 'light'" class="mx-auto" src="/loader.svg"/>
              <img v-if="colorMode.value == 'dark'" class="mx-auto" src="/loader_dark_mode.svg"/>
            </div>
            <p class="text-lg leading-8 text-gray-600 dark:text-white">{{ $t('$APP.AWAITING_PAYMENT') }}</p>
          </div>
          <div v-if="order.status === 'SUCCESS'" class="mt-3">
            <div class="flex justify-center">
              <img width="100" src="/order_success.svg" class="mx-auto"/>
            </div>
            <h1 class="text-xl mt-5">{{ $t('$APP.PAYMENT_SUCCESS') }}</h1>
            <h3 class="text-xl mt-5">{{ $t('$APP.CURRENT_PAGE_URL') }}</h3>
            <input readonly :value="fullUrl" class="w-full mt-1 p-3 text-xl border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"/>
          </div>
          <div v-if="order.status === 'REFUND_PROGRESS'">
            <div class="flex justify-center mt-3">
              <img v-if="colorMode.value == 'light'" class="mx-auto" src="/loader.svg"/>
              <img v-if="colorMode.value == 'dark'" class="mx-auto" src="/loader_dark_mode.svg"/>
            </div>
            <p class="text-lg leading-8 text-gray-600 dark:text-white">{{ $t('$APP.REFUND_PROGRESS') }}</p>
          </div>
          <div v-if="order.status === 'REFUND'">
            <div class="flex justify-center mt-3">
              <img width="100" src="/refund_icon.png" class="mx-auto"/>
            </div>
            <p class="text-lg leading-8 text-gray-600 dark:text-white">{{ $t('$APP.REFUND_SUCCESS') }}</p>
          </div>
          <div v-if="order.status === 'EXPIRED'">
            <div class="flex justify-center mt-3">
              <img width="100" src="/expired.png" class="mx-auto"/>
            </div>
            <p class="text-lg leading-8 text-gray-600 dark:text-white">{{ $t('$APP.EXPIRED_PAYMENT_TIME') }}</p>
          </div>
          <div v-if="order.status === 'ERROR'">
            <div class="flex justify-center mt-3">
              <img width="100" src="/error.png" class="mx-auto"/>
            </div>
            <p class="text-lg leading-8 text-gray-600 dark:text-white">{{ $t('$APP.PAYMENT_ERROR') }}</p>
          </div>
          <div v-if="order.status === 'SUCCESS'">

            <div class="mt-5 p-2 lg:flex-shrink-0" v-if="order.qty > 1">
              <div
                  class="dark:bg-gray-400 bg-gray-800 rounded-2xl py-10 text-center lg:flex lg:flex-col lg:justify-center lg:py-16">
                <div class="mx-auto max-w-xs px-8">
                  <p class="text-base font-semibold text-white ">{{ $t('$APP.ALL_TICKETS') }}</p>
                  <a @click="downloadMerge(order.id)" v-if="order.merged_pdf_path">
                    <button class="mt-5 bg-purple-700 hover:bg-purple-400 text-white font-bold py-3 px-6 rounded-lg">
                      {{ $t('$APP.DOWNLOAD') }}
                    </button>
                  </a>
                  <button
                      v-else
                      class="bg-purple-400 text-white font-bold py-1 px-8 rounded-lg">
                    <img width="40" src="/loader.svg" class="mx-auto"/>
                    {{ $t('$APP.PDF_GENERATE_PROGRESS') }}
                  </button>
                </div>
              </div>
            </div>

            <div v-for="item in order.items" class="mt-5 p-2 lg:flex-shrink-0">
              <div
                  class="dark:bg-gray-800 bg-gray-100 rounded-2xl py-10 text-center lg:flex lg:flex-col lg:justify-center lg:py-16">
                <div class="mx-auto max-w-xs px-8">
                  <img class="mt-5" :src="'https://' + item.qr_path" alt="qr_path"/>
                  <img class="mt-5 w-80" :src="'https://' + item.barcode_path" alt="barcode_path"/>
                  <br/>
                  <p class="text-base font-semibold text-gray-600 dark:text-white ">{{ $t('$APP.TICKET') }}
                    №{{ item.number }}</p>

                  <a v-if="item.qr_path && order.status === 'SUCCESS'" :href="'https://' + item.qr_path">
                    <button
                        class="mt-5 bg-green-700 hover:bg-green-400 text-white font-bold py-3 px-6 rounded-lg">
                      {{ $t('$APP.QR') }}
                    </button>
                  </a>
                  &nbsp;
                  <a v-if="item.qr_path && order.status === 'SUCCESS'" :href="'https://' + item.barcode_path">
                    <button
                        class="mt-5 bg-orange-700 hover:bg-orange-400 text-white font-bold py-3 px-6 rounded-lg">
                      {{ $t('$APP.BARCODE') }}
                    </button>
                  </a>

                  <a @click="downloadTicket(item.id)" v-if="item.pdf_path && order.status === 'SUCCESS'">
                    <button class="mt-5 bg-purple-700 hover:bg-purple-400 text-white font-bold py-3 px-6 rounded-lg">
                      {{ $t('$APP.DOWNLOAD') }}
                    </button>
                  </a>
                  <button
                      v-else
                      class="bg-purple-400 text-white font-bold py-1 px-8 rounded-lg">
                    <img width="40" src="/loader.svg" class="mx-auto"/>
                    {{ $t('$APP.PDF_GENERATE_PROGRESS') }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {computed, onMounted} from "vue";
import {useOrderStore} from "~/store/order";
import {useThemeStore} from "~/store/theme";
import OrderLoader from "~/components/skeleton/OrderLoader.vue";
import {useServerEventsStore} from "~/store/server-events";

definePageMeta({
  layout: 'event'
});

const orderStore = useOrderStore();
const route = useRoute();
const themeStore = useThemeStore();
const colorMode = useColorMode();
const sseStore = useServerEventsStore();

const {setLocale} = useI18n();

const order = computed(() => orderStore.getOne());

onMounted(() => {
  orderStore.findOne({orderReference: route.params.reference}).then((response) => {

    themeStore.findOne({
      eventReference: order.value.event_reference
    }).then(() => {
      setLocale(themeStore.getLanguage());
    });
  });

  setTimeout(() => {
    orderStore.findOne({orderReference: route.params.reference});
  }, 5000);

  if (!sseStore.getEventSource()) {
    startAjaxPolling();
  } else {
    sseStore.addSseHandler("order_update", (e) => {
      orderStore.findOne({orderReference: route.params.reference});
    });
  }
});


function startAjaxPolling() {
  setInterval(() => {
    console.log("Fallback: polling order status via AJAX...");
    orderStore.findOne({orderReference: route.params.reference});
  }, 10000);
}

function downloadTicket(id: string) {
  orderStore.getDownloadUrl({id: id}).then((response: any) => {
    const data = response.data;

    window.location.href = data.pdf_path;
  });
}

function downloadMerge(id: string) {
  orderStore.getDownloadMergeUrl({id: id}).then((response: any) => {
    const data = response.data;

    window.location.href = data.pdf_path;
  });
}

const fullUrl = computed(() =>
    `${window.location.protocol}//${window.location.host}${route.fullPath}`
);
</script>
