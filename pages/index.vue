<script setup lang="ts">
import HomeHeroSection from "~/components/HomeHeroSection.vue";
import HomeSourcing from "~/components/HomeSourcing.vue";
import HomeWhere from "~/components/HomeWhere.vue";
import HomePrinciples from "~/components/HomePrinciples.vue";
import HomeManufacturers from "~/components/HomeManufacturers.vue";
import HomeContact from "~/components/HomeContact.vue";
import LayoutFooter from "~/components/LayoutFooter.vue";
import LayoutHeader from "~/components/LayoutHeader.vue";

useSeoMeta({
  title: "VX Global Procurement Office | Private-Label Sourcing",
  description:
    "VX Global Pte Ltd is a Singapore procurement office sourcing private-label consumer products from manufacturers in China and Southeast Asia.",
  ogTitle: "VX Global Procurement Office",
  ogDescription:
    "Singapore buyer. Factory-direct. Samples first. Private-label consumer products sourced from manufacturers in China and Southeast Asia.",
  ogType: "website",
});
</script>

<template>
  <main class="noise">
    <div class="relative flex flex-col overflow-x-hidden">
      <div class="relative flex-1 flex flex-col space-y-8 bg-spiral-and-block">
        <LayoutHeader />
        <HomeHeroSection className="z-10" />
        <HomeSourcing />
      </div>
      <div class="flex flex-col space-y-16 py-16">
        <HomeWhere />
        <HomePrinciples />
        <HomeManufacturers />
        <HomeContact />
      </div>
      <LayoutFooter />
    </div>
  </main>
</template>
