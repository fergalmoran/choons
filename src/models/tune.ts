interface Tune {
  id: string;

  filename: string;
  path: string;
  displayPath: string;
  fullPath: string;

  name: string;
  image: string;
  comments: string;

  isWonky: boolean;
}

export default Tune;
