import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from '@mui/material/Button';
import { Link, NavLink } from "react-router";


function Login() {
  return (
    <div className="flex items-center justify-center min-h-3/4 min-h-[calc(100vh-128px)]">
    <div className="grid gap-4 w-full max-w-sm p-6 border rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-bold text-center">Login</h2>
  
      <TextField
        label="Email"
        variant="outlined"
        fullWidth
      />
      <TextField
        label="Password"
        type="password"
        variant="outlined"
        fullWidth
      />
  
      <Button
        variant="contained"
        color="primary"
        fullWidth
      >
        Login
      </Button>
  
      <span className="text-gray-700 text-sm text-center">
        Don't have an account?{' '}
        <Link
          to="/register"
          className="text-green-600 font-semibold hover:text-green-800 underline transition-colors duration-200"
        >
          Signup here!
        </Link>
      </span>
    </div>
  </div>
  
  
  );
}

export default Login;