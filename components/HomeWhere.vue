<script lang="ts" setup>
const [visible, container] = useVisible();
</script>

<template>
  <section
    id="where"
    ref="container"
    class="flex flex-col space-y-6 px-3 md:px-8 md:space-y-8 lg:px-16 2xl:px-0 2xl:w-9/10 2xl:self-center"
  >
    <div
      :class="visible ? 'animate-slide-in-up visible' : 'invisible'"
      class="flex flex-col space-y-2"
    >
      <h2 class="text-xl font-bold md:text-3xl">Where</h2>
      <p class="text-white/70 leading-relaxed md:leading-loose break-words">
        We source in Asia and sell to brands serving the US and Asia-Pacific.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
      <div
        class="flex flex-col space-y-2 rounded-xl border border-white/10 bg-white/5 p-5 md:p-8"
      >
        <h3 class="text-xs font-bold uppercase tracking-widest text-gold">
          Sourcing countries
        </h3>
        <p class="leading-relaxed md:leading-loose break-words">
          China first, then Southeast Asia.
        </p>
      </div>

      <div
        class="flex flex-col space-y-2 rounded-xl border border-white/10 bg-white/5 p-5 md:p-8"
      >
        <h3 class="text-xs font-bold uppercase tracking-widest text-gold">
          Destination markets
        </h3>
        <p class="leading-relaxed md:leading-loose break-words">
          The United States first, online, then Asia-Pacific.
        </p>
      </div>
    </div>
  </section>
</template>
