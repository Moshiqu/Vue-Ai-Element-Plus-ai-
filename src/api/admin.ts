import service from '@/utils/request.ts';
import type { ArticlePageResponse, ArticlePageRequest, CategoryTreeItem, LoginResponse, FileUploadResponse, ArticleSubmitRequest, ArticleSubmitResponse, commonResponse, ArticleDetailResponse, ConsultationsPageRequest, ConsultationsPageResponse, ConsultationsMessageItem, EmotionalDiaryPageRequest, EmotionalDiaryPageResponse, DashboardData } from '../types/admin';

export const login = (data: { username: string, password: string }): Promise<LoginResponse> => {
    return service.post<LoginResponse>('/user/login', data);
}

export const getCategoryTree = (): Promise<CategoryTreeItem[]> => {
    return service.get('/knowledge/category/tree');
}

export const getKnowledgeList = (params: ArticlePageRequest): Promise<ArticlePageResponse> => {
    return service.get('/knowledge/article/page', { params });
}

export const uploadFile = (file: File, businessInfo: { businessId: string }): Promise<FileUploadResponse> => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('businessType', 'ARTICLE')
    formData.append('businessId', businessInfo.businessId)
    formData.append('businessField', 'cover')

    return service.post('/file/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
}

export const articleSubmit = (data: ArticleSubmitRequest): Promise<commonResponse<ArticleSubmitResponse>> => {
    return service.post<ArticleSubmitResponse>('/knowledge/article', data, {
        headers: {
            outerData: true
        }
    });
}

export const getArticleDetail = (id: string): Promise<ArticleDetailResponse> => {
    return service.get(`/knowledge/article/${id}`);
}

export const updateArticle = (id: string, data: ArticleSubmitRequest): Promise<commonResponse<ArticleSubmitResponse>> => {
    return service.put<ArticleSubmitResponse>(`/knowledge/article/${id}`, data, {
        headers: {
            outerData: true
        }
    });
}
export const deleteArticle = (id: string): Promise<commonResponse<ArticleSubmitResponse>> => {
    return service.delete<ArticleSubmitResponse>(`/knowledge/article/${id}`, {
        headers: {
            outerData: true
        }
    });
}

export const publishArticle = (id: string, status: 1 | 2): Promise<commonResponse<ArticleSubmitResponse>> => {
    return service.put<ArticleSubmitResponse>(`/knowledge/article/${id}/status`, { status }, {
        headers: {
            outerData: true
        }
    });
}

// 咨询记录
export const getConsultationsList = (params: ConsultationsPageRequest): Promise<ConsultationsPageResponse> => {
    return service.get('/psychological-chat/sessions', { params });
}
export const getConsultationsDetail = (id: string): Promise<ConsultationsMessageItem[]> => {
    return service.get(`/psychological-chat/sessions/${id}/messages`);
}

// 情绪日记
export const getEmotionalDiaryList = (params: EmotionalDiaryPageRequest): Promise<EmotionalDiaryPageResponse> => {
    return service.get('/emotion-diary/admin/page', { params });
}

export const deleteEmotionalDiary = (id: string): Promise<commonResponse<void>> => {
    return service.delete(`/emotion-diary/admin/${id}`, {
        headers: {
            outerData: true
        }
    });
}

// 数据分析
export const getDashboardData = (): Promise<DashboardData> => {
    return service.get('/data-analytics/overview');
}

// 退出登录
export const logout = (): Promise<commonResponse<void>> => {
    return service.post('/user/logout');
}