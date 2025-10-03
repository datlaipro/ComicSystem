import { useState } from "react";
import { Button, TextField, Typography } from "@mui/material";
import { reportRents } from "../api";
import dayjs from "dayjs";

export default function ReportPage(){
  const [start, setStart] = useState(dayjs().startOf("month").format("YYYY-MM-DD"));
  const [end, setEnd] = useState(dayjs().endOf("month").format("YYYY-MM-DD"));
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const run = async ()=>{
    setLoading(true);
    try{
      const { data } = await reportRents(start, end);
      setRows(data);
    } finally{ setLoading(false); }
  };

  return (
    <div className="table-wrap">
      <Typography variant="h6" sx={{mb:2}}>Report – Rents by Date Range</Typography>

      <div style={{display:'flex', gap:12, alignItems:'center', marginBottom:12}}>
        <TextField type="date" label="Start" value={start} onChange={e=>setStart(e.target.value)} />
        <TextField type="date" label="End" value={end} onChange={e=>setEnd(e.target.value)} />
        <Button variant="contained" onClick={run}>Run</Button>
        {loading && <Typography color="text.secondary">Loading…</Typography>}
      </div>

      <div style={{overflowX:'auto'}}>
        <table width="100%">
          <thead>
            <tr>
              <th align="left">#</th>
              <th align="left">Book name</th>
              <th align="left">Rental date</th>
              <th align="left">Return date</th>
              <th align="left">Customer name</th>
              <th align="right">Quantity</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i}>
                <td>{i+1}</td>
                <td>{r.bookName}</td>
                <td>{dayjs(r.rentalDate).format("DD/MM/YYYY")}</td>
                <td>{dayjs(r.returnDate).format("DD/MM/YYYY")}</td>
                <td>{r.customerName}</td>
                <td align="right">{r.quantity}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6} style={{padding:'12px'}}>No data</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
