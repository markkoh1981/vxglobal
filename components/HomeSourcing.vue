<script lang="ts" setup>
const [visible, container] = useVisible();
</script>

<template>
  <section
    id="sourcing"
    ref="container"
    class="relative flex flex-col space-y-6 px-3 pb-8 md:px-8 md:space-y-8 lg:px-16 2xl:px-0 2xl:w-9/10 2xl:self-center"
  >
    <div
      :class="visible ? 'animate-slide-in-up visible' : 'invisible'"
      class="flex flex-col space-y-2"
    >
      <h2 class="text-xl font-bold md:text-3xl">What we source</h2>
      <p class="text-white/70 leading-relaxed md:leading-loose break-words">
        Our procurement office sources private-label consumer products from
        manufacturers in China and Southeast Asia.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8">
      <article
        class="flex flex-col space-y-3 rounded-xl border border-gold-dim/40 bg-gold/5 p-5 md:p-8"
      >
        <h3 class="text-lg font-bold text-gold md:text-2xl">Food</h3>
        <p class="leading-relaxed md:leading-loose text-white/80 break-words">
          Private-label shelf-stable dried goods.
        </p>
        <p class="leading-relaxed md:leading-loose text-white/80 break-words">
          We are developing a private-label high-protein instant noodle for the
          US market, in sachet and cup formats.
        </p>
        <p class="leading-relaxed md:leading-loose text-white/80 break-words">
          Sauces and seasonings are planned for later.
        </p>
      </article>

      <article
        class="flex flex-col space-y-3 rounded-xl border border-gold-dim/40 bg-gold/5 p-5 md:p-8"
      >
        <h3 class="text-lg font-bold text-gold md:text-2xl">
          Collector goods
        </h3>
        <p class="leading-relaxed md:leading-loose text-white/80 break-words">
          Trading-card accessories and collector items.
        </p>
      </article>
    </div>
  </section>
</template>
