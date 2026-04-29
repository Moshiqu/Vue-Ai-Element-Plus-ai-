<template>
    <div>
        <PageHead title="咨询记录" />

        <el-table :data="tableData" style="width: 100%;height: calc(100vh - 300px)">
            <el-table-column prop="userNickname" label="会话ID" width="200">
                <template #default="scope">
                    <el-avatar>
                        {{ scope.row.userNickname }}
                    </el-avatar>
                </template>
            </el-table-column>
            <el-table-column prop="sessionTitle" label="情绪日志">
                <template #default="scope">
                    <div class="session-title">
                        {{ scope.row.sessionTitle }}
                    </div>
                    <div class="session-preview">
                        {{ scope.row.lastMessageContent }}
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="messageCount" label="消息数" width="100" />
            <el-table-column prop="lastMessageTime" label="时间" width="200" />
            <el-table-column prop="lastMessageTime" label="操作" width="100">
                <template #default="scope">
                    <el-button text type="primary" size="small" @click="viewSessionDetail(scope.row)">详情</el-button>
                </template>
            </el-table-column>
        </el-table>

        <el-pagination style="margin-top: 25px" :total="pagination.total" :pageSize="pagination.size"
            layout="prev, pager, next" @change="handleChange" />

        <el-dialog title="咨询会话详情" v-model="dialogVisible" width="70%" @close="dialogVisible = false"
            :close-on-click-modal="false">
            <div class="session-detail">
                <div class="detail-header">
                    <div class="detail-row">
                        <div class="detail-label">用户:</div>
                        <div class="detail-value">{{ sessionDetail.userNickname }}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">开始时间:</div>
                        <div class="detail-value">{{ sessionDetail.startedAt }}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">消息数:</div>
                        <div class="detail-value">{{ sessionDetail.messageCount }}</div>
                    </div>
                </div>
                <div class="container-header">对话记录</div>
                <div class="message-container" v-loading="dialogLoading">
                    <div class="message-row" v-for="item in messageList" :key="item.id"
                        :style="{ backgroundColor: item.senderType === 1 ? '#e9f4fa' : '#f0faee' }">
                        <div class="message-header">
                            <div class="header-user">{{ item.senderTypeDesc }}</div>
                            <div class="header-time">{{ item.createdAt }}</div>
                        </div>
                        <div class="message-content">
                            {{ item.contentPreview }}
                        </div>
                    </div>
                </div>
            </div>
            <template #footer>
                <el-button @click="dialogVisible = false">关闭</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { getConsultationsDetail, getConsultationsList } from '@/api/admin';
import PageHead from '@/components/PageHead.vue';
import { ConsultationsMessageItem, ConsultationsPageItem } from '@/types/admin';
import { onMounted, reactive, ref } from 'vue';

onMounted(() => {
    search();
});

const pagination = reactive({
    total: 0,
    size: 30,
    currentPage: 1,
});
const tableData = ref<ConsultationsPageItem[]>([]);

const search = async () => {
    const res = await getConsultationsList({
        currentPage: pagination.currentPage.toString(),
        size: pagination.size.toString(),
    });

    tableData.value = res.records;
    pagination.total = res.total;
    pagination.currentPage = res.current;
    pagination.size = res.size;

}

const handleChange = (val: number) => {
    pagination.currentPage = val;
    search();
}

const sessionDetail = ref<ConsultationsPageItem>({} as ConsultationsPageItem);

const messageList = ref<ConsultationsMessageItem[]>([]);

const dialogLoading = ref(false);

const viewSessionDetail = async (row: ConsultationsPageItem) => {
    dialogLoading.value = true;
    messageList.value = [];
    dialogVisible.value = true;

    sessionDetail.value = row;
    const res = await getConsultationsDetail(row.id.toString());
    dialogLoading.value = false;
    messageList.value = res;
}

const dialogVisible = ref(false);

</script>

<style scoped lang="scss">
.session-title {
    font-size: 16px;
    font-weight: bold;
}

.session-preview {
    font-size: 14px;
    color: #666;
}

.session-detail {
    .detail-header {
        padding: 20px;
        background-color: #f5f5f5;
        width: 100%;
        margin-bottom: 20px;

        .detail-row {
            display: flex;
            align-items: center;
            margin-bottom: 10px;

            &:last-child {
                margin-bottom: 0;
            }

            .detail-label {
                font-weight: bold;
                margin-right: 10px;
                width: 80px;
            }

            .detail-value {
                flex: 1;
            }
        }
    }

    .container-header {
        font-size: 16px;
        font-weight: bold;
    }

    .message-container {
        border: 1px solid #e4e7ed;
        border-radius: 5px;
        padding: 16px;
        margin-top: 20px;
        max-height: 700px;
        overflow-y: auto;

        .message-row {
            margin-bottom: 10px;
            padding: 10px;
            border-radius: 10px;

            &:last-child {
                margin-bottom: 0;
            }

            .message-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 10px;

                .header-user {
                    font-weight: bold;
                }

                .header-time {
                    color: #999;
                }
            }
        }

    }
}
</style>
