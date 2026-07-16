Add-Type -AssemblyName System.Speech

$project = Split-Path -Parent $PSScriptRoot
$docs = Join-Path $project "docs"
$audio = Join-Path $docs "lantern-demo-narration.wav"
$video = Join-Path $docs "lantern-demo.mp4"

$narration = @"
Most AI tutors are optimized to produce an answer. But in learning, the explanation behind a wrong answer is often more useful than the answer itself. Lantern helps a teacher see the idea that made an incorrect response feel reasonable.

Here, a learner believes that division must always make a number smaller. Lantern starts from the problem and the learner's own reasoning. It does not reveal the final answer.

The analysis is generated through the OpenAI Responses API with GPT-5.6. Structured Outputs keep the diagnosis stable enough for the product interface. Lantern identifies the likely misconception, maps the learner's current idea to a missing conceptual bridge and a target model, then creates three Socratic questions and one small exercise.

The teacher view turns individual reasoning traces into class-level misconception clusters. Instead of reteaching an entire chapter, a teacher gets one focused next move for the largest conceptual need.

Lantern was built with Codex using GPT-5.6. Codex helped translate the product hypothesis into a full-stack React and Express prototype, implement the structured response schema, create responsive student and teacher views, add a safe no-key demo mode, and verify the experience on desktop and mobile.

Lantern does not replace teacher judgment. It makes student thinking visible, so the next question can be better than simply giving the answer.
"@

$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$englishVoice = $synth.GetInstalledVoices() | Where-Object { $_.VoiceInfo.Culture.Name -like "en-*" } | Select-Object -First 1
if ($englishVoice) {
    $synth.SelectVoice($englishVoice.VoiceInfo.Name)
}
$synth.Rate = -1
$synth.Volume = 100
$synth.SetOutputToWaveFile($audio)
$synth.Speak($narration)
$synth.Dispose()

$empty = Join-Path $docs "video-01-empty.png"
$result = Join-Path $docs "video-02-result.png"
$class = Join-Path $docs "video-03-class.png"

ffmpeg -y `
  -loop 1 -t 23 -i $empty `
  -loop 1 -t 43 -i $result `
  -loop 1 -t 30 -i $class `
  -i $audio `
  -filter_complex "[0:v]scale=1920:1080,setsar=1,fps=30[v0];[1:v]scale=1920:1080,setsar=1,fps=30[v1];[2:v]scale=1920:1080,setsar=1,fps=30[v2];[v0][v1][v2]concat=n=3:v=1:a=0[v]" `
  -map "[v]" -map 3:a `
  -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p `
  -c:a aac -b:a 192k -shortest -movflags +faststart $video

Write-Output $video
