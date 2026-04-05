const body = document.body;
const loginBox = document.querySelector('.login-box');
const h1 = document.getElementsByTagName( "h1" )[0];
const inputs = document.querySelectorAll( "input");
const loginButton = document.getElementById( "login-button" );

function switchTheme(){
    loginBox.classList.toggle( "dark-mode" );
    body.classList.toggle( "dark-mode" );
    h1.classList.toggle( "dark-mode" );

    inputs.forEach( input => {
        input.classList.toggle( "dark-mode" );
    });

    loginButton.classList.toggle( "dark-mode" );
} 


function logar(){

    var usuario = document.getElementById( 'usuario' ).value;
    var senha = document.getElementById( 'senha' ).value;

    const xhr = new XMLHttpRequest();

    // mensagem de carregamento
    alert("Carregando...");

    xhr.open( "POST", "http://localhost:8080/login", true );
    
    xhr.setRequestHeader( "Content-Type", "application/json" );

    xhr.onreadystatechange = function() {

        if ( xhr.readyState === 4 ) {
            if ( xhr.status !== 201 || xhr.status !== 200 ) {
                
                //simulação de login bem sucedido
                if ( usuario === "20260700" && senha === "admin" ) {
                    alert( 'Login bem-sucedido!' );
                    location.href = "choose.html"; // Redireciona para a página pré home
                } else {
                    alert( 'Login ou senha incorretos!' );
                }

            } else {
                alert( 'Erro ao fazer login!');
            }
        }
    };


    const dados = JSON.stringify({
        "usuario": usuario,
        "senha": senha
    });

    xhr.send( dados );
} 