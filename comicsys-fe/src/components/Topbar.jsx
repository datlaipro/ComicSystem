import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Topbar(){
  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{mb:1}}>
      <Toolbar className="topbar">
        <Typography variant="h6" fontWeight={700}>ComicSys</Typography>
        <Typography variant="body2" color="text.secondary">ASP.NET Core + React</Typography>
      </Toolbar>
    </AppBar>
  );
}
