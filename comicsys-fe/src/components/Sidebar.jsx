import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import AssessmentIcon from "@mui/icons-material/Assessment";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const { pathname } = useLocation();
  const item = (to, icon, text) => (
    <ListItemButton component={Link} to={to} selected={pathname === to}>
      <ListItemIcon>{icon}</ListItemIcon>
      <ListItemText primary={text} />
    </ListItemButton>
  );
  return (
    <aside className="sidebar">
      <List dense>
        {item("/books", <LibraryBooksIcon />, "Books (CRUD)")}
        {item(
          "/customers/register",
          <PersonAddAlt1Icon />,
          "Register Customer"
        )}
        {item("/rentals/new", <ShoppingCartCheckoutIcon />, "Rent a Book")}
        <Divider sx={{ my: 1 }} />
        {item("/reports/rents", <AssessmentIcon />, "Report: Rents")}
      </List>
    </aside>
  );
}
