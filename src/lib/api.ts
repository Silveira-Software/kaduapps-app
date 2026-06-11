const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export class ApiError extends Error {
  constructor(public status: number, message: string, public data?: any) {
    super(message);
  }
}

async function request<T>(
  path: string,
  options: RequestInit & { token?: string } = {}
): Promise<T> {
  const { token, ...init } = options;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string>),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...init, headers });

  if (!res.ok) {
    let data: any;
    try { data = await res.json(); } catch {}
    throw new ApiError(res.status, data?.error || res.statusText, data);
  }
  return res.json();
}

async function uploadFile(file: File, token: string): Promise<{ url: string; key: string }> {
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch(`${API_URL}/api/uploads`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new ApiError(res.status, data?.error || 'upload_failed', data);
  }
  return res.json();
}

export const api = {
  auth: {
    signup: (body: { email: string; password: string; name?: string; workspaceName: string }) =>
      request<{ token: string; user: any; workspace: any }>('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    login: (body: { email: string; password: string }) =>
      request<{ token: string; user: any; workspace: any }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
  },
  accounts: {
    connectMeta: (workspaceId: string) =>
      `${API_URL}/auth/meta/start?workspaceId=${workspaceId}`,
    connectTikTok: (workspaceId: string) =>
      `${API_URL}/auth/tiktok/start?workspaceId=${workspaceId}`,
    list: (token: string) =>
      request<{ accounts: any[] }>('/api/accounts', { token }),
  },
  posts: {
    list: (token: string) =>
      request<{ posts: any[] }>('/api/posts', { token }),
    create: (token: string, body: any) =>
      request('/api/posts', { method: 'POST', body: JSON.stringify(body), token }),
    cross: (token: string, body: any) =>
      request<{ posts: any[] }>('/api/posts/cross', {
        method: 'POST',
        body: JSON.stringify(body),
        token,
      }),
  },
  uploads: {
    file: (file: File, token: string) => uploadFile(file, token),
  },
  ai: {
    script: (token: string, topic: string, context?: string) =>
      request<{ script: string }>('/api/ai/script', {
        method: 'POST',
        body: JSON.stringify({ topic, context }),
        token,
      }),
    caption: (token: string, topic: string, niche?: string) =>
      request<{ caption: string }>('/api/ai/caption', {
        method: 'POST',
        body: JSON.stringify({ topic, niche }),
        token,
      }),
    dmReply: (token: string, body: any) =>
      request<{ reply: string }>('/api/ai/dm-reply', {
        method: 'POST',
        body: JSON.stringify(body),
        token,
      }),
  },
  workspaces: {
    me: (token: string) =>
      request<{ workspaces: any[] }>('/api/workspaces/me', { token }),
    createToken: (token: string, workspaceId: string, body: any) =>
      request<{ id: string; token: string; prefix: string; name: string; scopes: string[] }>(
        `/api/workspaces/${workspaceId}/tokens`,
        { method: 'POST', body: JSON.stringify(body), token }
      ),
    listTokens: (token: string, workspaceId: string) =>
      request<{ tokens: any[] }>(`/api/workspaces/${workspaceId}/tokens`, { token }),
  },
  automations: {
    list: (token: string) =>
      request<{ automations: any[] }>('/api/automations', { token }),
    create: (token: string, body: any) =>
      request('/api/automations', { method: 'POST', body: JSON.stringify(body), token }),
    toggle: (token: string, id: string, enabled: boolean) =>
      request(`/api/automations/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ enabled }),
        token,
      }),
  },
  billing: {
    plans: () => request<{ plans: any }>('/api/billing/plans'),
    checkout: (token: string, plan: 'PRO' | 'AGENCY') =>
      request<{ url: string }>('/api/billing/checkout', {
        method: 'POST',
        body: JSON.stringify({ plan }),
        token,
      }),
    portal: (token: string) =>
      request<{ url: string }>('/api/billing/portal', { method: 'POST', token }),
  },
  insights: {
    overview: (token: string) =>
      request<{
        totals: any;
        timeseries: any[];
        topPosts: any[];
        totalPosts: number;
      }>('/api/insights/overview', { token }),
  },
};
