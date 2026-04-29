<template>
  <div class="backend-layout">
    <el-container class="mainContainer">
      <Sidebar />
      <el-container>
        <el-header style="padding: 0;">
          <Navbar />
        </el-header>
        <el-main>
          <router-view class="main-container"></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import Sidebar from './Sidebar.vue';
import Navbar from './Navbar.vue';
</script>

<style scoped lang="scss">
.backend-layout {
  height: 100vh;

  .mainContainer {
    height: 100%;
    .main-container{
        padding: 20px;
        background-color: #fff;
        border-radius: 10px;
        min-height: calc(100% - 64px);
    }
  }
}
</style>
