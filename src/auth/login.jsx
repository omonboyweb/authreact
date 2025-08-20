import React from "react";
import { useForm } from "react-hook-form";
import { Button, Stack, TextField } from "@mui/material";
import { request } from "../config/request";
import { saveState } from "../config/storage";
export const Login = ({ setOpen }) => {
  const { handleSubmit, register, reset } = useForm();
  const submit = (data) => {
    request.post(`/login`, data).then((res) => {
      saveState("token", res.data.accessToken);
      setOpen(false);
    });
  };
  return (
    <>
      <form onSubmit={handleSubmit(submit)}>
        <Stack bgcolor={"#ccc"}>
          <TextField variant="outlined" {...register("email")} />
          <TextField variant="outlined" {...register("password")} />
          <Button type="submit" variant="continied">
            Send
          </Button>
        </Stack>
      </form>
    </>
  );
};
