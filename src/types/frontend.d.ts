export type RegisterRequest = {
    username: string
    email: string
    nickname: string
    phone: string
    password: string
    confirmPassword: string
    gender: 1 | 2
    userType: 1 | 2
}
export type RegisterResponse = {
    id: string
}

export type StartSessionResponse = {
    expiryTime: number;
    initialMessage: string;
    messageCount: number;
    sessionId: string;
    startTime: number;
    status: string;
    userHash: number;
}

export type SessionListResponse = {
    records: SessionListItem[];
    current: number;
    pages: number;
    size: number;
    total: number;
}


export type SessionListItem = {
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

export type SessionDetail = {
    id: number | string,
    sessionId?: number,
    senderType: number,
    senderTypeDesc?: string,
    messageType?: number,
    messageTypeDesc?: string,
    content: string,
    createdAt?: string,
    contentLength?: number,
    contentPreview?: string,
    isError?: boolean,
}



export type SessionEmotion = {
    primaryEmotion: string;
    emotionScore: number;
    isNegative: boolean;
    riskLevel: number;
    keywords: string[];
    suggestion: string;
    icon: string;
    label: string;
    riskDescription: string;
    improvementSuggestions: string[];
    timestamp: number;
}

export type EmotionDiary = {
    diaryDate: string,
    moodScore: number,
    dominantEmotion: string,
    emotionTriggers: string,
    diaryContent: string,
    sleepQuality: number,
    stressLevel: number,
}

export type KnowledgeListRequest = {
    sortField: string,
    sortDirection: string,
    currentPage: number,
    size: number,
}

export type KnowledgeListResponse = {
    records: KnowledgeListItem[];
    current: number;
    pages: number;
    size: number;
    total: number;
}

export type KnowledgeListItem = {
    authorName: string;
    categoryId: number;
    categoryName: string;
    coverImage?: string;
    createdAt: string;
    favoriteCount: number;
    id: string;
    isFavorited: boolean;
    publishedAt: string;
    readCount: number;
    status: number;
    statusText: string;
    summary: string;
    tags?: string;
    title: string;
    updatedAt: string;
}

export type ArticleDetail = {
    authorId:number;
    authorName:string;
    categoryId:number;
    categoryName:string;
    content:string;
    coverImage?:string;
    createdAt:string;
    id:string;
    isFavorited:boolean;
    publishedAt:string;
    readCount:number;
    status:number;
    statusText:string;
    summary:string;
    tagArray:string[];
    tags:string;
    title:string;
    updatedAt:string;
}