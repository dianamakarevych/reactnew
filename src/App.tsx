import ListGroup from "./components/listgroup/ListGroup";
import Button from "./components/button/Button";
import { useState } from 'react';
import Alert from './components/alert/Alert';

function App() {
  let items = ["your item"];
  let socialMedia: string[] = [];
  let work: string[] = [];
  let home: string[] = [];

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
    <div className="row">
      <div className="col">
        <ListGroup items={items} heading="Social Life" onSelectItem={handleSelectItem} />
      </div>
      <div className="col">
        <ListGroup items={items} heading="Work" onSelectItem={handleSelectItem} />
      </div>
      <div className="col">
        <ListGroup items={items} heading="Home" onSelectItem={handleSelectItem} />
      </div>
    </div>
  )
}

export default App;