import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { YoutubeTranscript } from 'youtube-transcript';
import { generateOllamaInsights } from '@/lib/ai/ollama';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ data: null, error: 'Unauthorized' }, { status: 401 });
    }

    const { url } = await request.json();
    if (!url || !url.includes('youtube.com') && !url.includes('youtu.be')) {
      return NextResponse.json({ data: null, error: 'Valid YouTube URL required' }, { status: 400 });
    }

    // 1. Fetch Transcript
    let transcriptItems;
    try {
      transcriptItems = await YoutubeTranscript.fetchTranscript(url);
    } catch (e: any) {
      console.error('Transcript Error:', e);
      return NextResponse.json({ data: null, error: 'Could not fetch transcript. The video might not have English subtitles.' }, { status: 400 });
    }

    // 2. Process Text (Limit to ~6000 words to not blow up local memory)
    const fullText = transcriptItems.map(t => t.text).join(' ').slice(0, 35000); 

    if (fullText.length < 50) {
      return NextResponse.json({ data: null, error: 'Transcript is too short or empty.' }, { status: 400 });
    }

    // 3. Prompt Ollama
    const prompt = `You are a strategic intelligence engine. Analyze the following video transcript.
Extract the main topic of the video in exactly ONE short phrase (max 6 words).
Then, provide 2 highly actionable takeaway tasks for the founder to execute.
Format your output exactly as:
TOPIC: [Your short phrase]
TASKS: [Takeaway 1] | [Takeaway 2]

Transcript snippet:
"${fullText}"`;

    const aiResponse = await generateOllamaInsights(prompt, 'qwen3:8b');
    
    // Attempt to parse out the TOPIC
    const topicMatch = aiResponse.match(/TOPIC:\s*(.*)/i);
    const parsedTopic = topicMatch ? topicMatch[1].trim() : 'AI/Tech Strategy Video';

    // 4. Save to Database as AI Learning KPI
    const { data: activityData, error: dbError } = await supabase
      .from('activities')
      .insert({
        user_id: user.id,
        date: new Date().toISOString().split('T')[0],
        category: 'ai_learning',
        type: 'topic',
        value: 1,
        notes: `Learned: ${parsedTopic}. AI Summary: ${aiResponse.replace(/\n/g, ' ')}`,
      })
      .select()
      .single();

    if (dbError) {
      return NextResponse.json({ data: null, error: 'Failed to save to database' }, { status: 500 });
    }

    return NextResponse.json({ 
      data: { 
        title: parsedTopic, 
        raw_insights: aiResponse 
      }, 
      error: null 
    }, { status: 201 });

  } catch (e: any) {
    console.error('YouTube Processing Error:', e);
    return NextResponse.json({ data: null, error: 'Internal engine error during processing' }, { status: 500 });
  }
}
