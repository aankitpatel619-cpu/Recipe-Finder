import { IconButton, Stack } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

// Replace these with your own profiles
export const SOCIALS = [
  { label: "GitHub", icon: <GitHubIcon />, href: "https://github.com/" },
  { label: "YouTube", icon: <YouTubeIcon />, href: "https://youtube.com/" },
  { label: "Instagram", icon: <InstagramIcon />, href: "https://instagram.com/" },
  { label: "LinkedIn", icon: <LinkedInIcon />, href: "https://linkedin.com/" },
];

/**
 * Row of social icon buttons.
 * variant="dark"  -> for the dark footer (translucent white buttons)
 * variant="light" -> for light pages (solid green buttons)
 */
const SocialLinks = ({ variant = "light", size = 44 }) => {
  const dark = variant === "dark";
  return (
    <Stack direction="row" spacing={1.5}>
      {SOCIALS.map((s) => (
        <IconButton
          key={s.label}
          component="a"
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          sx={{
            width: size,
            height: size,
            color: "common.white",
            bgcolor: dark ? "rgba(255,255,255,0.12)" : "primary.main",
            "&:hover": {
              bgcolor: dark ? "rgba(255,255,255,0.24)" : "primary.dark",
              color: dark ? "#8cc152" : "common.white",
            },
          }}
        >
          {s.icon}
        </IconButton>
      ))}
    </Stack>
  );
};

export default SocialLinks;
