const recipeURL = `https://dummyjson.com/recipes/`;
const chefURL = `https://dummyjson.com/users/`;

async function getChefBirthday(id) {

    try {

        const recipeData = await fetch(recipeURL + id)
        const recipe = await recipeData.json()

        const chefData = await fetch(chefURL + recipe.userId)
        const chef = await chefData.json()

        return chef.birthDate

    } catch (error) {

        console.error(error)
    }

}

getChefBirthday(1)
    .then(birthday => console.log("Data di nascita dello chef:", birthday))
    .catch(error => console.error("Errore:", error.message));