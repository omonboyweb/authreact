import React from "react";
import { useForm } from "react-hook-form";
import { Button, Stack, TextField } from "@mui/material";
import { request } from "../config/request";
export const Register = ({ setChange }) => {
  const { handleSubmit, register, reset } = useForm();
  const submit = (data) => {
    request.post("/register", data).then((res) => {
      setChange((pState) => !pState);
      console.log(res);
    });
    reset();
  };
  return (
    <>
      <form onSubmit={handleSubmit(submit)}>
        <Stack bgcolor={"#ccc"}>
          <TextField variant="outlined" {...register("email")} />
          <TextField variant="outlined" {...register("password")} />
          <TextField variant="outlined" {...register("name")} />
          <TextField variant="outlined" {...register("surname")} />
          <Button type="submit" variant="continied">
            Send
          </Button>
        </Stack>
      </form>
    </>
  );
};
