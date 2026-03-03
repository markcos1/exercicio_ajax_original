$(document).ready(function() {
    $('#link').click(function(e) {
    const foto = $('#avatar');
    const nome = $('#nome');
    const usuario = $('#usuario');
    const repos = $('#repos');
    const seguidores = $('#seguidores');
    const seguindo = $('#seguindo');
    const linkGit = $('#link');

    fetch('https://api.github.com/users/markcos1')
        .then(response => response.json())
        .then(data => {
            foto.attr('src', data.avatar_url);
            nome.text(data.name);
            usuario.text(data.login);
            repos.text(data.public_repos);
            seguidores.text(data.followers);
            seguindo.text(data.following);
            linkGit.attr('href', data.html_url);
        })
        .catch(function(error) {
            alert('Erro ao buscar dados do GitHub: ' + error.message);  
        })
    })
})