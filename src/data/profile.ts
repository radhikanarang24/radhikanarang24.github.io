export const profile = {
  name: "Radhika",
  email: "radhikanarang24@gmail.com",
  linkedin: "https://www.linkedin.com/in/narang-radhika/",
  github: "https://github.com/radhikanarang24",
} as const;
export const emailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;
