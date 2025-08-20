import { Box } from "@mui/material";
import { Navigate, Outlet } from "react-router-dom";
import { loadState } from "../config/storage";

export const ProfileLayout = () => {
  const token = loadState("token");
  if (!token) {
    return <Navigate to={"/"} />;
  }
  return (
    <>
      <Box>
        <Outlet />
      </Box>
    </>
  );
};
