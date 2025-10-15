# FlowEdit CMS - Inline Content Management System

FlowEdit is a production-ready, WordPress-style inline CMS that enables direct editing of text and images on your website without touching code.

## Features

- **Inline Text Editing**: Click any text element to edit with a rich WYSIWYG editor
- **Image Management**: Upload images or provide URLs with drag-and-drop support
- **Auto-Save**: Changes are automatically saved every 3 seconds
- **Content Versioning**: Track all changes with revision history
- **Secure Authentication**: JWT-based auth with 2-hour session timeout
- **Zero Conflicts**: Runs as an overlay without affecting existing functionality
- **Responsive**: Works on desktop and tablet devices

## Quick Start

### 1. Create Your First CMS User

You need to create a CMS user to access the system. Use the edge function to register:

```bash
curl -X POST \
  https://your-supabase-url/functions/v1/cms-auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "your-secure-password",
    "name": "Admin User"
  }'
```

### 2. Access the CMS

1. Navigate to your website
2. Look for the floating "Edit site" button in the bottom-right corner
3. Click the button to open the login modal
4. Enter your credentials
5. Start editing!

### 3. How to Edit Content

**Text Editing:**
1. Click on any text element (headings, paragraphs, links, etc.)
2. A rich text editor will appear
3. Make your changes using the toolbar (bold, italic, headings, lists, links)
4. Click outside the editor to save
5. Changes are auto-saved every 3 seconds

**Image Editing:**
1. Click on any image
2. Choose to upload a new image or provide a URL
3. Drag and drop files or click to browse
4. Click "Replace Image" to save

### 4. Saving Changes

- Changes are automatically saved every 3 seconds
- You can manually save by clicking "Save Changes" in the toolbar
- The toolbar shows how many unsaved changes you have
- All changes are stored in the database with version history

## Architecture

### Frontend Components

```
src/components/cms/
├── FlowEditCMS.tsx           # Main CMS wrapper
├── CMSLauncher.tsx            # Floating edit button
├── CMSToolbar.tsx             # Top toolbar with save/logout
├── LoginModal.tsx             # Authentication modal
├── EditableOverlay.tsx        # Handles hover detection and editing
├── RichTextEditor.tsx         # TipTap-based text editor
└── ImageUploadModal.tsx       # Image upload interface
```

### State Management

**Zustand Store** (`src/store/cms-store.ts`):
- Authentication state
- Editable elements tracking
- Pending changes management
- Auto-save functionality

### Backend (Edge Functions)

**cms-auth** - Authentication endpoints:
- POST `/login` - User login
- POST `/logout` - User logout
- GET `/verify` - Verify session token
- POST `/register` - Create new user

**cms-content** - Content management:
- GET `/content?page_path=/` - Get content for a page
- POST `/content` - Save/update content
- GET `/content/:id` - Get revision history

### Database Schema

**Tables:**
- `cms_users` - CMS user accounts
- `cms_content` - Current content state
- `cms_revisions` - Historical versions
- `cms_sessions` - Active user sessions

## Configuration

### Environment Variables

The following environment variables are automatically configured:

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Session Management

- Sessions expire after 2 hours of inactivity
- Tokens are stored in localStorage
- Automatic cleanup of expired sessions

## Security Features

- **Row Level Security (RLS)**: All database tables have RLS enabled
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds of 10
- **Session Expiration**: 2-hour timeout for security
- **CSRF Protection**: All API calls are validated

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Responsive design for tablets (768px+)

## Performance

- **Lazy Loading**: CMS components load only when activated
- **Code Splitting**: Optimized bundle sizes
- **Minimal Overhead**: <100ms load time for overlay
- **Optimized Saves**: Batched updates every 3 seconds

## Troubleshooting

### CMS Launcher Not Visible

1. Check that you have a valid session
2. Clear localStorage and log in again
3. Verify environment variables are set

### Content Not Saving

1. Check browser console for errors
2. Verify your session hasn't expired
3. Ensure network connectivity
4. Check that RLS policies are correctly configured

### Images Not Loading

1. Verify image URLs are accessible
2. Check CORS settings if using external images
3. Ensure uploaded images are base64 encoded correctly

### Session Expired

1. Click the edit button again
2. Re-enter your credentials
3. Enable "Remember me" for convenience

## Advanced Usage

### Custom Element Detection

FlowEdit automatically detects:
- All heading elements (h1-h6)
- Paragraphs (p)
- Spans with text content
- Links (a)
- List items (li)
- Table cells (td, th)
- Divs with text classes
- All images (img)

### Revision History

To view revision history:
1. Access the database directly
2. Query the `cms_revisions` table
3. Filter by `content_id` to see all versions

### User Management

To create additional users, use the registration endpoint:

```javascript
const response = await fetch(
  'https://your-supabase-url/functions/v1/cms-auth/register',
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'editor@example.com',
      password: 'secure-password',
      name: 'Editor Name'
    })
  }
);
```

### Backup and Restore

Regular backups are recommended:
1. Export `cms_content` table
2. Export `cms_revisions` table
3. Store securely with encryption

## Development

### Running Locally

```bash
npm install
npm run dev
```

### Building for Production

```bash
npm run build
```

### Database Migrations

Migrations are applied automatically. To view:

```bash
# List migrations
supabase migrations list

# Check migration status
supabase db remote status
```

## API Reference

### Authentication

**Login**
```
POST /cms-auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password"
}

Response:
{
  "user": { "id", "email", "name", "role" },
  "token": "jwt-token",
  "expires_at": "2024-01-01T12:00:00Z"
}
```

**Logout**
```
POST /cms-auth/logout
Authorization: Bearer {token}

Response:
{
  "success": true
}
```

### Content Management

**Get Page Content**
```
GET /cms-content/content?page_path=/about
Authorization: Bearer {token}

Response:
[
  {
    "id": "uuid",
    "page_path": "/about",
    "element_id": "heading.main",
    "content_type": "text",
    "content_value": "<h1>About Us</h1>",
    "selector": "h1.main",
    "version": 1
  }
]
```

**Save Content**
```
POST /cms-content/content
Authorization: Bearer {token}
Content-Type: application/json

{
  "page_path": "/",
  "element_id": "hero-heading",
  "content_type": "text",
  "content_value": "<h1>Welcome</h1>",
  "selector": "h1.hero"
}

Response:
{
  "id": "uuid",
  "page_path": "/",
  "element_id": "hero-heading",
  "version": 2,
  ...
}
```

## License

Proprietary - All rights reserved

## Support

For issues or questions, contact your development team.

---

**FlowEdit CMS** - Built with React, TypeScript, TipTap, Zustand, and Supabase
