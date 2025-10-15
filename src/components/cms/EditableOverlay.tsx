import { useEffect, useState } from 'react';
import { useCMSStore } from '../../store/cms-store';
import { RichTextEditor } from './RichTextEditor';
import { ImageUploadModal } from './ImageUploadModal';
import { ElementIdentifierService } from '../../lib/element-identifier';

export function EditableOverlay() {
  const { isActive, registerElement, unregisterElement, updateElement, currentEditingId, setCurrentEditing } = useCMSStore();
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);
  const [editingElement, setEditingElement] = useState<{ id: string; type: 'text' | 'image'; rect: DOMRect; content: string } | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setHoveredElement(null);
      setEditingElement(null);
      return;
    }

    const identifierService = ElementIdentifierService.getInstance();
    identifierService.reset();

    const textSelectors = 'h1, h2, h3, h4, h5, h6, p, span:not([data-cms-ignore] *), a:not([data-cms-ignore] *), li, td, th';
    const textElements = document.querySelectorAll(textSelectors);
    const imageElements = document.querySelectorAll('img:not([data-cms-ignore] *)');

    textElements.forEach((el) => {
      const htmlEl = el as HTMLElement;

      if (htmlEl.closest('[data-cms-ignore]')) {
        return;
      }

      const identifier = identifierService.generateStableId(htmlEl, 'text');
      htmlEl.setAttribute('data-content-key', identifier.key);
      htmlEl.dataset.cmsType = 'text';

      registerElement({
        id: identifier.key,
        type: 'text',
        selector: identifier.selector,
        originalContent: htmlEl.innerHTML,
        currentContent: htmlEl.innerHTML,
        isDirty: false,
        element: htmlEl,
      });
    });

    imageElements.forEach((el) => {
      const htmlEl = el as HTMLImageElement;

      if (htmlEl.closest('[data-cms-ignore]')) {
        return;
      }

      const identifier = identifierService.generateStableId(htmlEl, 'image');
      htmlEl.setAttribute('data-content-key', identifier.key);
      htmlEl.dataset.cmsType = 'image';

      registerElement({
        id: identifier.key,
        type: 'image',
        selector: identifier.selector,
        originalContent: htmlEl.src,
        currentContent: htmlEl.src,
        isDirty: false,
        element: htmlEl,
      });
    });

    const handleMouseOver = (e: MouseEvent) => {
      if (!isActive) return;

      const target = e.target as HTMLElement;

      if (target.closest('[data-cms-ignore]')) {
        return;
      }

      const contentKey = target.getAttribute('data-content-key');

      if (contentKey && !currentEditingId) {
        setHoveredElement(contentKey);
      }
    };

    const handleMouseOut = () => {
      setHoveredElement(null);
    };

    const handleClick = (e: MouseEvent) => {
      if (!isActive) return;

      const target = e.target as HTMLElement;

      if (target.closest('[data-cms-ignore]')) {
        return;
      }

      const contentKey = target.getAttribute('data-content-key');
      const cmsType = target.dataset.cmsType as 'text' | 'image' | undefined;

      if (contentKey && cmsType) {
        e.preventDefault();
        e.stopPropagation();

        const rect = target.getBoundingClientRect();

        if (cmsType === 'text') {
          setEditingElement({
            id: contentKey,
            type: 'text',
            rect,
            content: target.innerHTML,
          });
          setCurrentEditing(contentKey);
        } else if (cmsType === 'image') {
          setEditingElement({
            id: contentKey,
            type: 'image',
            rect,
            content: (target as HTMLImageElement).src,
          });
          setShowImageModal(true);
        }
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    document.addEventListener('click', handleClick, true);

    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('click', handleClick, true);

      // CRITICAL FIX: Keep data-content-key attributes persistent!
      // They are needed for content hydration after page refresh.
      // Only unregister elements from CMS store, don't remove attributes.
      textElements.forEach((el) => {
        const htmlEl = el as HTMLElement;
        const id = htmlEl.getAttribute('data-content-key');
        if (id) {
          unregisterElement(id);
          // DO NOT remove data-content-key or data-cms-type attributes!
          // htmlEl.removeAttribute('data-content-key');
          // delete htmlEl.dataset.cmsType;
        }
      });

      imageElements.forEach((el) => {
        const htmlEl = el as HTMLImageElement;
        const id = htmlEl.getAttribute('data-content-key');
        if (id) {
          unregisterElement(id);
          // DO NOT remove data-content-key or data-cms-type attributes!
          // htmlEl.removeAttribute('data-content-key');
          // delete htmlEl.dataset.cmsType;
        }
      });
    };
  }, [isActive, registerElement, unregisterElement, currentEditingId, setCurrentEditing]);

  const handleTextUpdate = (content: string) => {
    if (editingElement) {
      updateElement(editingElement.id, content);

      const element = document.querySelector(`[data-content-key="${editingElement.id}"]`) as HTMLElement;
      if (element) {
        element.innerHTML = content;
      }

      setEditingElement({
        ...editingElement,
        content,
      });
    }
  };

  const handleTextBlur = () => {
    setEditingElement(null);
    setCurrentEditing(null);
  };

  const handleImageUpload = (imageUrl: string) => {
    if (editingElement) {
      updateElement(editingElement.id, imageUrl);
      const element = document.querySelector(`[data-content-key="${editingElement.id}"]`) as HTMLImageElement;
      if (element) {
        element.src = imageUrl;
      }
    }
    setShowImageModal(false);
    setEditingElement(null);
  };

  if (!isActive) return null;

  return (
    <>
      <style>{`
        [data-content-key]:not([data-cms-ignore] *) {
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }
        [data-content-key]:not([data-cms-ignore] *):hover {
          outline: 2px solid #3b82f6;
          outline-offset: 2px;
          background-color: rgba(59, 130, 246, 0.05);
        }
        [data-content-key]:not([data-cms-ignore] *):hover::before {
          content: attr(data-cms-type);
          position: absolute;
          top: -24px;
          left: 0;
          background: #3b82f6;
          color: white;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          z-index: 10000;
          pointer-events: none;
        }
        [data-cms-ignore] * {
          cursor: default !important;
        }
      `}</style>

      {editingElement && editingElement.type === 'text' && (
        <div
          style={{
            position: 'fixed',
            top: editingElement.rect.top + window.scrollY,
            left: editingElement.rect.left,
            width: editingElement.rect.width,
            zIndex: 9999,
          }}
        >
          <RichTextEditor
            content={editingElement.content}
            onChange={handleTextUpdate}
            onBlur={handleTextBlur}
          />
        </div>
      )}

      {showImageModal && editingElement && editingElement.type === 'image' && (
        <ImageUploadModal
          isOpen={showImageModal}
          onClose={() => {
            setShowImageModal(false);
            setEditingElement(null);
          }}
          onUpload={handleImageUpload}
          currentImage={editingElement.content}
        />
      )}
    </>
  );
}
