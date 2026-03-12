import {startTracker} from '~/utils/tracker'

export default defineNuxtPlugin( (nuxtApp) => {

    return {
        provide: {
            startTracking: () => {
                let config = useRuntimeConfig().public

                let {userId} = startTracker({
                    userIdEnabled: false,
                    projectKey: config.OPEN_REPLAY_PROJECT_KEY
                })
            }
        }
    }
})