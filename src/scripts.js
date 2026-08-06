const agregarTarea = (nombre, descripcion) => {
    const lista = document.querySelector(".listTareas");
    const etiqueta = document.createElement("li");
    etiqueta.innerHTML =  `<span>${nombre}</span><button class="eliminarT"><span class="material-symbols-outlined">delete</span></button><button class="editarT"><span class="material-symbols-outlined">edit</span></button><button class="estadoT"><span class="material-symbols-outlined">drag_handle</span></button><div class="esconder"><p>${descripcion}</p><button class="eActivo">Activo</button><button class="ePendiente">pendiente</button><button class="eTerminado">terminado</button><button class="eDescartado">Descartado</button></div>`;
    lista.appendChild(etiqueta);
    
};

const removerTarea = (tarea) => {
    tarea.remove();

};

let tareaEditando = null;

const editarTarea = (tarea) => {
    tareaEditando = tarea;

    const overl = document.querySelector(".listas .menuEdicion");

    const nombre = overl.querySelector(".nombreTarea");
    const descp = overl.querySelector(".descpTarea");

    // Opcional: cargar los datos actuales de la tarea
    nombre.value = tarea.querySelector("span").textContent;
    descp.value = tarea.querySelector("p").textContent;

    overl.showModal();
};

const estadoTarea = (tarea) => {
    const descripcion = tarea.querySelector("div");

    if (descripcion.classList.contains("esconder")){
        descripcion.classList.toggle("esconder");
    }
    else{
        descripcion.classList.toggle("esconder");
    }
};

const añadirEstadoActivo = (tarea) => {
    const listaAct = document.querySelector(".activo");
    listaAct.appendChild(tarea);
};

const añadirEstadoPendiente = (tarea)  => {
    const listaAct = document.querySelector(".pendiente");
    listaAct.appendChild(tarea);
};

const añadirEstadoTerminado = (tarea) => {
    const listaAct = document.querySelector(".terminado");
    listaAct.appendChild(tarea);
};

const añadirEstadoDescartado = (tarea) => {
    const listaAct = document.querySelector(".descartado");
    listaAct.appendChild(tarea);
};

const listenner = (event) => {
    const tarea = event.target.closest("li");
    const boton = event.target.closest("button");
    
    if(!boton) return;
    
    switch (boton.className) {
        case "eliminarT":
            removerTarea(tarea);
            break;
        case "editarT":
            editarTarea(tarea);
            break;
        case "estadoT":
            estadoTarea(tarea);
            break;
        case "eActivo":
            añadirEstadoActivo(tarea);
            break;
        case "ePendiente":
            añadirEstadoPendiente(tarea);
            break;
        case "eTerminado":
            añadirEstadoTerminado(tarea);
            break;
        case "eDescartado":
            añadirEstadoDescartado(tarea);
            break;
    }
/*
    if (event.target.closest(".eliminarT")) {      
        removerTarea(tarea);
    }
    else if (event.target.closest(".editarT")){
        editarTarea(tarea);
    }
    else if (event.target.closest(".estadoT")){
        estadoTarea(tarea);
    }
    else if (event.target.closest(".eActivo")){
        añadirEstadoActivo(tarea);
    }
    else if (event.target.closest(".ePendiente")){
        añadirEstadoPendiente(tarea);
    }
    else if (event.target.closest(".eTerminado")){
        añadirEstadoTerminado(tarea);
    }
    else if (event.target.closest(".eDescartado")){
        añadirEstadoDescartado(tarea);
    }*/
};

const busqueda = () => {
    const entrada = document.querySelector(".busqueda input");

    entrada.addEventListener('input', () => {
        const lista = document.querySelectorAll(".listTareas li");
        lista.forEach(li => {
            if(li.textContent.includes(entrada.value)){
                li.style.display = "flex";
            }
            else{
                li.style.display = "none";
            }

        })
    });


    /*
    const lista = document.querySelectorAll(".listTareas li");
    entrada.addEventListener('input', () => {
        
        for(let  i = 0; i < lista.length; i++){
            if(lista[i].textContent.includes(entrada.value)){
                lista[i].style.display = "flex";
            } 
            else {
                lista[i].style.display = "none";
            }
        }
    });
    */
};

const menuNuevaTarea = (overl) => {
    overl.addEventListener("click", (event) =>{
        const nombreClase = event.target.className;

        if(nombreClase === "cerrar"){
            const nombre = overl.querySelector(".nombreTarea");
            const descp = overl.querySelector(".descpTarea");
            nombre.value = "";
            descp.value = "";
            overl.close();
        }
        else if (nombreClase === "guardar"){
            const nombre = overl.querySelector(".nombreTarea");
            const descp = overl.querySelector(".descpTarea");
            agregarTarea( `${nombre.value}`, `${descp.value}`);
            nombre.value = "";
            descp.value = "";
            overl.close();
        }

    })
};

const añadirNuevaTarea = (overl) => {
    document.querySelectorAll("section.tareas h4 button").forEach(boton => {
        boton.addEventListener("click", (elemento) => {
            overl.showModal();
        });
    });
    menuNuevaTarea(overl);
};

const menuEditarTarea = (overl) => {

    overl.addEventListener("click", (event) => {

        const nombreClase = event.target.className;

        const nombre = overl.querySelector(".nombreTarea");
        const descp = overl.querySelector(".descpTarea");

        if(nombreClase === "cerrar"){

            nombre.value = "";
            descp.value = "";

            tareaEditando = null;

            overl.close();
        }

        else if(nombreClase === "guardar"){

            if(!tareaEditando) return;

            const tareaNueva = document.createElement("li");

            tareaNueva.innerHTML = `
                <span>${nombre.value}</span>
                <button class="eliminarT"><span class="material-symbols-outlined">delete</span></button>
                <button class="editarT"><span class="material-symbols-outlined">edit</span></button>
                <button class="estadoT"><span class="material-symbols-outlined">drag_handle</span></button>

                <div class="esconder">
                    <p>${descp.value}</p>
                    <button class="eActivo">Activo</button>
                    <button class="ePendiente">Pendiente</button>
                    <button class="eTerminado">Terminado</button>
                    <button class="eDescartado">Descartado</button>
                </div>
            `;

            tareaEditando.closest("ul").replaceChild(tareaNueva, tareaEditando);

            nombre.value = "";
            descp.value = "";

            tareaEditando = null;

            overl.close();
        }

    });

};




const overTareaNueva = document.querySelector(".listTareas .menuTarea");
const listaTareas = document.querySelector(".listTareas");
const listaEstados = document.querySelector(".estado");
const overEdicion = document.querySelector(".listas .menuEdicion");

menuEditarTarea(overEdicion);
busqueda();
añadirNuevaTarea(overTareaNueva);
listaTareas.addEventListener("click", listenner);
listaEstados.addEventListener("click", listenner);



/*

const menuEditarTarea = (overl, tarea) => {
    const tareaNueva = document.createElement("li");
    
    overl.addEventListener("click", (event) => {
        const nombreClase = event.target.className;
        const nombre = overl.querySelector(".nombreTarea");
        const descp = overl.querySelector(".descpTarea");

        if(nombreClase === "cerrar"){
            nombre.value = "";
            descp.value = "";
            overl.close();
        }
        else if (nombreClase === "guardar"){
            tareaNueva.innerHTML = `<span>${nombre.value}</span><button class="eliminarT"><span class="material-symbols-outlined">delete</span></button><button class="editarT"><span class="material-symbols-outlined">edit</span></button><button class="estadoT"><span class="material-symbols-outlined">drag_handle</span></button><div class="esconder"><p>${descp.value}</p><button class="eActivo">Activo</button><button class="ePendiente">pendiente</button><button class="eTerminado">terminado</button><button class="eDescartado">Descartado</button></div>`;

            tarea.closest("ul").replaceChild(tareaNueva, tarea);

            
            nombre.value = "";
            descp.value = "";
            overl.close();
        }

    });
};

const editarTarea = (tarea) => {
    const overl = document.querySelector(".listas .menuEdicion");
    
    overl.showModal();

    menuEditarTarea(overl, tarea);
    
};


const overTareaNueva = document.querySelector(".listTareas .menuTarea");
const listaTareas = document.querySelector(".listTareas");
const listaEstados = document.querySelector(".estado");

busqueda();
añadirNuevaTarea(overTareaNueva);
listaTareas.addEventListener("click", listenner);
listaEstados.addEventListener("click", listenner);



*/

















