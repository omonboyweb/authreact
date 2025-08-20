import { Button, Dialog, Stack } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import { loadState } from "../config/storage";
import { Register } from "../auth/regiser";
import { Login } from "../auth/login";

export const Header = () => {
  const user = loadState("token");
  const [open, setOpen] = React.useState(false);
  const [change, setChange] = React.useState(false);

  return (
    <>
      <Stack direction={"row"} gap={"30px"}>
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>Bout</Link>
        {user ? (
          <Link to={"/profile"}>Profile</Link>
        ) : (
          <Button onClick={() => setOpen(true)}>Login</Button>
        )}
        <Dialog onClose={() => setOpen(false)} open={open}>
          {change ? (
            <Login setOpen={setOpen} />
          ) : (
            <Register setChange={setChange} />
          )}
          <Button onClick={() => setChange(!change)}>
            {change ? "regsiter" : "Lgin"}
          </Button>
        </Dialog>
      </Stack>
    </>
  );
};
