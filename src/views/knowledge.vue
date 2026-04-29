<template>
    <div>
        <PageHead title="知识文章">
            <template #buttons>
                <el-button type="primary" @click="operationId = '', dialogVisible = true">新增</el-button>
            </template>
        </PageHead>

        <TableSearch :formItem="formItem" @search="handleSearch" />

        <el-table :data="tableData" style="width: 100%; margin-top: 25px;height: calc(100vh - 400px)">
            <el-table-column prop="title" label="文章标题" fixed="left" width="450">
                <template #default="scope">
                    <div style="display: flex; align-items: center">
                        <el-icon>
                            <Timer />
                        </el-icon>
                        <span>{{ scope.row.title }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="分类">
                <template #default="scope">
                    <div style="display: flex; align-items: center">
                        <el-icon>
                            <Timer />
                        </el-icon>
                        <span>{{ categoryMap[scope.row.categoryId] || '未知' }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="authorName" label="作者" />
            <el-table-column prop="readCount" label="阅读量" />
            <el-table-column prop="updatedAt" label="发布时间" width="300" />
            <el-table-column label="操作" width="240" fixed="right">
                <template #default="scope">
                    <el-button text type="primary" size="small" @click="handleEdit(scope.row)">编辑</el-button>
                    <el-button text type="success" size="small" v-if="[0, 2].includes(scope.row.status)"
                        @click="handlePublish(scope.row, 1)">发布</el-button>
                    <el-button text type="danger" size="small" v-if="[1].includes(scope.row.status)"
                        @click="handlePublish(scope.row, 2)">下线</el-button>
                    <el-button text type="danger" size="small" @click="handleDelete(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>

        <el-pagination style="margin-top: 25px" :total="pagination.total" :pageSize="pagination.size"
            layout="prev, pager, next" @change="handleChange" />

        <ArticleDialog v-model:modelValue="dialogVisible" :categories="categories" :articleId="operationId"
            @success="handleSuccess" />
    </div>
</template>

<script setup lang="ts">
import PageHead from '@/components/PageHead.vue';
import TableSearch from '@/components/TableSearch.vue';
import { deleteArticle, getCategoryTree, publishArticle } from '@/api/admin';
import { onMounted, reactive, ref } from 'vue';
import type {
    ArticlePageItem,
    ArticlePageResponse,
    CategoryTree,
} from '../types/admin';
import { getKnowledgeList } from '../api/admin';
import ArticleDialog from '@/components/ArticleDialog.vue';
import { ElMessage, ElMessageBox } from 'element-plus';

const formItem = reactive([
    {
        comp: 'input',
        prop: 'title',
        label: '文章标题',
        placeholder: '请输入文章标题',
    },
    {
        comp: 'select',
        prop: 'categoryId',
        label: '分类',
        placeholder: '请选择分类',
        options: [
            {
                label: '心理健康基础',
                value: '1',
            },
            {
                label: '情绪管理',
                value: '2',
            },
        ],
    },
    {
        comp: 'select',
        prop: 'status',
        label: '状态',
        placeholder: '请选择状态',
        options: [
            {
                label: '草稿',
                value: '0',
            },
            {
                label: '已发布',
                value: '1',
            },
            {
                label: '已下线',
                value: '2',
            },
        ],
    },
]);

const categoryMap = reactive<Record<string, string>>({});

const categories = ref<{ label: string; value: string }[]>([]);

onMounted(() => {
    getCategoryTree().then((res: CategoryTree) => {
        categories.value = res.map((item) => {
            categoryMap[item.id.toString()] = item.categoryName;
            return {
                label: item.categoryName,
                value: item.id.toString(),
            };
        });
        formItem[1].options = categories.value;
    });
    handleSearch();
});

const pagination = reactive({
    total: 0,
    size: 30,
    currentPage: 1,
});

const tableData = ref<ArticlePageItem[]>([]);

const handleSearch = async (formData: any = {}) => {
    const params = {
        ...pagination,
        ...formData,
    };


    delete params.total
    const { records, total }: ArticlePageResponse =
        await getKnowledgeList(params);
    tableData.value = records;
    pagination.total = total;
};

const handleChange = (val: number) => {
    pagination.currentPage = val;
    handleSearch();
};

const dialogVisible = ref(false);

const handleSuccess = () => {
    handleSearch();
};

const handleEdit = (row: ArticlePageItem) => {
    operationId.value = row.id;
    dialogVisible.value = true;
};

const operationId = ref('');

const handlePublish = async (row: ArticlePageItem, status: 1 | 2) => {
    ElMessageBox.confirm(
        `确认${status === 1 ? '发布' : '下线'}文章吗？`,
        '提示',
        {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }
    )
        .then(async () => {
            const { msg } = await publishArticle(row.id, status);
            ElMessage({
                type: 'success',
                message: msg,
            })
            handleSearch();
        })
}

const handleDelete = async (row: ArticlePageItem) => {
    ElMessageBox.confirm(
        `确认删除文章${row.title}吗？`,
        '提示',
        {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }
    )
        .then(async () => {
            const { msg } = await deleteArticle(row.id);
            ElMessage({
                type: 'success',
                message: msg,
            })
            handleSearch();
        })
}
</script>
