<script lang="ts" setup>
import { PROCUREMENT_EMAIL } from "~/configs/contact";

const [visible, container] = useVisible();
</script>

<template>
  <section
    id="contact"
    ref="container"
    class="flex flex-col space-y-6 px-3 md:px-8 md:space-y-8 lg:px-16 2xl:px-0 2xl:w-9/10 2xl:self-center"
  >
    <div
      :class="visible ? 'animate-slide-in-up visible' : 'invisible'"
      class="flex flex-col space-y-4 rounded-xl border border-gold-dim/40 bg-gold/5 p-5 md:p-8"
    >
      <h2 class="text-xl font-bold md:text-3xl">Contact</h2>
      <p class="leading-relaxed md:leading-loose text-white/80 break-words">
        For manufacturers and brand partners, contact our procurement office.
      </p>
      <p v-if="!PROCUREMENT_EMAIL" class="text-gold leading-relaxed break-words">
        Contact details coming soon
      </p>
      <a
        v-else
        :href="`mailto:${PROCUREMENT_EMAIL}`"
        class="inline-flex items-center self-start min-h-11 px-4 py-3 rounded border border-gold-dim/40 bg-black/40 text-gold hover:border-gold hover:bg-gold/20 transition-colors break-all"
      >
        {{ PROCUREMENT_EMAIL }}
      </a>
    </div>
  </section>
</template>
