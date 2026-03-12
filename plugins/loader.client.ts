import { defineNuxtPlugin } from "#app";
import { useGlobalLoader } from "~/composables/usePageLoader";

export default defineNuxtPlugin((nuxtApp) => {
    const { hideLoader, showLoaderAgain } = useGlobalLoader();

    nuxtApp.hook("page:start", () => {
        showLoaderAgain();
    });

    nuxtApp.hook("page:finish", async () => {
        await waitForImagesToLoad();
        setTimeout(() => {
            hideLoader();
        }, 4000);
    });
});

const waitForImagesToLoad = (): Promise<void> => {
    return new Promise<void>((resolve) => {
        const images = document.querySelectorAll<HTMLImageElement>("img");
        if (images.length === 0) {
            resolve();
            return;
        }

        let loaded = 0;

        images.forEach((img) => {
            if (img.complete) {
                loaded++;
                if (loaded === images.length) resolve();
            } else {
                img.addEventListener("load", () => {
                    loaded++;
                    if (loaded === images.length) resolve();
                });
                img.addEventListener("error", () => {
                    loaded++;
                    if (loaded === images.length) resolve();
                });
            }
        });
    });
};
