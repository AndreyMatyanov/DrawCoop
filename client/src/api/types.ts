export interface UpdateUserRequest {
    id: string;
    name: string;
}

export interface BoardSummaryResponse {
    id: string;
    name: string;
    createdAt: string;
    authorName: string;
}

export interface CreateBoardRequest {
    name: string;
    userId: string;
}

export interface ProblemDetails {
    type?: string;
    title?: string;
    status?: number;
    detail?: string;
    instance?: string;
    errors?: Record<string, string[]>;
}
