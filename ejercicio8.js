class Persona{
    constructor(nombre, edad, dni){
        this.nombre = nombre;
        this.edad = edad;
        this.dni = dni;
    }
    toString(){
        return "Nombre: " + this.nombre + ", Edad: " + this.edad + ", DNI: " + this.dni;
    }
}
class Estudiante extends Persona{
    constructor(nombre, edad, dni, carrera, semestre){
        super(nombre, edad, dni);
        this.carrera = carrera;
        this.semestre = semestre;
    }
    estudiar(){
        console.log("Estoy estudiando");
    }
    aprobarCurso(){
        console.log("Estoy aprobando");
    }
    toString(){
        return super.toString() + ", Carrera: " + this.carrera + ", Semestre: " + this.semestre;
    }
}
class Profesor extends Persona{
    constructor(nombre, edad, dni, especialidad, añosExperiencia){
        super(nombre, edad, dni);
        this.especialidad = especialidad;
        this.añosExperiencia = añosExperiencia;
    }
    enseñar(){
        console.log("Estoy enseñando");
    }
    calificar(){
        console.log("Estoy calificando exámenes");
    }
    toString(){
        return super.toString() + ", Especialidad: " + this.especialidad + ", Años de experiencia: " + this.añosExperiencia;
    }
}
const estudiante1 = new Estudiante("Sebas", 17, "12345678", "Ingeniería de Sistemas", 2);
const profesor1 = new Profesor("Frankz", 40, "87654321", "R.V", 15);

estudiante1.estudiar();
estudiante1.aprobarCurso();
profesor1.enseñar();
profesor1.calificar();

const personas = [
    new Persona("Josue", 2, "11111111"),
    estudiante1,
    profesor1
];
function mostrarPersonas(){
    for(let persona of personas){
        console.log(String(persona));
    }
}
mostrarPersonas();