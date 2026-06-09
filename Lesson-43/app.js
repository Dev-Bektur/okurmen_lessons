const drinks=prompt("What do u want to drink?")

switch (drinks){
    case "water":
    case "suu":
        console.log("This is very healthy and you should drink at least 1 liter");
        break
    case "cola":
        console.log("It's not healthy, it is too sweet");
        break
    default:
        console.log("Sorry, we don't have this beverage");
}