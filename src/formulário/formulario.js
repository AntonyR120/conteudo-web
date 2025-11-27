function processaFormulario(evento){
  evento.preventDefault();
  console.log("Enviado o formulário");
  const input_nome = document.getElementById('nome');
  const input_sobrenome = document.getElementById('sobrenone');
  const input_dt_nascimento = document.getElementById('dt_nascimento');

  let nome = input_nome.value;
  let sobrenome = input_nome.value;
  let dt_nascimento = input_nome.value;
  console.log(nome,sobrenome,dt_nascimento);

  if(nome != '' && sobrenome !='' && dt_nascimento !=''){
     if(nome.length >=3 && sobrenome.length >=3){
      const usuario ={
        p_nome:nome,
        p_sobrenome:sobrenome,
        p_dt_nsacimento,
      }

      localStorage.setItem('usuario',JSON.stringify(usuario))

    }else{
      console.log("Nome e sobrenome precisam ter no mínimo 3 caracteres")
    }

    console.log("O formulário é válido")
  }else{
    console.log("O formulário é inválido")
  } 


}