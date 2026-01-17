import { AppBar, CssBaseline, Toolbar, Typography } from "@mui/material";
import "./App.css";
import TuneList from "./components/TuneList";

function App() {
  return (
    <>
      <CssBaseline />
      <AppBar position="relative">
        <Toolbar>
          <Typography variant="h6" color="inherit" noWrap>
            Ferglie :: Tunes
          </Typography>
        </Toolbar>
      </AppBar>
      <main>
        <TuneList />
      </main>
    </>
  );
}

export default App;
