export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/15552345678"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center justify-center"
    >
      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 12.008 0c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 12.002-11.95 12.002-1.999-.001-3.963-.5-5.717-1.448L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.864.001-2.641-1.023-5.123-2.885-6.987C16.53 1.89 14.05 .867 11.41 .867c-5.444 0-9.866 4.415-9.87 9.865-.001 1.77.463 3.5 1.34 5.011l-.1 1.366-.333 1.216 1.248-.327 1.353-.086z"/>
      </svg>
    </a>
  );
}