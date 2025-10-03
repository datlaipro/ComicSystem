import { useState } from "react";
import { Button, TextField, Typography } from "@mui/material";
import dayjs from "dayjs";
import { registerCustomer } from "../api";

export default function CustomerRegisterPage(){
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [registerDate, setRegisterDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [ok, setOk] = useState("");

  const submit = async () => {
    setOk("");
    if(!fullName || !phone) return setOk("Please fill all required fields.");
    await registerCustomer({
      fullName, phone, registerDate: dayjs(registerDate).toISOString()
    });
    setOk("Registered successfully!");
    setFullName(""); setPhone("");
  };

  return (
    <div className="form-card">
      <Typography variant="h6" sx={{mb:2}}>Register Customer</Typography>
      <div style={{display:'grid', gap:12, maxWidth:480}}>
        <TextField label="Full name" value={fullName} onChange={e=>setFullName(e.target.value)} />
        <TextField label="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />
        <TextField type="date" label="Register date" value={registerDate} onChange={e=>setRegisterDate(e.target.value)} />
        <div>
          <Button variant="contained" onClick={submit}>Submit</Button>
          {ok && <Typography sx={{ml:2}} color="success.main">{ok}</Typography>}
        </div>
      </div>
    </div>
  );
}
