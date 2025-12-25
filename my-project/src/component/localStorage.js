const localStorage1 = () => {
    const LocalStorage = localStorage.getItem("cord")
    if(LocalStorage){
        const storedCord = JSON.parse(LocalStorage)
        return storedCord
    }
    return []
}

const saveCordToLocalStorage = cart => {
    const cordStringified = JSON.stringify(cart)
    localStorage.setItem('cord', cordStringified)
}

const addItemLocalStorage = id => {
    const cart = localStorage1()
    const newCord = [...cart, id]
    saveCordToLocalStorage(newCord)
}

export { localStorage1, addItemLocalStorage }




const localStorage2 = () => {
    const LocalStorage = localStorage.getItem('cart')
    if(LocalStorage){
        const storageConverted = JSON.perse(localStorage)
        return storageConverted
    }
}



const saveCartToLocalStorage1 = cart => {
    const cartStringiFied = JSON.stringify(cart)
    localStorage.setItem('cart', cartStringiFied)
}

const addItemLocalStorage1 = id => {
    const cart = localStorage1()
    cart.push(id)
    saveCartToLocalStorage1(cart)
}

export default {localStorage2  , addItemLocalStorage1}