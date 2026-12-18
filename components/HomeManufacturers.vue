<script lang="ts" setup>
const sendFirst: string[] = [
  "Company profile",
  "Business licence",
  "Product catalogue",
  "Certificates",
];

const [visible, container] = useVisible();
</script>

<template>
  <section
    id="manufacturers"
    ref="container"
    class="flex flex-col space-y-6 px-3 md:px-8 md:space-y-8 lg:px-16 2xl:px-0 2xl:w-9/10 2xl:self-center"
  >
    <div
      :class="visible ? 'animate-slide-in-up visible' : 'invisible'"
      class="flex flex-col space-y-4"
    >
      <h2 class="text-xl font-bold md:text-3xl">For manufacturers</h2>
      <p class="text-lg font-bold text-gold md:text-2xl break-words">
        We work only with manufacturers, not traders.
      </p>
      <p class="leading-relaxed md:leading-loose text-white/80 break-words">
        We read English and 中文.
      </p>
    </div>

    <div
      class="flex flex-col space-y-3 rounded-xl border border-white/10 bg-white/5 p-5 md:p-8"
    >
      <h3 class="text-base font-bold md:text-xl">What to send first</h3>
      <ul class="flex flex-col space-y-2">
        <li
          v-for="item in sendFirst"
          :key="item"
          class="flex items-start space-x-2 leading-relaxed md:leading-loose text-white/80 break-words"
        >
          <span class="text-gold">-</span>
          <span>{{ item }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
