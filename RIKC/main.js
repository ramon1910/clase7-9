const url = "https://rickandmortyapi.com/api/character";


const respuesta = fetch(url);
    respuesta.then(res=> res,jeson())
    .then(data => {return data.results})
        .catch(Error => console.log('proceso terminado'));



console.log(respuesta);

// obtener personajes

const obternerpersonajes = async() =>respuesta.map(
    (personajes) =
        .return {
                id: personajes.id,
                name:personajes.name,
                species:personajes.species,
                sex:personajes.sex,
                Image: personajes.Image,
        }      
)


async function mostrarpersonjes() {
    const personajes = await respuesta;
    const section = document.getElementById('comtenedor');
    let html = '';
    personajes.forEach(personajes => {
        html+=`
        <div class=card" id=${personajes.name}>
        <img src=${personajes.img<} alt=${personajes.name}>
        <h2> ${personajes.status}</h2>
        <p>estado: ${personajes.status}</p>
        <p>especia:${personajes.species}</p>
        </div>        
        
        
        `
    });

    
}

mostrarpersonjes();