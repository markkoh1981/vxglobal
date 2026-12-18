<script lang="ts" setup>
const principles: string[] = [
  "Samples first. We pay for samples.",
  "Documents before orders: business licence, SC food production licence, and food-safety certificates (HACCP, BRC, IFS, ISO 22000), checked with the issuing body.",
  "Independent lab tests of nutrition claims before anything is printed.",
  "A signed golden sample and a written spec form part of every order.",
  "Independent pre-shipment inspection before the final payment.",
  "Clear written specs, in English and Chinese.",
  "A long-term plan: small first orders that grow into repeat production.",
];

const [visible, container] = useVisible();
</script>

<template>
  <section
    id="how-we-work"
    ref="container"
    class="flex flex-col space-y-6 px-3 md:px-8 md:space-y-8 lg:px-16 2xl:px-0 2xl:w-9/10 2xl:self-center"
  >
    <div
      :class="visible ? 'animate-slide-in-up visible' : 'invisible'"
      class="flex flex-col space-y-2"
    >
      <h2 class="text-xl font-bold md:text-3xl">How we work</h2>
      <p class="text-white/70 leading-relaxed md:leading-loose break-words">
        Seven principles guide every order.
      </p>
    </div>

    <ol class="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
      <li
        v-for="(principle, index) in principles"
        :key="index"
        class="flex items-start space-x-4 rounded-xl border border-gold-dim/40 bg-gold/5 p-5 md:p-6"
      >
        <span
          class="shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-gold text-black font-bold"
        >
          {{ index + 1 }}
        </span>
        <p class="flex-1 leading-relaxed md:leading-loose text-white/80 break-words">
          {{ principle }}
        </p>
      </li>
    </ol>
  </section>
</template>
