import { CMSUser, CMSContent } from './cms-types';

const API_BASE = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`;

export class CMSApi {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('cms_token', token);
    } else {
      localStorage.removeItem('cms_token');
    }
  }

  getToken() {
    if (!this.token) {
      this.token = localStorage.getItem('cms_token');
    }
    return this.token;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  async login(email: string, password: string): Promise<{ user: CMSUser; token: string }> {
    const data = await this.request('/cms-auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(data.token);
    return data;
  }

  async logout(): Promise<void> {
    await this.request('/cms-auth/logout', {
      method: 'POST',
    });
    this.setToken(null);
  }

  async verifyToken(): Promise<{ user: CMSUser; token: string } | null> {
    try {
      const data = await this.request('/cms-auth/verify', {
        method: 'GET',
      });
      return data;
    } catch {
      this.setToken(null);
      return null;
    }
  }

  async getContent(pagePath?: string): Promise<CMSContent[]> {
    const query = pagePath ? `?page_path=${encodeURIComponent(pagePath)}` : '';
    return this.request(`/cms-content/content${query}`, {
      method: 'GET',
    });
  }

  async saveContent(content: {
    page_path: string;
    element_id: string;
    content_type: 'text' | 'image';
    content_value: string;
    selector: string;
  }): Promise<CMSContent> {
    return this.request('/cms-content/content', {
      method: 'POST',
      body: JSON.stringify(content),
    });
  }

  async getRevisions(contentId: string) {
    return this.request(`/cms-content/content/${contentId}`, {
      method: 'GET',
    });
  }
}

export const cmsApi = new CMSApi();
