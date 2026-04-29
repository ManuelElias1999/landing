<template>
  <div class="home">
    <Header />

    <main>
      <Hero />
      <PersonalizedServicesGrid />
      <ServiceLevels />
      <Section1 />
      <Section2 />
      <ProcessSection />
      <TeamExpertise />
      <TechnicalFAQ />
      <CallToAction />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/Header.vue'
import Hero from '@/components/Hero.vue'
import PersonalizedServicesGrid from '@/components/PersonalizedServicesGrid.vue'
import ServiceLevels from '@/components/ServiceLevels.vue'
import Section1 from '@/components/Section1.vue'
import Section2 from '@/components/Section2.vue'
import ProcessSection from '@/components/ProcessSection.vue'
import TeamExpertise from '@/components/TeamExpertise.vue'
import TechnicalFAQ from '@/components/TechnicalFAQ.vue'
import Footer from '@/components/Footer.vue'
</script>

<style scoped>
.home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>