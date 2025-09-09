import './App.css';
import SimpleCounter from './components/SimpleCounter';
import ShowInputText from './components/ShowInputText';
import MultipliedValue from './components/MultipliedValue';
import BackgroundColorChanger from './components/BackgroundColorChanger';
import FormWithAlert from './components/FormWithAlert';
import RenderizarArraySimple from './components/RenderizarArraySimple';
import RenderizarArrayObjetos from './components/RenderizarArrayObjetos';
import SaludosVarios from './components/SaludosVarios';
import FiltroDeFrutas from './components/FiltroDeFrutas';
import TotalConReduce from './components/TotalConReduce';
import FormularioControlado from './components/FormularioControlado';

function App() {
  return (
    <div className="texto">
      <SimpleCounter />
      <ShowInputText />
      <MultipliedValue />
      <BackgroundColorChanger />
      <FormWithAlert />
      <RenderizarArraySimple />
      <RenderizarArrayObjetos />
      <SaludosVarios />
      <FiltroDeFrutas />
      <TotalConReduce />
      <FormularioControlado />
    </div>
  );
}

export default App;
