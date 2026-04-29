<template>
  <el-aside :width="isCollapse ? '64px' : '264px'">
    <el-menu
      default-active="2"
      class="menu-style"
      :collapse="isCollapse"
      :collapse-transition="false"
    >
      <div class="brand">
        <el-image
          :src="logoUrl"
          alt="logo"
          style="width: 50px; height: 50px; margin-right: 10px"
        />
        <div class="info-card" v-show="!isCollapse">
          <h1 class="brand-title">心理健康助手</h1>
          <p class="brand-desc">管理后台</p>
        </div>
      </div>
      <el-menu-item
        v-for="item in router.options.routes[0].children"
        :index="item.path"
        :key="item.path"
        @click="handleClick"
      >
        <el-icon><component :is="item.meta?.icon" /> </el-icon>
        <span>{{ item.meta?.title }}</span>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script setup lang="ts">
import type { MenuItemRegistered } from 'element-plus';
import { useRouter } from 'vue-router';
import { useAdminStore } from '@/stores/admin.ts';
import { computed } from 'vue';

const router = useRouter();

const logoUrl = new URL('/src/assets/images/logo.svg', import.meta.url).href;

const handleClick = (item: MenuItemRegistered) => {
  const currentRoute = router.options.routes[0];
  const routerToPath = `${currentRoute.path}/${item.index}`;
  if (routerToPath === router.currentRoute.value.fullPath) return;
  router.push(routerToPath);
};

const adminStore = useAdminStore();

const isCollapse = computed(() => adminStore.isCollapse);
</script>

<style scoped lang="scss">
.menu-style {
  height: 100%;
  .brand {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 7px 10px;
    background-color: #fff;
    border-bottom: 1px solid #e4e7ed;

    .info-card {
      .brand-title {
        font-size: 20px;
        font-weight: bold;
        margin-bottom: 5px;
        color: #1f2937;
      }
      .brand-desc {
        font-size: 14px;
        color: #6b7280;
      }
    }
  }
}
</style>
