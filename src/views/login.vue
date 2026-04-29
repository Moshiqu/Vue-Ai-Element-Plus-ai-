<template>
  <div class="login">
    <div class="back_btn">
      <el-icon><back /></el-icon>
      <span>返回首页</span>
    </div>
    <div class="login_title">
      <div class="main_title">登录您的账户</div>
      <div class="sub_title">请输入您的用户名和密码</div>
    </div>
    <el-form
      :model="formData"
      :rules="rules"
      ref="formRef"
      label-position="top"
    >
      <el-form-item label="用户名" prop="username" size="large">
        <el-input v-model="formData.username" placeholder="请输入用户名" />
      </el-form-item>
      <el-form-item label="密码" prop="password" size="large">
        <el-input
          v-model="formData.password"
          placeholder="请输入密码"
          type="password"
        />
      </el-form-item>
    </el-form>

    <el-button
      type="primary"
      size="large"
      style="margin-top: 30px"
      @click="handleLogin(formRef)"
      >登录账户</el-button
    >
    <div class="tips">
      还没有账号？<el-link
        type="primary"
        size="medium"
        style="margin-left: 10px"
        @click="router.push('/auth/register')"
        >去注册</el-link
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElMessage, type FormInstance, type FormRules } from 'element-plus';
import { login } from '@/api/admin';
import { LoginResponse } from '@/types/admin.d.ts';
import { useRouter } from 'vue-router';

const formData = ref({
  username: '',
  password: '',
});

const rules = ref<FormRules>({
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
});

const formRef = ref<FormInstance>();

const router = useRouter();
const handleLogin = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid) => {
    if (valid) {
      login(formData.value).then((res: LoginResponse) => {
        console.log(res);
        if (!res.token) {
          return ElMessage.error('登录失败');
        } else {
          localStorage.setItem('token', res.token);
          localStorage.setItem('userInfo', JSON.stringify(res.userInfo));
          ElMessage.success('登录成功');

          // 根据用户角色判断跳转页面
          if (res.userInfo.userType === 2) {
            // 后台
            router.push('/back/dashboard');
          } else {
            // 前台
            router.push('/');
          }
        }
      });
    } else {
      console.log('error submit!');
    }
  });
};
</script>

<style scoped lang="scss">
.login {
  height: 100%;
  width: 360px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  .back_btn {
    margin-bottom: 40px;
    color: #333;
    cursor: pointer;
  }

  .login_title {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 30px;

    .main_title {
      margin-bottom: 10px;
      font-size: 36px;
      font-weight: bold;
      color: #333;
    }

    .sub_title {
      color: #666;
    }
  }

  .tips {
    margin-top: 30px;
    text-align: center;
  }
}
</style>
