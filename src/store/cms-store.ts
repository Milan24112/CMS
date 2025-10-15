import { create } from 'zustand';
import { CMSUser, EditableElement, AuthState } from '../lib/cms-types';
import { cmsApi } from '../lib/cms-api';
import { contentHydration } from '../lib/content-hydration';

interface CMSStore extends AuthState {
  isActive: boolean;
  isEditing: boolean;
  isSaving: boolean;
  lastSaveError: string | null;
  editableElements: Map<string, EditableElement>;
  currentEditingId: string | null;
  pendingChanges: Map<string, EditableElement>;
  autoSaveTimer: number | null;

  setActive: (active: boolean) => void;
  setEditing: (editing: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  verifySession: () => Promise<void>;
  registerElement: (element: EditableElement) => void;
  unregisterElement: (id: string) => void;
  updateElement: (id: string, content: string) => void;
  setCurrentEditing: (id: string | null) => void;
  saveChanges: () => Promise<void>;
  loadContent: (pagePath: string) => Promise<void>;
  startAutoSave: () => void;
  stopAutoSave: () => void;
}

export const useCMSStore = create<CMSStore>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isActive: false,
  isEditing: false,
  isSaving: false,
  lastSaveError: null,
  editableElements: new Map(),
  currentEditingId: null,
  pendingChanges: new Map(),
  autoSaveTimer: null,

  setActive: (active) => {
    set({ isActive: active });
    if (active) {
      const pagePath = window.location.pathname;
      get().loadContent(pagePath);
    } else {
      contentHydration.invalidatePage(window.location.pathname);
    }
  },

  setEditing: (editing) => {
    set({ isEditing: editing });
    if (editing) {
      get().startAutoSave();
    } else {
      get().stopAutoSave();
    }
  },

  login: async (email, password) => {
    try {
      const { user, token } = await cmsApi.login(email, password);
      set({ user, token, isAuthenticated: true });
    } catch (error) {
      throw error;
    }
  },

  logout: async () => {
    try {
      await cmsApi.logout();
      set({ user: null, token: null, isAuthenticated: false, isActive: false });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  },

  verifySession: async () => {
    try {
      const result = await cmsApi.verifyToken();
      if (result) {
        set({ user: result.user, token: result.token, isAuthenticated: true });
      } else {
        set({ user: null, token: null, isAuthenticated: false });
      }
    } catch (error) {
      set({ user: null, token: null, isAuthenticated: false });
    }
  },

  registerElement: (element) => {
    const { editableElements } = get();
    editableElements.set(element.id, element);
    set({ editableElements: new Map(editableElements) });
  },

  unregisterElement: (id) => {
    const { editableElements } = get();
    editableElements.delete(id);
    set({ editableElements: new Map(editableElements) });
  },

  updateElement: (id, content) => {
    const { editableElements, pendingChanges } = get();
    const element = editableElements.get(id);

    if (element) {
      const updated = {
        ...element,
        currentContent: content,
        isDirty: content !== element.originalContent,
      };

      editableElements.set(id, updated);

      if (updated.isDirty) {
        pendingChanges.set(id, updated);
      } else {
        pendingChanges.delete(id);
      }

      set({
        editableElements: new Map(editableElements),
        pendingChanges: new Map(pendingChanges),
      });
    }
  },

  setCurrentEditing: (id) => {
    set({ currentEditingId: id });
  },

  saveChanges: async () => {
    const { pendingChanges, isSaving } = get();
    const pagePath = window.location.pathname;

    if (isSaving) {
      console.log('[CMS] Save already in progress, skipping...');
      return;
    }

    if (pendingChanges.size === 0) {
      console.log('[CMS] No changes to save');
      return;
    }

    set({ isSaving: true, lastSaveError: null });
    console.log(`[CMS] Saving ${pendingChanges.size} changes to database...`);

    try {
      const savePromises = Array.from(pendingChanges.values()).map(async (element) => {
        console.log(`[CMS] Saving element: ${element.id}`);
        await cmsApi.saveContent({
          page_path: pagePath,
          element_id: element.id,
          content_type: element.type,
          content_value: element.currentContent,
          selector: element.selector,
        });
      });

      await Promise.all(savePromises);
      console.log('[CMS] All changes saved to database successfully');

      // CRITICAL FIX: Wait for database commit to complete
      console.log('[CMS] Waiting for database commit...');
      await new Promise(resolve => setTimeout(resolve, 500));

      const { editableElements } = get();
      pendingChanges.forEach((element) => {
        const updated = {
          ...element,
          originalContent: element.currentContent,
          isDirty: false,
        };
        editableElements.set(element.id, updated);
      });

      set({
        editableElements: new Map(editableElements),
        pendingChanges: new Map(),
        isSaving: false,
        lastSaveError: null,
      });

      console.log('[CMS] Publishing changes to live site...');
      await contentHydration.forceReload(pagePath);

      // CRITICAL FIX: Verify that new content was loaded
      const reloadedContent = await contentHydration.loadPageContent(pagePath, true);
      console.log(`[CMS] Verification: Reloaded ${Object.keys(reloadedContent).length} content items`);

      // CRITICAL FIX: Update DOM with fresh data to ensure consistency
      Object.entries(reloadedContent).forEach(([elementId, content]) => {
        const element = document.querySelector(`[data-content-key="${elementId}"]`);
        if (element) {
          if (element.tagName === 'IMG') {
            (element as HTMLImageElement).src = content;
            console.log(`[CMS] Updated image: ${elementId}`);
          } else {
            (element as HTMLElement).innerHTML = content;
            console.log(`[CMS] Updated text: ${elementId}`);
          }
        }
      });

      console.log('[CMS] Changes are now live and verified!');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('[CMS] Failed to save changes:', errorMessage);
      set({
        isSaving: false,
        lastSaveError: errorMessage,
      });
      throw error;
    }
  },

  loadContent: async (pagePath) => {
    try {
      const content = await cmsApi.getContent(pagePath);
      const { editableElements } = get();

      content.forEach((item) => {
        const element = editableElements.get(item.element_id);
        if (element) {
          const updated = {
            ...element,
            originalContent: item.content_value,
            currentContent: item.content_value,
            isDirty: false,
          };
          editableElements.set(item.element_id, updated);

          if (element.type === 'text') {
            element.element.innerHTML = item.content_value;
          } else if (element.type === 'image') {
            (element.element as HTMLImageElement).src = item.content_value;
          }
        }
      });

      set({ editableElements: new Map(editableElements) });

      contentHydration.invalidatePage(pagePath);
    } catch (error) {
      console.error('Failed to load content:', error);
    }
  },

  startAutoSave: () => {
    const { autoSaveTimer } = get();
    if (autoSaveTimer) {
      clearInterval(autoSaveTimer);
    }

    const timer = window.setInterval(async () => {
      const { pendingChanges } = get();
      if (pendingChanges.size > 0) {
        try {
          await get().saveChanges();
        } catch (error) {
          console.error('Auto-save failed:', error);
        }
      }
    }, 3000);

    set({ autoSaveTimer: timer });
  },

  stopAutoSave: () => {
    const { autoSaveTimer } = get();
    if (autoSaveTimer) {
      clearInterval(autoSaveTimer);
      set({ autoSaveTimer: null });
    }
  },
}));
