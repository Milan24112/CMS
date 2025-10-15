export interface CMSUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor';
  last_login?: string;
  created_at: string;
  updated_at: string;
}

export interface CMSContent {
  id: string;
  page_path: string;
  element_id: string;
  content_type: 'text' | 'image';
  content_value: string;
  selector: string;
  version: number;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
}

export interface CMSRevision {
  id: string;
  content_id: string;
  version: number;
  content_value: string;
  changed_by: string;
  created_at: string;
}

export interface CMSSession {
  id: string;
  user_id: string;
  token: string;
  expires_at: string;
  created_at: string;
}

export interface EditableElement {
  id: string;
  type: 'text' | 'image';
  selector: string;
  originalContent: string;
  currentContent: string;
  isDirty: boolean;
  element: HTMLElement;
}

export interface AuthState {
  user: CMSUser | null;
  token: string | null;
  isAuthenticated: boolean;
}
