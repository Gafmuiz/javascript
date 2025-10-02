let animalSound = prompt("Specify an animal (dog, cat, cow and so on)");


function checkAnimal(animalSound) {
    if (animalSound == "dog") {
        alert("Woof Woof!!");
    }
    else if (animalSound == "cat") {
        alert("Meow Meow!!");
    }
    else if (animalSound == "cow") {
        alert("Moooooooo!!");
    }
    else if (animalSound == "lion") {
        alert("Roarrrr!!");
    }
    else if (animalSound == "sheep") {
        alert("Baa Baa!!");
    }
    else if (animalSound == "duck") {
        alert("Quack Quack!!");
    }
    else if (animalSound == "horse") {
        alert("Neigh Neigh!!");
    }
    else {
        alert("This animal is not in our database");
    }
}
checkAnimal(animalSound);