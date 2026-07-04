import { getWhatsAppLink } from '../config/whatsapp'

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with RoiLink Services on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform duration-200 hover:scale-105 active:scale-95 sm:bottom-8 sm:right-8"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/60" />
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.386.702 4.607 1.912 6.474L4 29l7.72-1.874A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.8a9.75 9.75 0 0 1-4.98-1.365l-.357-.213-4.583 1.113 1.13-4.47-.232-.366A9.76 9.76 0 0 1 5.2 15c0-5.95 4.85-10.8 10.804-10.8 5.95 0 10.796 4.85 10.796 10.8s-4.846 10.8-10.796 10.8Zm5.93-8.09c-.325-.163-1.923-.95-2.222-1.058-.298-.108-.515-.163-.732.163-.217.325-.84 1.057-1.03 1.275-.19.217-.38.244-.706.081-.325-.163-1.373-.505-2.615-1.611-.967-.862-1.62-1.927-1.81-2.252-.19-.325-.02-.5.143-.663.147-.146.325-.38.488-.57.163-.19.217-.325.325-.542.108-.217.054-.407-.027-.57-.081-.163-.732-1.763-1.003-2.414-.264-.634-.532-.548-.732-.558l-.624-.011a1.198 1.198 0 0 0-.868.407c-.298.325-1.138 1.112-1.138 2.712 0 1.6 1.165 3.145 1.328 3.362.163.217 2.293 3.5 5.556 4.91.777.336 1.383.536 1.856.686.78.248 1.489.213 2.05.13.626-.094 1.923-.786 2.194-1.545.27-.76.27-1.41.19-1.546-.081-.135-.298-.217-.623-.38Z" />
      </svg>
    </a>
  )
}
