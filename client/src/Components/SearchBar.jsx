import React, { useState } from "react";
import { Button, IconButton, InputBase, Paper } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";


const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

return (
      <Paper
      component="form"
      role="search"
      onSubmit={handleSubmit}
      elevation={0}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        pl: 2.5,
        pr: 0.75,
        py: 0.75,
        borderRadius: 999,
        border: "1px solid rgba(67,122,38,0.25)",
        boxShadow: "0 10px 30px rgba(38,69,35,0.12)",
        "&:focus-within": {
          borderColor: "primary.main",
          boxShadow: "0 0 0 3px rgba(67,122,38,0.22), 0 10px 30px rgba(38,69,35,0.12)",
        },
      }}
    >
      <SearchIcon sx={{ color: "primary.dark" }} />
      <InputBase
        fullWidth
        placeholder="Search for recipes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        slotProps={{ input: { "aria-label": "Search for recipes" } }}
        sx={{ fontSize: "1.05rem", py: 0.5 }}
      />
      {query && (
        <IconButton aria-label="Clear search" onClick={() => setQuery("")} size="small">
          <ClearIcon fontSize="small" />
        </IconButton>
      )}
      <Button
        type="submit"
        variant="contained"
        aria-label="Search"
        sx={{ minWidth: 0, width: { xs: 52, sm: 64 }, height: 48, px: 0 }}
      >
        <SearchIcon />
      </Button>
    </Paper>

);
};

export default SearchBar;
