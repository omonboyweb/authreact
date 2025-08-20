import React from "react";
import { request } from "../config/request";

export const Profile = () => {
  const [message, setMessage] = React.useState([]);
  React.useEffect(()=>{
    request.get
  })
  return <div>Profile</div>;
};
