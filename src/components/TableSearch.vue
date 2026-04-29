<template>
  <el-form :model="formData" ref="ruleFormRef">
    <el-row :gutter="24">
      <template v-for="item in formItemAttrs" :key="item.prop">
        <el-col v-bind="item.col">
          <el-form-item :label="item.label" :prop="item.prop">
            <component
              :is="isComp(item.comp)"
              v-model="formData[item.prop]"
              :placeholder="item.placeholder"
            >
              <template v-if="item.comp === 'select'">
                <el-option
                  v-for="option in item.options"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                /> </template
            ></component>
          </el-form-item>
        </el-col>
      </template>
    </el-row>
    <el-row>
      <el-button type="primary" @click="handleSearch">查询</el-button>
      <el-button @click="resetForm(ruleFormRef)">重置</el-button>
    </el-row>
  </el-form>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { FormInstance } from 'element-plus';

const props = defineProps({
  formItem: {
    type: Array,
    default: () => [],
  },
});

const formItemAttrs = computed(() => {
  const { formItem } = props;
  formItem.forEach((item) => {
    item.col = { xs: 24, sm: 12, md: 8, lg: 6, xl: 6 };
  });
  return formItem;
});

const emit = defineEmits(['search', 'reset']);

const formData = ref({});

const isComp = (comp: string) => {
  return {
    input: 'ElInput',
    select: 'ElSelect',
  }[comp];
};

const handleSearch = () => {
  emit('search', formData.value);
};

const ruleFormRef = ref<FormInstance>();

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  emit('search', formData.value);
};
</script>
