import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const noCacheHeaders = {
  ...corsHeaders,
  'Content-Type': 'application/json',
  'Cache-Control': 'no-cache, no-store, must-revalidate',
  'Pragma': 'no-cache',
  'Expires': '0',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const { data: session } = await supabase
      .from('admin_sessions')
      .select('user_id')
      .eq('token', token)
      .gt('expires_at', new Date().toISOString())
      .maybeSingle();

    if (!session) {
      return new Response(
        JSON.stringify({ error: 'Invalid or expired token' }),
        {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const url = new URL(req.url);
    const path = url.pathname;

    if (path.endsWith('/content') && req.method === 'GET') {
      const pagePath = url.searchParams.get('page_path');

      const query = supabase.from('cms_content').select('*');
      
      if (pagePath) {
        query.eq('page_path', pagePath);
      }

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      console.log(`[API] Returning ${data?.length || 0} content items for page: ${pagePath}`);

      return new Response(
        JSON.stringify(data || []),
        {
          status: 200,
          headers: noCacheHeaders,
        }
      );
    }

    if (path.endsWith('/content') && req.method === 'POST') {
      const body = await req.json();
      const { page_path, element_id, content_type, content_value, selector } = body;

      console.log(`[API] Saving content:`, {
        page_path,
        element_id,
        content_type,
        content_preview: content_value.substring(0, 50) + '...',
      });

      const { data: existing } = await supabase
        .from('cms_content')
        .select('*')
        .eq('page_path', page_path)
        .eq('element_id', element_id)
        .maybeSingle();

      if (existing) {
        await supabase.from('cms_revisions').insert({
          content_id: existing.id,
          version: existing.version,
          content_value: existing.content_value,
          changed_by: session.user_id,
        });

        const { data: updated, error } = await supabase
          .from('cms_content')
          .update({
            content_value,
            version: existing.version + 1,
            updated_by: null,
            updated_at: new Date().toISOString(),
          })
          .eq('id', existing.id)
          .select()
          .single();

        if (error) {
          throw error;
        }

        console.log(`[API] Content updated successfully:`, {
          id: updated.id,
          element_id,
          version: updated.version,
          updated_at: updated.updated_at,
        });

        return new Response(
          JSON.stringify(updated),
          {
            status: 200,
            headers: noCacheHeaders,
          }
        );
      } else {
        const { data: newContent, error } = await supabase
          .from('cms_content')
          .insert({
            page_path,
            element_id,
            content_type,
            content_value,
            selector,
            version: 1,
            updated_by: null,
          })
          .select()
          .single();

        if (error) {
          throw error;
        }

        console.log(`[API] New content created:`, {
          id: newContent.id,
          element_id,
          version: newContent.version,
        });

        return new Response(
          JSON.stringify(newContent),
          {
            status: 201,
            headers: noCacheHeaders,
          }
        );
      }
    }

    if (path.includes('/content/') && req.method === 'GET') {
      const contentId = path.split('/content/')[1];
      
      const { data: revisions, error } = await supabase
        .from('cms_revisions')
        .select('*')
        .eq('content_id', contentId)
        .order('version', { ascending: false });

      if (error) {
        throw error;
      }

      return new Response(
        JSON.stringify(revisions || []),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({ error: 'Not found' }),
      {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});