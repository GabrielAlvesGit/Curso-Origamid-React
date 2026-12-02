import React, { use } from 'react';
import Select from './Form/Select';
import Radio from './Form/Radio';
import Input from './Form/Input';
import Chackbox from './Form/Chackbox';
import useForm from './Hooks/useForm';

const App = () => {
  const cep = useForm('cep');
  const email = useForm('email');
  const nome = useForm('nome');
  const sobreNome = useForm(false);


  function handleSubmit(event) {
    event.preventDefault();
    if(cep.validate() && email.validate() && nome.validate()) {
      console.log("enviou")
    } else {
      console.log("Não enviar")
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input label="Nome" id="nome" type="text" {...nome} />
      <Input label="Sobre Nome" id="sobreNome" type="text" {...sobreNome} />
      <Input label="CEP" id="cep" type="text" placeholder="0000-000" {...cep} />
      <Input label="Email" id="email" type="email" {...email} />
      <button>Enviar</button>
    </form>
  );
};

export default App;
