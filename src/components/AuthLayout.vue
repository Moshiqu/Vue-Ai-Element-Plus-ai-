<template>
  <div class="auth-layout">
    <div class="left-section">
      <div class="content">
        <h2 class="title">心理AI助手</h2>
        <p class="desc">登录或注册以开始使用</p>
        <div class="robots">
          <el-image
            :src="logoUrl"
            alt="logo"
            style="width: 90px; height: 90px"
          />
        </div>
      </div>
    </div>
    <div class="right-section">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup lang="ts">
const logoUrl = new URL('/src/assets/images/robots.svg', import.meta.url).href;
</script>

<style scoped lang="scss">
.auth-layout {
  height: 100vh;
  display: flex;

  .left-section {
    height: 100%;
    width: 50%;
    background-color: #568e7f;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: #fff;

    .content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      .title {
        font-size: 38px;
        font-weight: bold;
        margin-bottom: 20px;
      }
      .desc {
        font-size: 24px;
        font-weight: bold;
        margin-bottom: 40px;
        color: #ddf2ea;
      }
      .robots {
        border-radius: 50%;
        border: 2px solid #fff;
        width: 160px;
        height: 160px;
        display: flex;
        justify-content: center;
        align-items: center;
        box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
        background-color: #699c8f;
      }
    }
  }
  .right-section{
    height: 100%;
    width: 50%;
    background-color: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
