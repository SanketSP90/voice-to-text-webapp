const startBtn = document.getElementById('click_to_convert');
const stopBtn = document.getElementById('stop_recognition');
const toggleDark = document.getElementById('toggle_dark');
const mic = document.getElementById('mic_icon');
const textArea = document.getElementById('convert_text');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!SpeechRecognition) {
  alert('Speech Recognition not supported. Use Chrome browser.');
} else {
  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';

  let finalTranscript = '';

  recognition.addEventListener('result', (e) => {
    let interimTranscript = '';
    for (let i = e.resultIndex; i < e.results.length; ++i) {
      const transcript = e.results[i][0].transcript;
      if (e.results[i].isFinal) {
        finalTranscript += transcript + ' ';
      } else {
        interimTranscript += transcript;
      }
    }
    textArea.value = finalTranscript + interimTranscript;
  });

  recognition.addEventListener('start', () => {
    mic.classList.add('recording');
  });

  recognition.addEventListener('end', () => {
    mic.classList.remove('recording');
  });

  startBtn.addEventListener('click', () => {
    finalTranscript = '';
    recognition.start();
  });

  stopBtn.addEventListener('click', () => {
    recognition.stop();
  });

  toggleDark.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
}
const downloadBtn = document.getElementById('download_transcript');

downloadBtn.addEventListener('click', () => {
  const transcriptText = textArea.value.trim();
  if (!transcriptText) {
    alert("Transcript is empty!");
    return;
  }

  const blob = new Blob([transcriptText], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'transcript.txt';
  link.click();

  URL.revokeObjectURL(url);
});
