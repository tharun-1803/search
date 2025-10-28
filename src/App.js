import DestinationSearch from "./components/DestinationSearch"

const destinationsList = [
  {
    id: 1,
    name: 'Melaka Mosque',
    imgUrl: 'https://tinyurl.com/mr3cvyc7',
  },
  {
    id: 2,
    name: 'Shrubland',
    imgUrl: 'https://tinyurl.com/j3hhnpry',
  },
  {
    id: 3,
    name: 'New York',
    imgUrl: 'https://tinyurl.com/uuyt98zx',
  },
  {
    id: 4,
    name: 'Escarpment',
    imgUrl: 'https://tinyurl.com/y528c6de',
  },
  {
    id: 5,
    name: 'Westminster Abbey',
    imgUrl:'https://tinyurl.com/erphs9u7',
  },
  {
    id: 6,
    name: 'South Downs National Park',
    imgUrl:'https://tinyurl.com/2te7mfet',
  },
  {
    id: 7,
    name: 'National Historic Site',
    imgUrl:'https://tinyurl.com/tx7b8bmt',
  },
  {
    id: 8,
    name: 'Tower Bridge',
    imgUrl: 'https://tinyurl.com/3x56nrx4',
  },
  {
    id: 9,
    name: 'Arc Here',
    imgUrl: 'https://tinyurl.com/yp9tnd7z',
  },
  {
    id: 10,
    name: 'Steeple',
    imgUrl: 'https://tinyurl.com/5ajn5xth',
  },
  {
    id: 11,
    name: 'Glaciokarst',
    imgUrl: 'https://tinyurl.com/ynunff69',
  },
  {
    id: 12,
    name: 'Parco Nazionale delle Cinque Terre',
    imgUrl:'https://tinyurl.com/53achddv',
  },
]

const App=()=><DestinationSearch destinationsList={destinationsList}/>

export default App