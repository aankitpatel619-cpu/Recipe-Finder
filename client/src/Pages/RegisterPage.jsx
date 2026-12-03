import React, { useState, useContext } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { register as registerService } from "../Services/authService";
import { AuthContext } from "../Context/AuthContext";
import {
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Snackbar,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import AuthCard from "../Components/AuthCard";

export default function RegisterPage() {
  const [formData, setformData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const handleChange = (e) => {
    if (error) setError(null);
    setformData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await registerService(formData);
      const token = data.token || data.data?.token;

      console.log("Registration successful", data);
      if (!token) throw new Error(data.Message);
      localStorage.setItem("token", token);
      login(data.user || data); // update auth state
      navigate("/", { replace: true });

      console.log("Registration successful", data);
    } catch (err) {
      setOpen(true);
      setError(
        err.message  || "An error occurred during registration."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthCard
        title="Create an account"
        subtitle="Save recipes and keep notes on the ones you love."
        onSubmit={handleSubmit}
        footer={
          <>
            Already have an account?{" "}
            <Link
              component={RouterLink}
              to="/login"
              underline="hover"
              sx={{ fontWeight: 600 }}
            >
              Log in
            </Link>
          </>
        }
      >
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          autoComplete="name"
          fullWidth
          required
          margin="normal"
        />

        <TextField
          label="Email address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="email"
          fullWidth
          required
          margin="normal"
        />

        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          name="password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="new-password"
          fullWidth
          required
          margin="normal"
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    onClick={() => setShowPassword((prev) => !prev)}
                    onMouseDown={(e) => e.preventDefault()}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={loading}
          sx={{ mt: 3 }}
        >
          {loading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            "Register"
          )}
        </Button>
      </AuthCard>
     <Snackbar
  open={open}
  autoHideDuration={6000}
  onClose={(event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  }}
  message={error}
  anchorOrigin={{ vertical: "top", horizontal: "right" }}
  sx={{
    top: { xs: 70, sm: 90 },     // moves it down
    right: { xs: 12, sm: 24 },
    left: "auto",                // stops it stretching across mobile
  }}
  slotProps={{
    content: {
      sx: {
        backgroundColor: "error.main",
        color: "white",
        width: "fit-content",    // box hugs the text
        minWidth: "unset",
        flexGrow: 0,             // MUI stretches it on mobile without this
        maxWidth: { xs: "80vw", sm: 400 },
        fontSize: { xs: "0.8rem", sm: "0.9rem" },
        py: { xs: 0.5, sm: 1 },
        px: { xs: 1.5, sm: 2 },
      },
    },
  }}
/>
    </>
  );
}
