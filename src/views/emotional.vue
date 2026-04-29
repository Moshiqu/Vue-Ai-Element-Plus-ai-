<template>
    <div>
        <PageHead title="情绪日志" />

        <TableSearch :formItem="formItem" @search="handleSearch" />

        <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="id" label="ID" width="50" />
            <el-table-column label="会话ID" width="150">
                <template #default="scope">
                    <el-avatar>
                        {{ scope.row.nickname }}
                    </el-avatar>
                </template>
            </el-table-column>
            <el-table-column prop="diaryDate" label="记录日期" width="200" />
            <el-table-column prop="stressLevel" label="情绪评分" width="300">
                <template #default="scope">
                    <el-rate v-model="scope.row.moodScore" :max="10" disabled />
                </template>
            </el-table-column>
            <el-table-column label="生活指标" width="200">
                <template #default="scope">
                    <div>
                        <p>睡眠:{{ scope.row.sleepQuality }} / 5</p>
                        <p>压力:{{ scope.row.stressLevel }} / 5</p>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="emotionTriggers" label="情绪处罚因素" />
            <el-table-column prop="diaryContent" label="日记内容" />
            <el-table-column prop="createTime" label="操作" width="200">
                <template #default="scope">
                    <el-button type="primary" size="small" text @click="handleDialog(scope.row)">详情</el-button>
                    <el-button type="danger" size="small" text @click="handleDelete(scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>

        <el-pagination style="margin-top: 25px" :total="pagination.total" :pageSize="pagination.size"
            layout="prev, pager, next" @change="handleChange" />

        <el-dialog title="情绪日记详情" v-model="dialogVisible" width="50%" @close="dialogVisible = false"
            :close-on-click-modal="false">
            <el-descriptions :column="2" :data="currentDetail" title="用户信息" border v-if="currentDetail">
                <el-descriptions-item label="用户名">{{ currentDetail.username }}</el-descriptions-item>
                <el-descriptions-item label="昵称">{{ currentDetail.nickname }}</el-descriptions-item>
                <el-descriptions-item label="用户ID">{{ currentDetail.userId }}</el-descriptions-item>
                <el-descriptions-item label="记录日期">{{ currentDetail.diaryDate }}</el-descriptions-item>
            </el-descriptions>
            <el-descriptions :column="2" :data="currentDetail" title="情绪状态" border>
                <el-descriptions-item label="情绪评分" width="300">
                    <el-rate v-model="currentDetail.moodScore" :max="10" disabled show-score score-template="{value}" />
                </el-descriptions-item>
                <el-descriptions-item label="主要情绪">
                    <el-tag type="info">
                        {{ currentDetail.dominantEmotion }}
                    </el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="睡眠质量">{{ currentDetail.sleepQuality }}/5</el-descriptions-item>
                <el-descriptions-item label="压力水平">{{ currentDetail.stressLevel }}/5</el-descriptions-item>
            </el-descriptions>
            <el-descriptions :column="1" :data="currentDetail" title="日记内容" border>
                <el-descriptions-item label="情绪触发因素">
                    {{ currentDetail.emotionTriggers }}
                </el-descriptions-item>
                <el-descriptions-item label="日记内容">
                    {{ currentDetail.diaryContent }}
                </el-descriptions-item>
            </el-descriptions>
            <template v-if="Object.keys(aiEmotionAnalysis).length > 0">
                <el-descriptions :column="2" :data="aiEmotionAnalysis" title="AI情绪分析结果" border>
                    <el-descriptions-item label="主要情绪">
                        <el-tag type="info">
                            {{ aiEmotionAnalysis.label }}
                        </el-tag>
                    </el-descriptions-item>
                    <el-descriptions-item label="情绪强度">
                        <el-progress :percentage="aiEmotionAnalysis.emotionScore" :stroke-width="8" />
                    </el-descriptions-item>
                    <el-descriptions-item label="风险等级">
                        <el-tag type="success">
                            {{ aiEmotionAnalysis.riskLevel }}
                        </el-tag>
                    </el-descriptions-item>
                    <el-descriptions-item label="情绪性质">
                        <el-tag :type="aiEmotionAnalysis.isNegative ? 'danger' : 'success'">
                            {{ aiEmotionAnalysis.isNegative ? '负面情绪' : '正面情绪' }}
                        </el-tag>
                    </el-descriptions-item>
                </el-descriptions>
                <div class="suggestion_box">
                    <div class="suggestion_header">
                        专业建议
                    </div>
                    <div class="suggestion_content">
                        {{ aiEmotionAnalysis.suggestion || '暂无建议' }}
                    </div>
                </div>
                <div class="suggestion_box">
                    <div class="suggestion_header">
                        风险描述
                    </div>
                    <div class="suggestion_content">
                        {{ aiEmotionAnalysis.riskDescription || '无风险描述' }}
                    </div>
                </div>
                <div class="suggestion_box">
                    <div class="suggestion_header">
                        改善建议
                    </div>
                    <div class="suggestion_content">
                        <ul>
                            <li v-for="(item, index) in aiEmotionAnalysis.improvementSuggestions" :key="index">
                                {{ item }}
                            </li>
                        </ul>
                    </div>
                </div>
            </template>
            <el-descriptions :column="2" :data="currentDetail" title="时间信息" border>
                <el-descriptions-item label="创建时间">
                    {{ currentDetail.createdAt }}
                </el-descriptions-item>
                <el-descriptions-item label="更新时间">
                    {{ currentDetail.updatedAt }}
                </el-descriptions-item>
            </el-descriptions>

            <template #footer>
                <el-button type="primary" @click="dialogVisible = false">关闭</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { deleteEmotionalDiary, getEmotionalDiaryList } from '@/api/admin';
import PageHead from '@/components/PageHead.vue'
import TableSearch from '@/components/TableSearch.vue'
import { EmotionalDiaryPageItem } from '@/types/admin';
import { ElMessage, ElMessageBox } from 'element-plus';
import { computed, onMounted, reactive, ref } from 'vue';

const formItem = reactive([
    {
        comp: 'input',
        prop: 'userId',
        label: '用户ID',
        placeholder: '请输入用户ID',
    },
    {
        comp: 'select',
        prop: 'moodScoreRange',
        label: '情绪分数范围',
        placeholder: '请选择情绪分数范围',
        options: [
            {
                label: '低分(1-3)',
                value: '1-3',
            },
            {
                label: '中分(4-6)',
                value: '4-6',
            },
            {
                label: '高分(7-10)',
                value: '7-10',
            },
        ],
    },
]);

const pagination = reactive({
    total: 0,
    size: 30,
    currentPage: 1,
});

const tableData = ref<EmotionalDiaryPageItem[]>([]);

const handleSearch = async (formData: any = {}) => {
    const params = {
        ...pagination,
        ...formData,
    }

    if (params.moodScoreRange) {
        const minMoodScore = Number(params.moodScoreRange.split('-')[0]);
        const maxMoodScore = Number(params.moodScoreRange.split('-')[1]);
        params.minMoodScore = minMoodScore;
        params.maxMoodScore = maxMoodScore;
        delete params.moodScoreRange;
    }


    const res = await getEmotionalDiaryList(params);
    console.log(res);
    pagination.total = res.total;
    tableData.value = res.records;
}

const handleChange = (val: number) => {
    pagination.currentPage = val;
    handleSearch();
}

onMounted(() => {
    handleSearch();
})

const dialogVisible = ref(false);

const currentDetail = ref<EmotionalDiaryPageItem>({} as EmotionalDiaryPageItem);

const aiEmotionAnalysis = computed(() => {
    try {
        if (currentDetail.value?.aiEmotionAnalysis) {
            console.log(currentDetail.value.aiEmotionAnalysis);
            return JSON.parse(currentDetail.value.aiEmotionAnalysis)
        } else {
            return {}
        }
    } catch (error) {
        console.log(error);
        return {}
    }
})



const handleDialog = (row: EmotionalDiaryPageItem) => {
    dialogVisible.value = true;
    currentDetail.value = row;
}

const handleDelete = async (row: EmotionalDiaryPageItem) => {
    ElMessageBox.confirm(
        `确认删除”${row.diaryContent}“吗？`,
        '删除确认',
        {
            confirmButtonText: '确认',
            cancelButtonText: '取消',
            type: 'warning',
        }
    ).then(async () => {
        const { message } = await deleteEmotionalDiary(String(row.id.toString()));
        ElMessage({
            type: 'success',
            message: message,
        })
        handleSearch();
    })
}
</script>

<style scoped lang="scss">
.el-descriptions {
    margin-bottom: 20px;

    &:last-child {
        margin-bottom: 0;
    }
}

.suggestion_box {
    width: 100%;
    background-color: #f7faf9;
    padding: 10px;
    margin-bottom: 20px;

    &:last-child {
        margin-bottom: 0;
    }

    .suggestion_header {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 10px;
    }

    .suggestion_content {
        font-size: 14px;
        background: #fff;
        padding: 10px;
        border-radius: 5px;
    }
}
</style>
