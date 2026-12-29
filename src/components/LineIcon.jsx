function LineIcon({ name, className }) {
  const shapes = {
    practice: <><path d="M4 5.5h16v13H4z" /><path d="M8 9h8M8 12h8M8 15h5" /></>,
    tools: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" /><circle cx="15" cy="12" r="2" /><circle cx="7" cy="18" r="2" /></>,
    materials: <><path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z" /><path d="M8 19.5v-12a3 3 0 0 1 3-3M10 10h6M10 13h6" /></>,
    support: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-5.5A7.5 7.5 0 1 1 20 11.5Z" /><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" /></>,
    copilot: <><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" /></>,
    agent: <><circle cx="12" cy="5" r="2.5" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m10.9 7.3-3.8 8.4M13.1 7.3l3.8 8.4M8.5 18h7" /></>,
    azure: <><path d="M7.4 18.5h10a4.6 4.6 0 0 0 .6-9.2A6 6 0 0 0 6.6 8.2a5.2 5.2 0 0 0 .8 10.3Z" /><path d="m9 15 2-5 4 7" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shapes[name]}
    </svg>
  );
}

export default LineIcon;
