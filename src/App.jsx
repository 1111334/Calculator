// import { useState } from 'react'
import { useState } from 'react'
import './App.css'
import FullContainer from '/src/components/fullContainer.jsx'

function App() {

  const [currentValue, setCurrentValue] = useState(""); //valore corrente ovvero vuoto
  const [previousValue, setPreviousValue] = useState(""); // valore salvato prima di premere un operatore
  const [operator, setOperator] = useState(null); // tutti i tipi di operatore
  const [finalValue, setFinalValue] = useState(null); // risultato finale di ogni operazione

  function calcolo() {

    let result;

    switch (operator) {
      case '/':
        {
          if (currentValue === "") return;
          result = Number(previousValue) / Number(currentValue);
          setFinalValue(result)
        }
        break;
      case '*':
        {
          result = Number(previousValue) * Number(currentValue);
          setFinalValue(result)
        }
        break;
      case '-':
        {
          result = Number(previousValue) - Number(currentValue);
          setFinalValue(result)
        }
        break;
      case '+':
        {
          result = Number(previousValue) + Number(currentValue);
          setFinalValue(result)
        }
        break;

      default:
        return;
    }

    // setFinalValue(result); // mostra il risultato
    setCurrentValue(result.toString()); // aggiorna il currentValue al risultato
    setPreviousValue(0); // resetta il numero precedente
    setOperator(null)  // resetta l’operatore
  }

  return (
    <>
      <FullContainer
        currentValue={currentValue}
        setCurrentValue={setCurrentValue}
        previousValue={previousValue}
        setPreviousValue={setPreviousValue}
        finalValue={finalValue}
        setFinalValue={setFinalValue}
        operator={operator}
        setOperator={setOperator}
        calcolo={calcolo}
      />
    </>
  )
}

export default App
