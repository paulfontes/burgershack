// const faketDataBase =  {
//     burgers: [
//         {name: 'Big Bacon Burger',  }
//     ]
// }

import { dbContext } from "../db/DbContext.js"



class BurgersService {
    async deleteBurger(burgerId) {
        const burger = await dbContext.Burgers.findById(burgerId)
        if (burger == undefined) {
            console.error('No burger found')
        }
        // burger.price = 5
        // await burger.save()
        await burger.deleteOne()
        return "burger deleted"
    }
    async createBurger(burgerData) {
        const burger = await dbContext.Burgers.create(burgerData)
        return burger
    }
    async getBurger() {
        const burger = await dbContext.Burgers.find()
        return burger


    }
}

export const burgersService = new BurgersService()