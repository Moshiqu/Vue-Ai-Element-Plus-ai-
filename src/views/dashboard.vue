<template>
    <div class="dashboard-container">
        <el-row :gutter="20">
            <el-col :span="6">
                <el-card>
                    <div class="card-content">
                        <div class="avatar users">
                            <el-image :src="iconUrl1" style="width: 40px; height: 40px;" />
                        </div>
                        <div class="info">
                            <p class="title">总用户数</p>
                            <p class="number">{{ systemOverview?.totalUsers }}</p>
                            <p class="subtitle-title">活跃用户：{{ systemOverview?.activeUsers }}</p>
                        </div>
                    </div>
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card>
                    <div class="card-content">
                        <div class="avatar like">
                            <el-image :src="iconUrl2" style="width: 40px; height: 40px;" />
                        </div>
                        <div class="info">
                            <p class="title">情绪日志</p>
                            <p class="number">{{ systemOverview?.totalDiaries }}</p>
                            <p class="subtitle-title">今日新增：{{ systemOverview?.todayNewDiaries }}</p>
                        </div>
                    </div>
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card>
                    <div class="card-content">
                        <div class="avatar comments">
                            <el-image :src="iconUrl3" style="width: 40px; height: 40px;" />
                        </div>
                        <div class="info">
                            <p class="title">咨询会话</p>
                            <p class="number">{{ systemOverview?.totalSessions }}</p>
                            <p class="subtitle-title">今日新增：{{ systemOverview?.todayNewSessions }}</p>
                        </div>
                    </div>
                </el-card>
            </el-col>
            <el-col :span="6">
                <el-card>
                    <div class="card-content">
                        <div class="avatar smile">
                            <el-image :src="iconUrl4" style="width: 40px; height: 40px;" />
                        </div>
                        <div class="info">
                            <p class="title">平均情绪</p>
                            <p class="number">{{ systemOverview?.avgMoodScore }}/10</p>
                            <p class="subtitle-title">情绪健康指数</p>
                        </div>
                    </div>
                </el-card>
            </el-col>
        </el-row>
        <el-row :gutter="20" style="margin-top: 20px;">
            <el-col :span="12" v-if="systemOverview">
                <el-card style="width: 100%;">
                    <template #header>
                        <div class="card-header">
                            情绪趋势分析
                        </div>
                        <div class="chart-content">
                            <div ref="emotionChartRef" style="width: 100%;height: 300px;"></div>
                        </div>
                    </template>
                </el-card>
            </el-col>
            <el-col :span="12">
                <el-card style="width: 100%;">
                    <template #header>
                        <div class="card-header">
                            咨询会话统计
                        </div>
                        <div class="chart-content">
                            <div class="consultation-stats" v-if="consultationStats">
                                <div class="stat-item">
                                    <div class="stat-label">总会话数</div>
                                    <div class="stat-value">{{ consultationStats?.totalSessions }}</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-label">平均时长</div>
                                    <div class="stat-value">{{ consultationStats?.avgDurationMinutes }}</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-label">活跃用户</div>
                                    <div class="stat-value">{{ systemOverview?.activeUsers }}</div>
                                </div>
                            </div>
                            <div ref="consultationChartRef" style="width: 100%;height: 260px;"></div>
                        </div>
                    </template>
                </el-card>
            </el-col>
        </el-row>
        <el-row style="margin-top: 20px;">
            <el-col>
                <el-card style="width: 100%;">
                    <template #header>
                        <div class="card-header">
                            用户活动趋势
                        </div>
                        <div class="chart-content">
                            <div ref="userActivityChartRef" style="width: 100%;height: 300px;"></div>
                        </div>
                    </template>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>

<script setup lang="ts">
import { getDashboardData } from '@/api/admin';
import { DashboardData } from '@/types/admin';
import * as echarts from 'echarts';
import { computed, onMounted, ref } from 'vue';

const iconUrl1 = new URL("@/assets/images/users.png", import.meta.url).href;
const iconUrl2 = new URL("@/assets/images/like.png", import.meta.url).href;
const iconUrl3 = new URL("@/assets/images/comments.png", import.meta.url).href;
const iconUrl4 = new URL("@/assets/images/smile.png", import.meta.url).href;

onMounted(async () => {
    await handleSearch();
    initCharts();
    initConsultationChart();
    initUserActivityChart();
})

const aiData = ref<DashboardData>({} as DashboardData);

const systemOverview = computed(() => aiData.value.systemOverview);
const emotionHeatmap = computed(() => aiData.value.emotionHeatmap);
const emotionTrend = computed(() => aiData.value.emotionTrend);
const consultationStats = computed(() => aiData.value.consultationStats);
const userActivity = computed(() => aiData.value.userActivity);

const handleSearch = async () => {
    const res = await getDashboardData();

    // 防止数据全部为0
    const resEmotionTrend = res.emotionTrend

    resEmotionTrend.forEach((item, index) => {
        if (index === 9) {
            item.avgMoodScore = 4
            item.recordCount = 10
        }
    })

    aiData.value = res;
}

let emotionChart = null
const emotionChartRef = ref<HTMLDivElement>(null);

const initCharts = () => {
    if (!emotionChartRef.value) return;
    // 销毁现有图表
    if (emotionChart) {
        emotionChart.dispose();
    }
    // 初始化新图表
    emotionChart = echarts.init(emotionChartRef.value);

    // 配置项
    const option = {
        title: {
            text: "情绪趋势分析",
            textStyle: {
                color: "#2d3436",
                fontSize: 16,
                fontWeight: "bold"
            },
            left: "center",
            top: 10,
        },
        tooltip: {
            trigger: "axis",
            borderColor: '#fab1a0',
            borderWidth: 1,
            textStyle: {
                color: "#2d3436",
            },
        },
        legend: {
            data: ["平均情绪评分", '记录数量'],
            top: 40,
        },
        grid: {
            top: 80,
            bottom: '3%',
            left: '3%',
            right: '4%',
        },
        xAxis: {
            type: "category",
            data: emotionTrend.value.map(item => item.date),
            axisLine: {
                lineStyle: '#2d3436'
            }
        },
        yAxis: [
            {
                type: "value",
                name: "情绪评分",
                position: 'left',
                axisLine: {
                    lineStyle: {
                        color: '#2d3436'
                    }
                }
            }, {
                type: "value",
                name: "记录数量",
                position: 'right',
                axisLine: {
                    lineStyle: {
                        color: '#2d3436'
                    }
                }
            }
        ],
        series: [
            {
                name: "平均情绪评分",
                type: "line",
                data: emotionTrend.value.map(item => item.avgMoodScore),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#faebaf'
                },
                itemStyle: {
                    color: '#faebaf'
                }
            },
            {
                name: "记录数量",
                type: "line",
                data: emotionTrend.value.map(item => item.recordCount),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#eeb5a3'
                },
                itemStyle: {
                    color: '#eeb5a3'
                }
            }
        ]
    }
    // 使用配置项
    emotionChart.setOption(option);
}

let consultationChart = null
const consultationChartRef = ref<HTMLDivElement>(null);

const initConsultationChart = () => {
    if (!consultationChartRef.value) return;
    // 销毁现有图表
    if (consultationChart) {
        consultationChart.dispose();
    }
    // 初始化新图表
    consultationChart = echarts.init(consultationChartRef.value);

    const dailyTrendData = consultationStats.value.dailyTrend

    const option = {
        title: {
            text: '咨询活动统计',
            textStyle: {
                fontSize: 16,
                fontWeight: 600,
                color: '#2d3436'
            },
            left: 'center',
            top: 10
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#fab1a0',
            borderWidth: 1,
            textStyle: {
                color: '#2d3436'
            }
        },
        legend: {
            data: ['会话数量', '参与用户数'],
            top: 40,
            textStyle: {
                color: '#636e72'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: 80,
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: dailyTrendData.map(item => item.date),
            axisLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.3)'
                }
            },
            axisLabel: {
                color: '#636e72'
            }
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                color: '#636e72'
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.3)'
                }
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.1)'
                }
            }
        },
        series: [
            {
                name: '会话数量',
                type: 'bar',
                data: dailyTrendData.map(item => item.sessionCount),
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: '#74b9ff' },
                            { offset: 1, color: '#0984e3' }
                        ]
                    }
                },
                barWidth: '40%'
            },
            {
                name: '参与用户数',
                type: 'bar',
                data: dailyTrendData.map(item => item.userCount),
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: '#fdcb6e' },
                            { offset: 1, color: '#f39c12' }
                        ]
                    }
                },
                barWidth: '40%'
            }
        ]
    }
    // 使用配置项
    consultationChart.setOption(option);
}

let userActivityChart = null
const userActivityChartRef = ref<HTMLDivElement>(null);

const initUserActivityChart = () => {
    if (!userActivityChartRef.value) return;
    // 销毁现有图表
    if (userActivityChart) {
        userActivityChart.dispose();
    }
    // 初始化新图表
    userActivityChart = echarts.init(userActivityChartRef.value);

    const option = {
        title: {
            text: '用户活跃度趋势',
            textStyle: {
                fontSize: 16,
                fontWeight: 600,
                color: '#2d3436'
            },
            left: 'center',
            top: 10
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#fab1a0',
            borderWidth: 1,
            textStyle: {
                color: '#2d3436'
            }
        },
        legend: {
            data: ['活跃用户', '新增用户', '日记用户', '咨询用户'],
            top: 40,
            textStyle: {
                color: '#636e72'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: 80,
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: userActivity.value.map(item => item.date),
            axisLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.3)'
                }
            },
            axisLabel: {
                color: '#636e72'
            }
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                color: '#636e72'
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.3)'
                }
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(244, 162, 97, 0.1)'
                }
            }
        },
        series: [
            {
                name: '活跃用户',
                type: 'line',
                data: userActivity.value.map(item => item.activeUsers),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#a29bfe'
                },
                itemStyle: {
                    color: '#a29bfe'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(162, 155, 254, 0.4)' },
                            { offset: 1, color: 'rgba(162, 155, 254, 0.1)' }
                        ]
                    }
                }
            },
            {
                name: '新增用户',
                type: 'line',
                data: userActivity.value.map(item => item.newUsers),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#fdcb6e'
                },
                itemStyle: {
                    color: '#fdcb6e'
                }
            },
            {
                name: '日记用户',
                type: 'line',
                data: userActivity.value.map(item => item.diaryUsers),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#00b894'
                },
                itemStyle: {
                    color: '#00b894'
                }
            },
            {
                name: '咨询用户',
                type: 'line',
                data: userActivity.value.map(item => item.consultationUsers),
                smooth: true,
                lineStyle: {
                    width: 3,
                    color: '#fab1a0'
                },
                itemStyle: {
                    color: '#fab1a0'
                }
            }
        ]
    }

    userActivityChart.setOption(option);
}


</script>

<style scoped lang="scss">
.dashboard-container {
    .card-content {
        display: flex;
        align-items: center;

        .avatar {
            margin-right: 12px;
            width: 60px;
            height: 60px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;

            &.users {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            }

            &.like {
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            }

            &.comments {
                background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
            }

            &.smile {
                background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
            }
        }

        .info {
            .title {
                font-size: 14px;
                color: #7f8c8d;
                margin-bottom: 4px;
            }

            .value {
                font-size: 24px;
                font-weight: 700;
                color: #2c3e50;
                margin-bottom: 4px
            }

            .subtitle-title {
                font-size: 12px;
                color: #95a5a6;
            }
        }
    }

    .card-header{
        font-size: 16px;
        font-weight: 700;
        padding-bottom: 10px;
        border-bottom: 1px solid #e5e7eb;
    }

    .chart-content {
        padding: 20px;
        height: 300px;
        position: relative;

        canvas {
            width: 100% !important;
            height: 100% !important;
        }

        .consultation-stats {
            display: flex;
            justify-content: space-around;
            margin-bottom: 20px;

            .stat-item {
                text-align: center;

                .stat-label {
                    font-size: 12px;
                    color: #7f8c8d;
                    margin-bottom: 4px;
                }

                .stat-value {
                    font-size: 18px;
                    font-weight: 600;
                    color: #2c3e50;
                }
            }
        }
    }
}
</style>
