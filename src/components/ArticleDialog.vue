<template>
    <el-dialog :title="props.articleId ? '编辑文章' : '新增文章'" v-model="dialogVisible" width="50%" @close="handleClose"
        @open="handleOpen">
        <el-form :model="formData" :rules="rules" ref="formRef" label-width="120px">
            <el-form-item label="文章标题" prop="title">
                <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="200" show-word-limit clearable />
            </el-form-item>
            <el-form-item label="文章分类" prop="categoryId">
                <el-select v-model="formData.categoryId" placeholder="请选择文章分类">
                    <el-option v-for="item in categories" :label="item.label" :value="item.value" :key="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item label="文章摘要" prop="summary">
                <el-input v-model="formData.summary" placeholder="请输入文章摘要(可选)" maxlength="1000" show-word-limit
                    clearable :rows="4" type="textarea" />
            </el-form-item>
            <el-form-item label="标签" prop="tags">
                <el-select v-model="formData.tagArray" placeholder="请选择文章标签(逗号分隔)" multiple filterable allow-create
                    style="width: 100%">
                    <el-option v-for="item in commonTags" :label="item" :value="item" :key="item" />
                </el-select>
            </el-form-item>
            <el-form-item label="封面图片">
                <div class="cover_upload">
                    <el-upload class="avatar-uploader" :action="uploadUrl" :before-upload="beforeUpload"
                        :http-request="handleUploadRequest" accept="image/*" :show-file-list="false">
                        <div class="cover-placeholder" v-if="!imgUrl">点击上传封面</div>
                        <img v-else :src="imgUrl" alt="封面图片" class="cover-image" />
                    </el-upload>
                    <div v-if="imgUrl" class="cover-remove">
                        <el-button type="danger" @click="handleRemove">
                            移除封面
                        </el-button>
                    </div>
                </div>
            </el-form-item>
            <el-form-item label="文章内容" prop="content">
                <RichTextEditor v-model="formData.content" placeholder="请输入文章内容" :maxCharCount="5000" min-height="400px"
                    @change="handleContentChange" @created="handleCreated" />
            </el-form-item>
        </el-form>

        <div v-if="btnPreview">
            <h3>内容预览</h3>
            <h3 v-html="formData.content"></h3>
        </div>

        <template #footer>
            <el-button @click="btnPreview = !btnPreview">{{ btnPreview ? '关闭预览' : '预览效果' }}</el-button>
            <el-button @click="handleClose">取消</el-button>
            <el-button type="primary" @click="handleSubmit" :loading="loading">{{ props.articleId ? '更新文章' : '新增文章'
                }}</el-button>
        </template>
    </el-dialog>
</template>

<script setup lang="ts">
import { ElMessage, type UploadRequestOptions, type FormInstance } from 'element-plus';
import { computed, nextTick, reactive, ref } from 'vue';
import type { PropType } from 'vue';
import { getArticleDetail, updateArticle, uploadFile } from '@/api/admin';
import { fileBaseUrl } from '@/config/index';
import type { FileUploadResponse } from '../types/admin';
import RichTextEditor from './RichTextEditor.vue';
import type { IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor'
import { articleSubmit } from '@/api/admin';

interface CategoryOption {
    label: string;
    value: string;
}

const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false,
    },
    categories: {
        type: Array as PropType<CategoryOption[]>,
        default: () => [],
    },
    articleId: {
        type: String,
        default: '',
    },
});

const emit = defineEmits(['update:modelValue', 'success']);

const handleClose = () => {
    emit('update:modelValue');
};

const dialogVisible = computed({
    get: () => props.modelValue,
    set: (val) => emit('update:modelValue', val),
});

const commonTags = [
    '情绪管理',
    '焦虑',
    '抑郁',
    '压力',
    '睡眠',
    '冥想',
    '正念',
    '放松',
    '心理健康',
    '自我成长',
    '人际关系',
    '工作压力',
    '学习方法',
    '生活技巧',
];

const formData = reactive({
    title: '',
    content: '',
    coverImage: '',
    categoryId: '1',
    summary: '',
    tags: '',
    id: '',
    tagArray: [],
});

const rules = reactive({
    title: [
        { required: true, message: '请输入文章标题', trigger: 'blur' },
        {
            min: 2,
            max: 200,
            message: '文章标题长度必须在2到200个字符之间',
            trigger: 'blur',
        },
    ],
    categoryId: [
        { required: true, message: '请选择文章分类', trigger: 'change' },
    ],
    content: [
        { required: true, message: '请输入文章内容', trigger: 'blur' },
        {
            min: 2,
            max: 5000,
            message: '文章内容长度必须在2到5000个字符之间',
            trigger: 'blur',
        },
    ],
});

// 上传
const imgUrl = ref('');
const beforeUpload = (file: File) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
        ElMessage.error('请上传图片文件');
        return false;
    }
    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
        ElMessage.error('图片大小不能超过5MB');
        return false;
    }
    return true;
};

const handleUploadRequest = async ({ file }: UploadRequestOptions) => {
    // uuid
    const id = crypto.randomUUID();
    formData.id = id;
    const fileRes: FileUploadResponse = await uploadFile(file, {
        businessId: id,
    });
    imgUrl.value = fileBaseUrl + fileRes.filePath;
    formData.coverImage = fileRes.filePath;
};

const uploadUrl = '/back/article/upload';

const handleRemove = () => {
    imgUrl.value = '';
    formData.coverImage = '';
};


const handleContentChange = (data: { html: string; text: string }) => {
    console.log(data);
    formData.content = data.html;
};

const editorRef = ref<IDomEditor | undefined>(null)
const handleCreated = (editor: IDomEditor) => {
    editorRef.value = editor;
    if (formData.content && editorRef.value) { //编辑
        nextTick(() => {
            editorRef.value.setHtml(formData.content);
        })
    }
};

const btnPreview = ref(false)

const loading = ref(false);
const formRef = ref<FormInstance>();
const handleSubmit = async () => {
    const formValid = await formRef.value?.validate();
    if (!formValid) return
    const params = {
        ...formData,
        categoryId: Number(formData.categoryId),
        tags: formData.tagArray.join(','),
    }
    delete params.tagArray;
    loading.value = true;
    console.log(params,'===>params');

    const res = props.articleId ? await updateArticle(props.articleId, params) : await articleSubmit(params);
    ElMessage.success(res.msg || '提交成功');
    handleClose();
    loading.value = false;
    emit('success');
}

const handleOpen = async () => {
    if (props.articleId) {
        const res = await getArticleDetail(props.articleId);
        Object.assign(formData, res);
        formData.categoryId = String(formData.categoryId)
        formData.id = props.articleId;
        imgUrl.value = fileBaseUrl + res.coverImage;
    } else {
        // 先清空原有属性
        Object.keys(formData).forEach(key => {
            (formData as any)[key] = undefined
        })

        const newData = {
            title: '',
            content: '',
            coverImage: '',
            categoryId: '1',
            summary: '',
            tags: '',
            id: '',
            tagArray: [],
        }
        for (const key in newData) {
            (formData as any)[key] = newData[key]
        }

        imgUrl.value = '';

        formRef.value?.resetFields();
    }
}

</script>

<style scoped lang="scss">
.cover-placeholder {
    width: 200px;
    height: 120px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    color: #8b949e;
    background-color: #f6f8fa;
}

.cover-image {
    width: 200px;
    height: 120px;
    display: block;
}
</style>
