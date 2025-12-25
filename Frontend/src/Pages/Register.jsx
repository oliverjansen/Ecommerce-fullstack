import TextField from "@mui/material/TextField";
import Button from '@mui/material/Button';
import { Link } from "react-router";

const Register = () => {
  return (
    <div className="min-h-[calc(100vh-128px)] flex items-center justify-center">
      <div className="grid gap-4 md:w-96 w-full p-6 border rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center">Register</h2>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
          />
           <TextField
            label="First Name"
            variant="outlined"
            fullWidth
          />
          <TextField
            label="Last Name"
            variant="outlined"
            fullWidth
          />
            <TextField
            label="Address"
            variant="outlined"
            fullWidth
          />
           <TextField
            label="Contact No."
            variant="outlined"
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
          />
            <TextField
            label="Confirm Password"
            type="confirmPassword"
            variant="outlined"
            fullWidth
          />
          <Button
            variant="contained"
            color="primary"
            fullWidth
            className="mt-2"
          >
          Register
        </Button>

        <span className="text-gray-700 text-sm text-center">
          Already have an an account?{' '}
          <Link
            to="/login"
            className="text-green-600 font-semibold hover:text-green-800 underline transition-colors duration-200"
          >Login here!
          </Link>
        </span>
      </div>
    </div>
  )
}

export default Register