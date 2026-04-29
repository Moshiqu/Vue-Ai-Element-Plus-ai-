<template>
    <div class="container">
        <div class="title">
            <div class="title-text">
                <h2>注册</h2>
                <p>创建您的账号，开始使用</p>
            </div>
        </div>
        <div class="form-container">
            <el-form :model="formData" :rules="rules" ref="submitFormRef" label-width="120px" label-position="top">
                <el-form-item label="用户名" prop="username">
                    <el-input v-model="formData.username" placeholder="请输入用户名" size="large" />
                </el-form-item>
                <el-form-item label="邮箱" prop="email">
                    <el-input v-model="formData.email" placeholder="请输入邮箱" size="large" />
                </el-form-item>
                <el-form-item label="昵称" prop="nickname">
                    <el-input v-model="formData.nickname" placeholder="请输入昵称(可选)" size="large" />
                </el-form-item>
                <el-form-item label="手机号" prop="phone">
                    <el-input v-model="formData.phone" placeholder="请输入手机号(可选)" size="large" />
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input v-model="formData.password" placeholder="请输入密码" size="large" type="password"
                        show-password />
                </el-form-item>
                <el-form-item label="确认密码" prop="confirmPassword">
                    <el-input v-model="formData.confirmPassword" placeholder="请确认密码" size="large" type="password"
                        show-password />
                </el-form-item>
                <el-form-item>
                    <el-button class="btn" type="primary" @click="submitForm(submitFormRef)" size="large">注册</el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>

</template>

<script setup lang="ts">
import { ElMessage, type FormInstance } from 'element-plus'
import { ref, reactive } from 'vue'
import { register } from '@/api/frontend'
import { RegisterRequest } from '@/types/frontend'
import { useRouter } from 'vue-router'

const formData = ref<RegisterRequest>({
    username: '',
    email: '',
    nickname: '',
    phone: '',
    password: '',
    confirmPassword: "",
    gender: 1,// 1 男 2 女
    userType: 1,// 1 用户 2 管理员
})

const rules = reactive({
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 6, max: 12, message: '用户名长度必须在6到12个字符之间', trigger: 'blur' }
    ],
    email: [
        { required: true, message: '请输入邮箱', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' }
    ],
    confirmPassword: [{ required: true, message: '请确认密码', trigger: 'blur' }]
})

const router = useRouter()

const submitFormRef = ref<FormInstance>()
const submitForm = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    const isValid = await formEl.validate()
    if (!isValid) return
    const res = await register(formData.value)
    if(res?.code === '200'){
        ElMessage.success(res?.msg || '注册成功')
        router.push('/auth/login')
    }
}
</script>


<style lang="scss" scoped>
.container {
    width: 384px;

    .flex-box {
        display: flex;
        align-items: center;
    }

    .title {
        .title-text {
            text-align: center;

            h2 {
                font-size: 36px;
                margin-bottom: 10px;
            }

            p {
                font-size: 18px;
                color: #6b7280;
            }
        }
    }

    .form-container {
        margin-top: 30px;

        .btn {
            margin-top: 40px;
            width: 100%;
        }

        .footer {
            padding: 30px;
            text-align: center;
        }
    }
}
</style>
