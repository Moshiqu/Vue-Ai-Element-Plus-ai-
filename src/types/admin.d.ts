export type commonResponse<T> = {
    code: string;
    message: string;
    success: boolean;
    msg: string;
    data: T;
}

export type LoginResponse = {
    token: string;
    roleType: string;
    userInfo: {
        id: number;
        username: string;
        email: string;
        nickname: string;
        avatar: string;
        phone: string;
        gender: number;
        genderDisplayName: string;
        birthday: string;
        userType: number;
        userTypeDisplayName: string;
        status: number;
        statusDisplayName: string;
        displayName: string;
        createdAt: string;
        updatedAt: string;
    };
}

export type CategoryTreeItem = {
    id: number;
    categoryName: string;
    description: string;
    sortOrder: number;
    status: number;
    statusText: string;
    articleCount: number;
    createdAt: string;
    updatedAt: string;
}

export type CategoryTree = CategoryTreeItem[];

export type ArticlePageRequest = {
    title?: string;
    categoryId?: string;
    status?: string;
    authorName?: string;
    currentPage?: string;
    size?: string;
}

export type ArticlePageResponse = {
    total: number;
    current: number;
    size: number;
    pages: number;
    records: ArticlePageItem[];
}
export type ArticlePageItem = {
    id: string;
    categoryId: number;
    categoryName: string;
    title: string;
    summary: string;
    coverImage: string;
    tags: string;
    authorName: string;
    readCount: number;
    status: number;
    statusText: string;
    isFavorited: boolean;
    favoriteCount: number;
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
}

export type FileUploadResponse = {
    businessField: string;
    businessId: string;
    businessType: string;
    businessTypeDesc: string;
    createTime: string;
    fileExtension: string;
    filePath: string;
    fileSize: number;
    fileType: string;
    fileTypeDesc: string;
    id: number;
    isExpired: boolean;
    isTemp: boolean;
    originalName: string;
    status: number;
    uploadUserId: number;
}

export type ArticleSubmitRequest = {
    /**
     * 所属分类
     */
    categoryId: number;
    /**
     * 文章内容
     */
    content: string;
    /**
     * 封面图片
     */
    coverImage: string;
    /**
     * id
     */
    id: string;
    /**
     * 文章摘要
     */
    summary: string;
    /**
     * 标签
     */
    tags: string;
    /**
     * 文章标题
     */
    title: string;
}

export type ArticleSubmitResponse = {
    id: string;
    categoryId: number;
    categoryName: string;
    title: string;
    summary: string;
    content: string;
    coverImage: string;
    tags: string;
    tagArray: string[];
    authorId: number;
    authorName: string;
    readCount: number;
    status: number;
    statusText: string;
    isFavorited: boolean;
    favoriteCount: number;
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
}

export type ArticleDetailResponse = {
    id: string;
    categoryId: number;
    categoryName: string;
    title: string;
    summary: string;
    content: string;
    coverImage: string;
    tags: string;
    tagArray: string[];
    authorId: number;
    authorName: string;
    readCount: number;
    status: number;
    statusText: string;
    isFavorited: boolean;
    favoriteCount: number;
    publishedAt: string;
    createdAt: string;
    updatedAt: string;
}

// 咨询记录
export type ConsultationsPageRequest = {
    currentPage: string;
    size: string;
    emotionTag?: string;
}

export type ConsultationsPageResponse = {
    total: number;
    current: number;
    size: number;
    pages: number;
    records: ConsultationsPageItem[];
}

export type ConsultationsPageItem = {
    durationMinutes: number;
    id: number;
    lastMessageContent: string;
    lastMessageTime: string;
    messageCount: number;
    sessionTitle: string;
    startedAt: string;
    userId: number;
    userNickname: string;
}

export type ConsultationsMessageItem = {
    content: string;
    contentLength: number;
    contentPreview: string;
    createdAt: string;
    id: number;
    messageType: number;
    messageTypeDesc: string;
    senderType: number;
    senderTypeDesc: string;
    sessionId: number;
}

export type EmotionalDiaryPageRequest = {
    current: string;
    size: string;
    userId?: string;
    minMoodScore?: string;
    maxMoodScore?: string;
    dominantEmotion?: string;
}

export type EmotionalDiaryPageResponse = {
    total: number;
    current: number;
    size: number;
    pages: number;
    records: EmotionalDiaryPageItem[];
}
export type EmotionalDiaryPageItem = {
    aiAnalysisStatus: string;
    aiAnalysisUpdatedAt: string;
    aiEmotionAnalysis: string;
    contentLength: string;
    createdAt: string;
    diaryContent: string;
    diaryContentPreview: string;
    diaryDate: string;
    dominantEmotion: string;
    emotionTriggers: string;
    hasAiEmotionAnalysis: boolean;
    id: number;
    moodScore: number;
    nickname: string;
    sleepQuality: number;
    stressLevel: number;
    updatedAt: string;
    userId: number;
    username: string;
}

// 数据分析
export interface DashboardData {
    systemOverview: SystemOverview;
    emotionHeatmap: EmotionHeatmap;
    emotionTrend: EmotionTrend[];
    consultationStats: ConsultationStats;
    userActivity: UserActivity[];
}

export interface ConsultationStats {
    totalSessions: number;
    avgDurationMinutes: number;
    dailyTrend: DailyTrend[];
}

export interface DailyTrend {
    date: Date;
    sessionCount: number;
    userCount: number;
}

export interface EmotionHeatmap {
    gridData: Array<GridDatum[]>;
    emotionDistribution: EmotionDistribution;
    peakEmotionTime: string;
    dateRange: string;
}

export interface EmotionDistribution {
    开心: number;
}

export interface GridDatum {
    x: number;
    y: number;
    value: number;
    avgMoodScore: number;
    dominantEmotion: GridDatumDominantEmotion;
}

export enum GridDatumDominantEmotion {
    平静 = "平静",
    开心 = "开心",
}

export interface EmotionTrend {
    date: string;
    avgMoodScore: number;
    recordCount: number;
    positiveRatio: number;
    negativeRatio: number;
    dominantEmotion: EmotionTrendDominantEmotion;
}

export enum EmotionTrendDominantEmotion {
    开心 = "开心",
    无数据 = "无数据",
}

export interface SystemOverview {
    totalUsers: number;
    activeUsers: number;
    totalDiaries: number;
    totalSessions: number;
    avgMoodScore: number;
    todayNewUsers: number;
    todayNewDiaries: number;
    todayNewSessions: number;
}

export interface UserActivity {
    date: string;
    activeUsers: number;
    newUsers: number;
    diaryUsers: number;
    consultationUsers: number;
}


