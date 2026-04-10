  import logo from './logo.svg';
  import './App.css';
  import './styles.css';
  import { TicketForm } from './components/TicketForm';
  import ticketReducer from './Reducers/ticketReducer';
  import { useReducer } from 'react';

  function App() {

    const initialState = {
      tickets: []
    }
    //[state, dispatch] = useReducer(reducer, initialState)
    const [state, dispatch] = useReducer(ticketReducer, initialState);

    return (
      <div className="App">
        <div className='container'>
          <h1>Create a New Ticket</h1>
          <TicketForm dispatch={dispatch} />
        </div>
      </div>
    );
  }

  export default App;
