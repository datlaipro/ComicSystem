import { useEffect, useMemo, useState } from "react";
import { Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { createBook, deleteBook, listBooks, updateBook } from "../api";
import ConfirmDialog from "../components/ConfirmDialog";

export default function BooksPage(){
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const empty = useMemo(()=>({ name:"", author:"", pricePerDay:1, quantityInStock:0 }),[]);
  const [form, setForm] = useState(empty);
  const [open, setOpen] = useState(false);
  const [delId, setDelId] = useState(null);

const fetchData = async () => {
  setLoading(true);
  try {
    const res = await listBooks();              // axios promise
    const data = res?.data;
    const asArray =
      Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.items)
            ? data.items
            : [];                               // fallback mảng rỗng
    setRows(asArray);
  } catch (err) {
    console.error("Load books failed:", err);
    setRows([]);                                // đừng để rows là string/object
  } finally {
    setLoading(false);
  }
};


  useEffect(()=>{ fetchData(); },[]);

  const handleSave = async () => {
    if(!form.name) return;
    if(form.id) await updateBook(form.id, form);
    else await createBook(form);
    setOpen(false); setForm(empty); fetchData();
  };

  const startEdit = (r) => { setForm(r); setOpen(true); };
  const startAdd  = () => { setForm(empty); setOpen(true); };

  const confirmDelete = async () => {
    if(delId!=null){ await deleteBook(delId); setDelId(null); fetchData(); }
  };

  return (
    <>
      <div className="table-wrap">
        <div className="actions">
          <Button startIcon={<AddIcon/>} variant="contained" onClick={startAdd}>New Book</Button>
          {loading && <Typography sx={{ml:1}} color="text.secondary">Loading...</Typography>}
        </div>
        <div style={{overflowX:'auto', marginTop:12}}>
          <table width="100%">
            <thead>
              <tr>
                <th align="left">#</th>
                <th align="left">Name</th>
                <th align="left">Author</th>
                <th align="right">Price/Day</th>
                <th align="right">In Stock</th>
                <th align="center">Actions</th>
              </tr>
            </thead>
            <tbody>
            {rows.map((r,i)=>(
              <tr key={r.id ?? i}>
                <td>{r.id}</td>
                <td>{r.name}</td>
                <td>{r.author}</td>
                <td align="right">{r.pricePerDay}</td>
                <td align="right">{r.quantityInStock}</td>
                <td align="center">
                  <IconButton onClick={()=>startEdit(r)}><EditIcon/></IconButton>
                  <IconButton color="error" onClick={()=>setDelId(r.id)}><DeleteIcon/></IconButton>
                </td>
              </tr>
            ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={open} onClose={()=>setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{form.id ? "Edit Book" : "New Book"}</DialogTitle>
        <DialogContent sx={{display:'grid', gap:2, pt:2}}>
          <TextField label="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          <TextField label="Author" value={form.author||""} onChange={e=>setForm({...form,author:e.target.value})} />
          <TextField type="number" label="Price per day" value={form.pricePerDay}
                     onChange={e=>setForm({...form,pricePerDay:+e.target.value})}/>
          <TextField type="number" label="Quantity in stock" value={form.quantityInStock}
                     onChange={e=>setForm({...form,quantityInStock:+e.target.value})}/>
        </DialogContent>
        <DialogActions>
          <Button onClick={()=>setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={delId!=null}
        title="Delete book"
        message="Are you sure you want to delete this book?"
        onClose={()=>setDelId(null)}
        onConfirm={confirmDelete}
      />
    </>
  );
}
