import service from '@/utils/request.ts';
import type { ArticleDetail, EmotionDiary, KnowledgeListRequest, KnowledgeListResponse, RegisterRequest, SessionDetail, SessionEmotion, SessionListResponse, StartSessionResponse } from '../types/frontend';
import type { commonResponse } from '../types/admin';


export const register = (data: RegisterRequest): Promise<commonResponse<void>> => {
    return service.post('/user/add', data, {
        headers: {
            outerData: true
        }
    });
}

export const startSession = (data: { sessionTitle: string, initialMessage: string }): Promise<StartSessionResponse> => {
    return service.post('/psychological-chat/session/start', data);
}

export const getSessionList = (data: { pageNum: number, pageSize: number }): Promise<SessionListResponse> => {
    return service.get('/psychological-chat/sessions', { params: data });
}

export const deleteSession = (id: number): Promise<commonResponse<void>> => {
    return service.delete<void>(`/psychological-chat/sessions/${id}`, {
        headers: {
            outerData: true
        }
    });
}

export const getSessionDetail = (sessionId: number): Promise<SessionDetail[]> => {
    return service.get(`/psychological-chat/sessions/${sessionId}/messages`);
}

export const getSessionEmotion = (sessionId: string): Promise<SessionEmotion> => {
    return service.get(`/psychological-chat/session/${sessionId}/emotion`);
}

export const addEmotionDiary = (data: EmotionDiary): Promise<commonResponse<void>> => {
    return service.post('/emotion-diary', data, {
        headers: {
            outerData: true
        }
    });
}
export const getKnowledgeList = (data: KnowledgeListRequest): Promise<KnowledgeListResponse> => {
    return service.get('/knowledge/article/page', { params: data });
}

export const getArticleDetail = (id: string): Promise<ArticleDetail> => {
    return service.get(`/knowledge/article/${id}`);
}