<script setup>
import { useI18n } from 'vue-i18n';
import SectionBlock from '../components/shared/SectionBlock.vue';
import SolutionShowcase from '../components/solutions/SolutionShowcase.vue';
import ReadyCard from '../components/shared/ReadyCard.vue';

const { t } = useI18n();
</script>

<template>
  <div>
    <SectionBlock
      id="our-services"
      :title="t('ourServiceTitle')"
      :description="t('ourServiceDesc')"
    >
      <SolutionShowcase />
    </SectionBlock>

    <ReadyCard />
  </div>
</template>
