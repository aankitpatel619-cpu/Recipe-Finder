import { useState } from "react";
import { Alert, Box, Button, Container, MenuItem, Stack, TextField, Typography } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import SendIcon from "@mui/icons-material/Send";
import { Leaf, LeafSprig } from "../Components/Leaf";
import SocialLinks from "../Components/SocialLinks";
import { COLORS } from "../theme";

// Replace with your real contact details
const CONTACT_INFO = [
  { label: "Our Address", value: "Chennai, Tamil Nadu, India", icon: <LocationOnIcon /> },
  { label: "Email Us", value: "hello@recipefinder.com", icon: <EmailIcon />, href: "mailto:hello@recipefinder.com" },
  { label: "Call Us", value: "+91 98765 43210", icon: <PhoneIcon />, href: "tel:+919876543210" },
];

const SUBJECTS = ["General question", "Recipe suggestion", "Report a problem", "Partnership"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

/** Envelope + paper plane illustration for the hero */
const EnvelopeArt = () => (
  <Box
    component="svg"
    viewBox="0 0 360 240"
    aria-hidden="true"
    sx={{ width: "100%", maxWidth: 380, display: "block" }}
  >
    <path
      d="M20 190C40 90 120 30 210 36c40 3 70 22 90 40"
      fill="none"
      stroke="#437a26"
      strokeWidth="2"
      strokeDasharray="6 7"
      strokeLinecap="round"
    />
    <g transform="rotate(-8 190 130)">
      <rect x="95" y="72" width="190" height="130" rx="18" fill="#5c9a2e" />
      <path d="M95 92c0-10 8-20 20-20h150c12 0 20 10 20 20l-95 62Z" fill="#437a26" />
      <path d="M105 84l85 58 85-58" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M105 192l60-50M275 192l-60-50" stroke="#fff" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
    </g>
    <g transform="translate(290 20) rotate(8)">
      <circle cx="24" cy="24" r="26" fill="#fff" opacity="0.9" />
      <path d="M8 22 44 8 32 42 24 28Z" fill="#437a26" />
      <path d="M24 28 44 8" stroke="#fff" strokeWidth="2" />
    </g>
  </Box>
);

const ContactPage = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSent(false);
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!form.email.trim()) next.email = "Enter your email address.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Write a message.";
    return next;
  };

  // No backend yet: send `form` to your API / email service here
  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSent(true);
    setForm(EMPTY_FORM);
  };

  return (
    <>
      {/* Hero */}
      <Box sx={{ position: "relative", overflow: "hidden" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Box
            sx={{
              display: "grid",
              alignItems: "center",
              gap: 3,
              gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" },
            }}
          >
            <Box>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 2,
                  py: 0.75,
                  mb: 2,
                  borderRadius: 999,
                  bgcolor: COLORS.mint,
                  color: "primary.dark",
                  fontWeight: 600,
                }}
              >
                <Box sx={{ position: "relative", width: 20, height: 20 }}>
                  <Leaf size={20} color="#437a26" rotate={35} sx={{ position: "absolute", inset: 0 }} />
                </Box>
                Get in touch
              </Box>
              <Typography
                component="h1"
                sx={{ fontWeight: 800, lineHeight: 1.05, fontSize: { xs: "3rem", md: "4.25rem" }, color: "text.primary" }}
              >
                Contact{" "}
                <Box component="span" sx={{ color: "primary.main" }}>
                  Us
                </Box>
              </Typography>
              <Typography sx={{ mt: 2, fontSize: "1.3rem", lineHeight: 1.5, color: "text.primary", maxWidth: 420 }}>
                We&rsquo;d love to hear from you! Feel free to reach out anytime.
              </Typography>
            </Box>

            <Box sx={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <EnvelopeArt />
              <LeafSprig size={80} rotate={8} sx={{ right: { xs: 0, md: -10 }, bottom: -10 }} />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Info + form */}
      <Box sx={{ bgcolor: "rgba(255,255,255,0.65)", py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gap: { xs: 5, md: 6 },
              alignItems: "start",
              gridTemplateColumns: { xs: "1fr", md: "0.8fr 1.2fr" },
            }}
          >
            {/* Contact details */}
            <Box>
              <Typography component="h2" sx={{ fontWeight: 700, fontSize: "1.4rem", mb: 2.5 }}>
                Contact information
              </Typography>
              <Stack spacing={1.75} component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
                {CONTACT_INFO.map((item) => (
                  <Box
                    component="li"
                    key={item.label}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      px: 2.5,
                      py: 1.75,
                      borderRadius: 4,
                      bgcolor: COLORS.mint,
                    }}
                  >
                    <Box sx={{ color: "primary.main", display: "flex" }}>{item.icon}</Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 600 }}>{item.label}</Typography>
                      {item.href ? (
                        <Typography
                          component="a"
                          href={item.href}
                          sx={{ color: "text.secondary", textDecoration: "none", wordBreak: "break-word", "&:hover": { textDecoration: "underline" } }}
                        >
                          {item.value}
                        </Typography>
                      ) : (
                        <Typography sx={{ color: "text.secondary" }}>{item.value}</Typography>
                      )}
                    </Box>
                  </Box>
                ))}
              </Stack>

              <Typography component="h2" sx={{ fontWeight: 700, fontSize: "1.4rem", mt: 4, mb: 2 }}>
                Follow us
              </Typography>
              <SocialLinks variant="light" />

              <Typography
                aria-hidden="true"
                sx={{
                  mt: 4,
                  fontFamily: '"Caveat", cursive',
                  fontWeight: 600,
                  fontSize: "2rem",
                  color: "primary.dark",
                  display: { xs: "none", md: "block" },
                }}
              >
                Good Food. Good Mood.
              </Typography>
            </Box>

            {/* Message form */}
            <Box
              component="form"
              noValidate
              onSubmit={handleSubmit}
              sx={{
                p: { xs: 2.5, md: 4 },
                borderRadius: 5,
                bgcolor: "common.white",
                border: 1,
                borderColor: "divider",
                boxShadow: "0 14px 40px rgba(38,69,35,0.1)",
              }}
            >
              <Typography component="h2" sx={{ fontWeight: 700, fontSize: "1.4rem", mb: 3 }}>
                Send us a message
              </Typography>

              {sent && (
                <Alert severity="success" role="status" sx={{ mb: 3, borderRadius: 3 }}>
                  Thanks for your message. We&rsquo;ll get back to you soon.
                </Alert>
              )}

              <Stack spacing={2.5}>
                <Box sx={{ display: "grid", gap: 2.5, gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" } }}>
                  <TextField
                    label="Your name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                  />
                  <TextField
                    label="Your email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                  />
                </Box>

                <TextField select label="Subject" name="subject" value={form.subject} onChange={handleChange}>
                  {SUBJECTS.map((s) => (
                    <MenuItem key={s} value={s}>
                      {s}
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  label="Your message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  multiline
                  minRows={5}
                  placeholder="Type your message..."
                  error={Boolean(errors.message)}
                  helperText={errors.message}
                />

                <Box sx={{ textAlign: "center", pt: 1 }}>
                  <Button type="submit" variant="contained" size="large" startIcon={<SendIcon />} sx={{ px: 5 }}>
                    Send message
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default ContactPage;
