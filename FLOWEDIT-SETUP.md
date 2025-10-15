# FlowEdit CMS - Setup Guide

This guide will help you set up FlowEdit CMS on your Bolt website in 5 minutes.

## Prerequisites

- Supabase project is already configured
- Environment variables are set in `.env`
- Node.js and npm are installed

## Step 1: Create Your First Admin User

You need to create a CMS user before you can log in. Use the registration endpoint:

### Option A: Using curl

```bash
curl -X POST \
  "YOUR_SUPABASE_URL/functions/v1/cms-auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "YourSecurePassword123!",
    "name": "Admin User"
  }'
```

### Option B: Using JavaScript in Browser Console

```javascript
fetch('YOUR_SUPABASE_URL/functions/v1/cms-auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'admin@example.com',
    password: 'YourSecurePassword123!',
    name: 'Admin User'
  })
})
  .then(res => res.json())
  .then(console.log);
```

### Option C: Using Postman or Insomnia

1. Create a POST request
2. URL: `YOUR_SUPABASE_URL/functions/v1/cms-auth/register`
3. Headers: `Content-Type: application/json`
4. Body:
```json
{
  "email": "admin@example.com",
  "password": "YourSecurePassword123!",
  "name": "Admin User"
}
```

**Important:** Replace `YOUR_SUPABASE_URL` with your actual Supabase URL from `.env`

## Step 2: Start Your Development Server

```bash
npm run dev
```

## Step 3: Access the CMS

1. Open your website in a browser
2. Look for the floating circular button in the bottom-right corner
3. It will say "Edit site" when you hover over it
4. Click the button

## Step 4: Log In

1. A login modal will appear
2. Enter your email and password
3. (Optional) Check "Remember me" to stay logged in for 2 hours
4. Click "Login"

## Step 5: Start Editing

### Editing Text

1. Click on any text element (headings, paragraphs, etc.)
2. A rich text editor will appear with a toolbar
3. Use the toolbar to:
   - Make text **bold** or *italic*
   - Change heading levels (H1-H6)
   - Add bullet or numbered lists
   - Insert links
4. Click outside the editor to finish
5. Your changes are auto-saved every 3 seconds

### Editing Images

1. Click on any image
2. Choose between two options:
   - **Upload File**: Drag & drop or browse for an image
   - **From URL**: Paste an image URL
3. Preview your image
4. Click "Replace Image"

### Saving Your Work

- Changes auto-save every 3 seconds
- Watch the toolbar for "X unsaved changes"
- Click "Save Changes" to manually save
- Green "Changes saved" message confirms success

## Troubleshooting

### "Edit site" button not visible

**Solution:** The button only appears after you log in the first time. Open browser console and verify the session.

### Can't log in

1. Verify you created a user in Step 1
2. Check that your Supabase URL and keys are correct in `.env`
3. Check browser console for errors
4. Try clearing localStorage: `localStorage.clear()`

### Content not saving

1. Check that your session hasn't expired (2 hours)
2. Verify internet connection
3. Check browser console for errors
4. Try logging out and back in

### Elements not editable

FlowEdit automatically detects these elements:
- Headings (h1, h2, h3, h4, h5, h6)
- Paragraphs (p)
- Spans, Links (a)
- List items (li)
- Table cells (td, th)
- Images (img)

Custom components may need data attributes to be editable.

## Security Recommendations

### Production Setup

1. **Strong Passwords**: Use passwords with at least 12 characters, including uppercase, lowercase, numbers, and symbols

2. **Limit User Access**: Only create accounts for trusted team members

3. **Regular Backups**: Backup your `cms_content` and `cms_revisions` tables weekly

4. **Monitor Sessions**: Check `cms_sessions` table for suspicious activity

5. **Use HTTPS**: Ensure your site is served over HTTPS in production

## Managing Users

### Create Additional Users

Use the same registration endpoint from Step 1 with different credentials.

### User Roles

- **admin**: Full access (currently not differentiated from editor)
- **editor**: Full editing access

### Remove User Access

Delete the user from `cms_users` table:

```sql
DELETE FROM cms_users WHERE email = 'user@example.com';
```

## Advanced Features

### Content Versioning

Every change creates a new version. View history:

```sql
SELECT * FROM cms_revisions
WHERE content_id = 'YOUR_CONTENT_ID'
ORDER BY version DESC;
```

### Restore Previous Version

```sql
-- Get old version
SELECT content_value FROM cms_revisions
WHERE content_id = 'ID' AND version = 5;

-- Update current content
UPDATE cms_content
SET content_value = 'OLD_VALUE'
WHERE id = 'ID';
```

## Keyboard Shortcuts (Text Editor)

- `Ctrl/Cmd + B` - Bold
- `Ctrl/Cmd + I` - Italic
- `Ctrl/Cmd + Shift + 1-6` - Heading levels
- `Ctrl/Cmd + Shift + 7` - Ordered list
- `Ctrl/Cmd + Shift + 8` - Bullet list

## Performance Tips

1. **Close CMS When Done**: Click the edit button again to close the overlay
2. **Save Frequently**: Don't rely only on auto-save for major changes
3. **Use Smaller Images**: Optimize images before uploading
4. **Clear Old Sessions**: Run this query weekly:

```sql
DELETE FROM cms_sessions WHERE expires_at < NOW();
```

## Getting Help

### Check Logs

1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Look for error messages in red

### Common Error Messages

- **"Invalid credentials"**: Wrong email or password
- **"Invalid or expired token"**: Session expired, log in again
- **"Unauthorized"**: Session is invalid, log in again
- **"Request failed"**: Network issue or server error

### Database Access

You can view your content directly in Supabase:

1. Go to Supabase Dashboard
2. Click "Table Editor"
3. View `cms_content` for current content
4. View `cms_revisions` for history

## Next Steps

1. Customize your website content using FlowEdit
2. Create additional users for your team
3. Set up regular backups
4. Monitor the `cms_sessions` table for security

## Support Resources

- Full documentation: `FLOWEDIT-README.md`
- Database schema: Check migration files
- API documentation: See README API Reference section

---

**You're all set!** Start editing your website content with FlowEdit CMS.
