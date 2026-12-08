<script setup>
import { useI18n } from 'vue-i18n';
import SectionBlock from '../components/SectionBlock.vue';

const { t } = useI18n();

</script>

<template>
    <div>
        <SectionBlock
        id="our-services"
        :title="t('ourServiceTitle')"
        :description="t('ourServiceDesc')"
        />
    </div>
</template>
