import Handlebars from "handlebars"


const person = {
    name: "John", 
    email:"john@example.com"
}

const personTemplateText = document.querySelector('#user-template').innerHTML

const personTemplate = Handlebars.compile(personTemplateText)

document.querySelector(".user").innerHTML = personTemplate(person)
