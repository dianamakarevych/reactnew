import ListGroup from "./components/ListGroup";
import Button from "./components/Button";
import { useState } from 'react';
import Alert from './components/Alert';

function App() {
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  const handleSelectItem = (item: string) => {
    console.log(item);
  }


  //alert 
  /* <Alert>
    Hello < span > World</span >
    </Alert >
    */

  const [alertVisible, setAlertVisibility] = useState(false);

  return (
    <div>
      {
        alertVisible && <Alert onClose={() => setAlertVisibility(false)}>Good</Alert>

      }

      <ListGroup items={items} heading="Cities" onSelectItem={handleSelectItem} />

      <Button color="secondary" onClick={() => setAlertVisibility(true)}>
        I clicked on all cities
      </Button>
    </div >
  )
}

export default App;