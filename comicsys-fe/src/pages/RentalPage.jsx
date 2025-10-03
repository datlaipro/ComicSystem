import { useEffect, useState } from "react";
import { Button, MenuItem, TextField, Typography, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import dayjs from "dayjs";
import { createRental, listBooks, listCustomers } from "../api";

export default function RentalPage(){
  const [customers, setCustomers] = useState([]);
  const [books, setBooks] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [rentalDate, setRentalDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [returnDate, setReturnDate] = useState(dayjs().add(7,"day").format("YYYY-MM-DD"));
  const [items, setItems] = useState([{ comicBookId: 0, quantity: 1, pricePerDay: 1 }]);

  useEffect(()=>{
    (async ()=>{
      const [c, b] = await Promise.all([listCustomers(), listBooks()]);
      setCustomers(c.data); setBooks(b.data);
    })();
  },[]);

  const addItem = ()=> setItems([...items, { comicBookId: 0, quantity: 1, pricePerDay: 1 }]);
  const removeItem = (idx)=> setItems(items.filter((_,i)=>i!==idx));

  const changeItem = (idx, patch)=>{
    const copy = [...items]; copy[idx] = {...copy[idx], ...patch}; setItems(copy);
  };

  const submit = async ()=>{
    const payload = {
      customerId: Number(customerId),
      rentalDate: dayjs(rentalDate).toISOString(),
      returnDate: dayjs(returnDate).toISOString(),
      items: items.map(i=>({ comicBookId:+i.comicBookId, quantity:+i.quantity, pricePerDay:+i.pricePerDay })),
    };
    await createRental(payload);
    alert("Rental created!");
    setItems([{ comicBookId: 0, quantity: 1, pricePerDay: 1 }]);
  };

  return (
    <div className="form-card">
      <Typography variant="h6" sx={{mb:2}}>Rent a Book</Typography>

      <div style={{display:'grid', gap:12, maxWidth:880}}>
        <TextField select label="Customer" value={customerId} onChange={e=>setCustomerId(Number(e.target.value))}>
          <MenuItem value="">Select customer</MenuItem>
          {customers.map(c=> <MenuItem key={c.id} value={c.id}>{c.fullName}</MenuItem>)}
        </TextField>

        <div style={{display:'flex', gap:12}}>
          <TextField type="date" label="Rental date" value={rentalDate} onChange={e=>setRentalDate(e.target.value)} />
          <TextField type="date" label="Return date" value={returnDate} onChange={e=>setReturnDate(e.target.value)} />
        </div>

        <Typography variant="subtitle1" sx={{mt:1}}>Items</Typography>
        {items.map((it,idx)=>(
          <div key={idx} style={{display:'grid', gridTemplateColumns:'1fr 160px 160px 60px', gap:12, alignItems:'center'}}>
            <TextField select label="Book" value={it.comicBookId}
              onChange={e=>{
                const v = Number(e.target.value);
                const found = books.find(b=>b.id===v);
                changeItem(idx,{ comicBookId:v, pricePerDay: found ? found.pricePerDay : it.pricePerDay });
              }}>
              <MenuItem value={0}>Select book</MenuItem>
              {books.map(b=> <MenuItem key={b.id} value={b.id}>{b.name}</MenuItem>)}
            </TextField>

            <TextField type="number" label="Quantity" value={it.quantity} onChange={e=>changeItem(idx,{quantity:+e.target.value})}/>
            <TextField type="number" label="Price/Day" value={it.pricePerDay} onChange={e=>changeItem(idx,{pricePerDay:+e.target.value})}/>
            <IconButton color="error" onClick={()=>removeItem(idx)}><DeleteIcon/></IconButton>
          </div>
        ))}
        <Button startIcon={<AddIcon/>} onClick={addItem}>Add item</Button>

        <div>
          <Button variant="contained" onClick={submit} disabled={!customerId}>Create Rental</Button>
        </div>
      </div>
    </div>
  );
}
