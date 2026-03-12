<template>
  <nav class="dark:bg-gray-900 bg-white p-3">
    <div class="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
      <div class="relative flex h-auto items-center justify-between">
        <div>
          <div class="flex flex-shrink-0 items-center">
            <div v-if="themeStore.pageLoader">
              <LogoSkeleton/>
            </div>
            <div v-else>
              <img class="p-2 rounded-xl h-auto w-20" v-bind:src="themeStore.getLogo()">
            </div>
          </div>
        </div>
        <div class="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
          <div class="relative ml-3">
            <div>
              <div v-if="themeStore.pageLoader">
                <ButtonSkeleton/>
              </div>
              <div v-else>
                <!--<button aria-label="Notifiy"
                        class="bg-gray-200 dark:text-black text-white rounded-xl p-2">
                  <img style="height:30px;" src="/notify.svg"/>
                  <ColorScheme>
                  </ColorScheme>
                </button>-->
                &nbsp;
                <button aria-label="Color Mode"
                        class="bg-gray-200 dark:text-black text-white rounded-xl p-2"
                        @click="changeColor">
                  <img style="height:30px;" src="/color_mode.svg"/>
                  <ColorScheme>
                  </ColorScheme>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import {useThemeStore} from "~/store/theme";
import LogoSkeleton from "~/components/skeleton/LogoSkeleton.vue";
import ButtonSkeleton from "~/components/skeleton/ButtonSkeleton.vue";

const colorMode = useColorMode();
const themeStore = useThemeStore();
const changeColor = () => (colorMode.preference = (colorMode.value === 'light' ? 'dark' : 'light'))
</script>
