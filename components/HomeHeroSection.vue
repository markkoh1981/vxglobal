<script lang="ts" setup>
import clsx from "clsx";
const [visible, container] = useVisible();

type Props = {
  className?: string;
};

defineProps<Props>();
</script>
<template>
  <div
    ref="container"
    class="flex-1 relative flex flex-col lt-xl:relative"
  >
    <div
      :class="
        clsx(
          className,
          visible ? 'animate-slide-in-right visible' : 'invisible'
        )
      "
      class="flex flex-col items-center text-center px-3 py-12 md:px-8 md:py-20 lg:px-16"
    >
      <div class="relative flex flex-col justify-center items-center space-y-4 md:space-y-6 w-full max-w-4xl">
        <div class="absolute inset-0 bg-black blur-xl md:blur-3xl" />

        <p
          class="relative z-10 text-xs md:text-sm tracking-widest uppercase text-gold"
        >
          VX Global Pte Ltd - Singapore
        </p>

        <h1
          class="relative z-10 text-2xl font-black md:text-5xl xl:text-6xl font-tommy break-words"
        >
          VX Global Procurement Office
        </h1>

        <p
          class="relative z-10 text-base md:text-xl text-gold-bright break-words"
        >
          Singapore buyer. Factory-direct. Samples first.
        </p>

        <p
          class="relative z-10 max-w-2xl leading-relaxed md:leading-loose text-white/80 break-words"
        >
          We are a Singapore procurement office sourcing private-label consumer
          products from manufacturers in China and Southeast Asia for brands
          selling in the US and Asia-Pacific.
        </p>

        <div class="relative z-10 pt-2">
          <NuxtLink
            to="/#contact"
            class="inline-flex items-center justify-center min-h-11 px-6 py-3 rounded border border-gold bg-gold/20 text-gold font-bold hover:bg-gold/30 transition-colors"
          >
            Talk to our procurement office
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
