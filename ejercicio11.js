const contenedor = document.getElementById("contenedor");
contenedor.innerHTML = `
    <ul id="lista">
        <li>Elemento 1</li>
        <li>Elemento 2</li>
        <li>Elemento 3</li>
    </ul>
`;
const lista = document.getElementById("lista");

lista.innerHTML=lista.innerHTML+"<li>Elemento 4</li>";
const elementos=lista.getElementsByTagName("li")[1].remove();