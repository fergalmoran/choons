import { useEffect, useState, type ChangeEvent } from "react";
import type Tune from "../models/tune";
import Paper from "@mui/material/Paper";
import {
  Box,
  Container,
  Divider,
  FormControl,
  FormGroup,
  Input,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import MusicNoteIcon from "@mui/icons-material/MusicNote";

const TuneList = () => {
  const [tunes, setTunes] = useState<Tune[]>([]);
  const [filteredTunes, setFilteredTunes] = useState<Tune[]>([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const mixes: Tune[] = await (
          await fetch(`${import.meta.env.BASE_URL}data/tunes.json`)
        ).json();
        setTunes(mixes);
        setFilteredTunes(mixes);
      } catch (err) {
        console.error("TuneList", "getData", err);
      }
    };
    getData();
  }, []);
  const doTitleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setTimeout(() => {
      setFilteredTunes(
        tunes.filter((tune) =>
          tune.name.toLowerCase().includes(e.target.value.toLowerCase())
        )
      );
    }, 500);
  };

  const doCommentSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const filtered = tunes.filter((tune) =>
      tune.comments?.toLowerCase().includes(e.target.value?.toLowerCase())
    );
    setFilteredTunes(filtered);
  };
  return (
    <Box>
      <Container maxWidth="xl" sx={{ p: 1 }}>
        <FormGroup row>
          <FormControl>
            <InputLabel htmlFor="my-input">Search titles</InputLabel>
            <Input
              id="my-input"
              aria-describedby="my-helper-text"
              onChange={doTitleSearch}
            />
          </FormControl>
          <FormControl>
            <InputLabel htmlFor="my-input">Search comments</InputLabel>
            <Input
              id="my-input"
              aria-describedby="my-helper-text"
              onChange={doCommentSearch}
            />
          </FormControl>
        </FormGroup>
      </Container>
      <Divider />
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Path</TableCell>
              <TableCell align="right">
                <MusicNoteIcon />
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredTunes.map((tune) => (
              <TableRow key={tune.id}>
                <TableCell>{tune.name}</TableCell>
                <TableCell>{tune.displayPath}</TableCell>
                <TableCell align="right">{tune.comments}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};
export default TuneList;
