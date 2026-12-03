import { useState, useContext } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { login as loginService } from "../Services/authService";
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

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleChange = (e) => {
    if (error) setError(null);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await loginService(formData);
      if (data.token) {
        const { token, ...userinfo } = data;
        localStorage.setItem("token", token);
        login(userinfo);
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      setOpen(true);
      setError(err.message || "An unexpected error occured. please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthCard
        title="Welcome back!"
        subtitle="Log in to see your saved recipes."
        onSubmit={handleSubmit}
        footer={
          <>
            New here?{" "}
            <Link
              component={RouterLink}
              to="/register"
              underline="hover"
              sx={{ fontWeight: 600 }}
            >
              Create an account
            </Link>
          </>
        }
      >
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
          autoComplete="current-password"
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
          {loading ? <CircularProgress size={24} color="inherit" /> : "Login"}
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
