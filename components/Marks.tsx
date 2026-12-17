export const PythonMark = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
    <path d="M24 5c-9 0-8.5 4-8.5 4v4.2H24v1.3H11.6S6 14 6 23.2s4.9 8.8 4.9 8.8H14v-4.3s-.3-4.9 4.8-4.9h8.3s4.6.1 4.6-4.5V9.8S32.5 5 24 5Zm-4.6 2.7a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Z" fill="#3b82c4" />
    <path d="M24 43c9 0 8.5-4 8.5-4v-4.2H24v-1.3h12.4S42 34 42 24.8 37.100 16 37.100 16H34v4.300s.3 4.900-4.800 4.900h-8.300s-4.600-.1-4.600 4.500v6.500S15.500 43 24 43Zm4.600-2.700a1.600 1.600 0 1 1 0-3.200 1.600 1.600 0 0 1 0 3.200Z" fill="#f7c948" />
  </svg>
);
export const OpenCVMark = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" strokeWidth="7" strokeLinecap="butt" aria-hidden>
    <path d="M24 4a10 10 0 1 1-7 17" stroke="#e5484d" />
    <path d="M9 36a10 10 0 1 1 14 4" stroke="#30a46c" transform="translate(0 -1)" />
    <path d="M41 36a10 10 0 1 0-14 4" stroke="#3b82f6" transform="translate(0 -1)" />
  </svg>
);
export const MediaPipeMark = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
    <path d="M5 40V14l9 12V8l9 14V8l9 14 4-6v24h-8V30l-5 6-5-8-5 8-4-6v10H5Z" fill="#3aa0ff" fillOpacity=".9" />
  </svg>
);
export const MaLogo = ({ size = 34 }: { size?: number }) => (
  <svg width={size * 1.5} height={size} viewBox="0 0 66 44" aria-hidden>
    <defs><linearGradient id="malogo" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1e3a6b" /><stop offset="1" stopColor="#3aa0ff" /></linearGradient></defs>
    <path d="M3 40 14 6l10 24L34 6l11 34h-7l-5-17-9 21-9-21-5 17H3Z" fill="url(#malogo)" />
    <path d="M42 40 53 8l11 32h-7l-1.800-6h-4.400L48.500 40H42Zm9-11h4.200L53 22l-2 7Z" fill="url(#malogo)" fillOpacity=".85" />
  </svg>
);
