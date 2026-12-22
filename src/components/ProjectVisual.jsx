export default function ProjectVisual({ type }) {
  if (type === 'xray') {
    if (type === 'heart') {
    return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="26" y="24" width="144" height="98" rx="10" fill="#1E293B" stroke="#334155" />
        <path d="M40 94 L66 78 L92 84 L118 52 L144 42" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="118" cy="52" r="4" fill="#34D399" />
        <circle cx="144" cy="42" r="4" fill="#34D399" />
        <rect x="184" y="24" width="150" height="98" rx="10" fill="#111827" stroke="#334155" />
        <text x="198" y="52" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="11">70% → 90%+ Acc</text>
        <text x="198" y="72" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Random Forest + LR</text>
        <text x="198" y="90" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">EDA &amp; Outlier Removal</text>
        <text x="198" y="108" fill="#818CF8" fontFamily="JetBrains Mono, monospace" fontSize="10">Hyperparameter Tuned</text>
      </svg>
    );
  }
  return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="24" y="16" width="110" height="114" rx="10" fill="#1E293B" stroke="#334155" />
        <path d="M78 30 L78 70 L68 116 M78 70 L92 114" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
        <circle cx="78" cy="70" r="20" stroke="#22D3EE" strokeWidth="2" strokeDasharray="4 3" fill="rgba(34,211,238,0.12)" />
        <rect x="156" y="26" width="180" height="94" rx="10" fill="#111827" stroke="#334155" />
        <text x="172" y="52" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="11">ResNet50 Multi-Task</text>
        <rect x="172" y="66" width="144" height="8" rx="4" fill="#1E293B" />
        <rect x="172" y="66" width="118" height="8" rx="4" fill="#4F46E5" />
        <text x="172" y="90" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Stanford MURA · Weighted</text>
        <text x="172" y="106" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="10">FastAPI + Flutter App</text>
      </svg>
    );
  }
  if (type === 'satellite') {
    if (type === 'heart') {
    return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="26" y="24" width="144" height="98" rx="10" fill="#1E293B" stroke="#334155" />
        <path d="M40 94 L66 78 L92 84 L118 52 L144 42" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="118" cy="52" r="4" fill="#34D399" />
        <circle cx="144" cy="42" r="4" fill="#34D399" />
        <rect x="184" y="24" width="150" height="98" rx="10" fill="#111827" stroke="#334155" />
        <text x="198" y="52" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="11">70% → 90%+ Acc</text>
        <text x="198" y="72" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Random Forest + LR</text>
        <text x="198" y="90" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">EDA &amp; Outlier Removal</text>
        <text x="198" y="108" fill="#818CF8" fontFamily="JetBrains Mono, monospace" fontSize="10">Hyperparameter Tuned</text>
      </svg>
    );
  }
  return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="28" y="18" width="124" height="110" rx="10" fill="#1E293B" stroke="#334155" />
        <path d="M28 84 Q70 53 152 70 L152 128 L28 128 Z" fill="#065F46" opacity="0.8" />
        <path d="M28 50 Q92 30 152 48 L152 70 Q70 53 28 84 Z" fill="#0284C7" opacity="0.65" />
        <circle cx="62" cy="46" r="4" fill="#FBBF24" />
        <circle cx="110" cy="62" r="4" fill="#22D3EE" />
        <circle cx="84" cy="100" r="4" fill="#34D399" />
        <rect x="170" y="26" width="166" height="94" rx="10" fill="#111827" stroke="#334155" />
        <text x="184" y="52" fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="11">MobileNetV2 U-Net</text>
        <text x="184" y="72" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Sparse Point Supervision</text>
        <text x="184" y="90" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Custom Masked Loss</text>
        <text x="184" y="108" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="10">mIoU · Dice/F1 · Acc</text>
      </svg>
    );
  }
  if (type === 'cctv') {
    if (type === 'heart') {
    return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="26" y="24" width="144" height="98" rx="10" fill="#1E293B" stroke="#334155" />
        <path d="M40 94 L66 78 L92 84 L118 52 L144 42" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="118" cy="52" r="4" fill="#34D399" />
        <circle cx="144" cy="42" r="4" fill="#34D399" />
        <rect x="184" y="24" width="150" height="98" rx="10" fill="#111827" stroke="#334155" />
        <text x="198" y="52" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="11">70% → 90%+ Acc</text>
        <text x="198" y="72" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Random Forest + LR</text>
        <text x="198" y="90" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">EDA &amp; Outlier Removal</text>
        <text x="198" y="108" fill="#818CF8" fontFamily="JetBrains Mono, monospace" fontSize="10">Hyperparameter Tuned</text>
      </svg>
    );
  }
  return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="26" y="20" width="144" height="106" rx="10" fill="#1E293B" stroke="#334155" />
        <rect x="44" y="40" width="52" height="68" rx="4" stroke="#F43F5E" strokeWidth="2" fill="rgba(244,63,94,0.12)" />
        <text x="44" y="36" fill="#FB7185" fontFamily="JetBrains Mono, monospace" fontSize="9">THREAT</text>
        <rect x="108" y="52" width="46" height="56" rx="4" stroke="#22D3EE" strokeWidth="2" fill="rgba(34,211,238,0.1)" />
        <text x="108" y="48" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="9">TRACKED</text>
        <rect x="184" y="26" width="152" height="94" rx="10" fill="#111827" stroke="#334155" />
        <text x="198" y="52" fill="#818CF8" fontFamily="JetBrains Mono, monospace" fontSize="11">YOLOv8 + OpenCV</text>
        <text x="198" y="72" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">RTSP Stream Handling</text>
        <text x="198" y="90" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Frame Extraction</text>
        <text x="198" y="108" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="10">Threat Identification</text>
      </svg>
    );
  }
  if (type === 'gemma') {
    if (type === 'heart') {
    return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="26" y="24" width="144" height="98" rx="10" fill="#1E293B" stroke="#334155" />
        <path d="M40 94 L66 78 L92 84 L118 52 L144 42" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="118" cy="52" r="4" fill="#34D399" />
        <circle cx="144" cy="42" r="4" fill="#34D399" />
        <rect x="184" y="24" width="150" height="98" rx="10" fill="#111827" stroke="#334155" />
        <text x="198" y="52" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="11">70% → 90%+ Acc</text>
        <text x="198" y="72" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Random Forest + LR</text>
        <text x="198" y="90" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">EDA &amp; Outlier Removal</text>
        <text x="198" y="108" fill="#818CF8" fontFamily="JetBrains Mono, monospace" fontSize="10">Hyperparameter Tuned</text>
      </svg>
    );
  }
  return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="30" y="24" width="118" height="98" rx="12" fill="#1E293B" stroke="#06B6D4" />
        <text x="48" y="64" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="12">Gemma-3B</text>
        <text x="48" y="84" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Quantized iOS</text>
        <path d="M148 73 L182 73" stroke="#34D399" strokeWidth="2" strokeDasharray="3 3" />
        <rect x="182" y="24" width="148" height="98" rx="12" fill="#111827" stroke="#334155" />
        <text x="198" y="54" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="11">Calorie Estimator</text>
        <text x="198" y="76" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Local VLM Inference</text>
        <text x="198" y="96" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Resource-Constrained</text>
      </svg>
    );
  }
  if (type === 'rag') {
    if (type === 'heart') {
    return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="26" y="24" width="144" height="98" rx="10" fill="#1E293B" stroke="#334155" />
        <path d="M40 94 L66 78 L92 84 L118 52 L144 42" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="118" cy="52" r="4" fill="#34D399" />
        <circle cx="144" cy="42" r="4" fill="#34D399" />
        <rect x="184" y="24" width="150" height="98" rx="10" fill="#111827" stroke="#334155" />
        <text x="198" y="52" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="11">70% → 90%+ Acc</text>
        <text x="198" y="72" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Random Forest + LR</text>
        <text x="198" y="90" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">EDA &amp; Outlier Removal</text>
        <text x="198" y="108" fill="#818CF8" fontFamily="JetBrains Mono, monospace" fontSize="10">Hyperparameter Tuned</text>
      </svg>
    );
  }
  return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="26" y="32" width="84" height="82" rx="10" fill="#1E293B" stroke="#4F46E5" />
        <text x="40" y="70" fill="#A5B4FC" fontFamily="JetBrains Mono, monospace" fontSize="10">Oracle</text>
        <text x="40" y="86" fill="#E2E8F0" fontFamily="JetBrains Mono, monospace" fontSize="10">AI Studio</text>
        <path d="M110 73 L138 73" stroke="#22D3EE" strokeWidth="2" strokeDasharray="3 3" />
        <rect x="138" y="32" width="84" height="82" rx="10" fill="#1E293B" stroke="#06B6D4" />
        <text x="154" y="70" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="10">VectorDB</text>
        <text x="154" y="86" fill="#E2E8F0" fontFamily="JetBrains Mono, monospace" fontSize="10">RAG Engine</text>
        <path d="M222 73 L250 73" stroke="#34D399" strokeWidth="2" strokeDasharray="3 3" />
        <rect x="250" y="32" width="84" height="82" rx="10" fill="#1E293B" stroke="#10B981" />
        <text x="264" y="70" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="10">FastAPI</text>
        <text x="264" y="86" fill="#E2E8F0" fontFamily="JetBrains Mono, monospace" fontSize="10">+ React UI</text>
      </svg>
    );
  }
  if (type === 'heart') {
    return (
      <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
        <rect x="26" y="24" width="144" height="98" rx="10" fill="#1E293B" stroke="#334155" />
        <path d="M40 94 L66 78 L92 84 L118 52 L144 42" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="118" cy="52" r="4" fill="#34D399" />
        <circle cx="144" cy="42" r="4" fill="#34D399" />
        <rect x="184" y="24" width="150" height="98" rx="10" fill="#111827" stroke="#334155" />
        <text x="198" y="52" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="11">70% → 90%+ Acc</text>
        <text x="198" y="72" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">Random Forest + LR</text>
        <text x="198" y="90" fill="#CBD5E1" fontFamily="JetBrains Mono, monospace" fontSize="10">EDA &amp; Outlier Removal</text>
        <text x="198" y="108" fill="#818CF8" fontFamily="JetBrains Mono, monospace" fontSize="10">Hyperparameter Tuned</text>
      </svg>
    );
  }
  return (
    <svg width="320" height="132" viewBox="0 0 360 146" fill="none">
      <rect x="26" y="32" width="88" height="82" rx="10" fill="#1E293B" stroke="#06B6D4" />
      <text x="42" y="70" fill="#22D3EE" fontFamily="JetBrains Mono, monospace" fontSize="10">Flutter +</text>
      <text x="42" y="86" fill="#E2E8F0" fontFamily="JetBrains Mono, monospace" fontSize="10">Agora RTC</text>
      <path d="M114 73 L142 73" stroke="#22D3EE" strokeWidth="2" strokeDasharray="3 3" />
      <rect x="142" y="32" width="84" height="82" rx="10" fill="#1E293B" stroke="#4F46E5" />
      <text x="158" y="70" fill="#A5B4FC" fontFamily="JetBrains Mono, monospace" fontSize="10">FastAPI</text>
      <text x="158" y="86" fill="#E2E8F0" fontFamily="JetBrains Mono, monospace" fontSize="10">Audio Pipe</text>
      <path d="M226 73 L254 73" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
      <rect x="254" y="32" width="80" height="82" rx="10" fill="#1E293B" stroke="#F59E0B" />
      <text x="266" y="70" fill="#FCD34D" fontFamily="JetBrains Mono, monospace" fontSize="10">OpenAI</text>
      <text x="266" y="86" fill="#E2E8F0" fontFamily="JetBrains Mono, monospace" fontSize="10">STT / TTS</text>
    </svg>
  );
}
