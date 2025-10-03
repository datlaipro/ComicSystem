import Topbar from "./Topbar";
import Sidebar from "./Sidebar";
import { Container } from "@mui/material";

export default function Layout({children}){
  return (
    <div className="app-shell">
      <Sidebar/>
      <div className="content">
        <Topbar/>
        <Container maxWidth="lg" disableGutters>
          {children}
        </Container>
      </div>
    </div>
  );
}
