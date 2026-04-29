<template>
    <div class="frontend-layout">
        <div class="navbar-container">
            <div class="brand-section">
                <el-image :src="logoUrl" style="width: 50px;height: 50px;" />
                <h1 class="brand-name">心理健康AI Vue</h1>
            </div>
            <div class="nav-section">
                <RouterLink to="/" class="nav-link">首页</RouterLink>
                <RouterLink to="/consultation" class="nav-link" v-if="isLoginIn">AI咨询</RouterLink>
                <RouterLink to="/emotion-diary" class="nav-link" v-if="isLoginIn">情绪日记</RouterLink>
                <RouterLink to="/knowledge" class="nav-link">知识库</RouterLink>
                <el-button class="logout-btn" v-if="isLoginIn" @click="handleLogout">退出登录</el-button>
                <template v-else>
                    <RouterLink to="/auth/login" class="nav-link">登录</RouterLink>
                    <RouterLink to="/auth/register" class="nav-link">
                        <el-button type="primary">注册</el-button>
                    </RouterLink>
                </template>
            </div>
        </div>
        <div class="content-container">
            <RouterView />
        </div>
        <div class="footer-container">
            <p class="footer-bottom">
                &copy; 2026 心理健康AI Vue. All rights reserved.
            </p>
        </div>
    </div>

</template>

<script setup lang="ts">
import { logout } from '@/api/admin';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { computed } from 'vue';

const logoUrl = new URL('/src/assets/images/logo.svg', import.meta.url).href;

const isLoginIn = computed(() => {
    return localStorage.getItem('token') !== null;
})

const router = useRouter();

const handleLogout = async () => {
    await logout();
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    ElMessage.success('退出登录成功');
    router.push('/auth/login');

}

</script>


<style scoped lang="scss">
.frontend-layout {
    background-color: #fff;
    height: 100%;



    .navbar-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .brand-section {
            display: flex;
            align-items: center;

            .brand-name {
                margin-left: 10px;
                font-size: 24px;
                font-weight: 600;
                color: #333;
            }
        }

        .nav-section {
            display: flex;
            align-items: center;
            gap: 40px;

            .nav-link {
                color: #4b5563;
                font-size: 16px;
                font-weight: 500;

                &:hover {
                    color: #4A90E2;
                }
            }
        }
    }

    .content-container {
        height: calc(100% - 70px - 51px);
        overflow-y: auto;
    }

    .footer-container {
        background: #1f2937;
        color: white;
        padding: 15px 0;
        margin-top: auto;

        .footer-bottom {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 10px;
            text-align: center;
        }
    }
}
</style>
