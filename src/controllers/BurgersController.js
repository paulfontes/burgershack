import { burgersService } from "../services/BurgersService.js";
import BaseController from "../utils/BaseController.js";

export class BurgersController extends BaseController {
    constructor() {
        super('api/burgers');
        // console.log('getting burgers now');
        this.router.get('/test', this.getTest)
        this.router.get('', this.getBurgers)
        this.router.post('', this.createBurger)
        this.router.delete('/:burgerId', this.removeBurger)
    }

    async removeBurger(request, response, next) {
        try {
            const burgerId = request.params.burgerId
            const burgerDeleteMessage = await burgersService.deleteBurger(burgerId)
            console.log('request', request.params);
            response.send(burgerDeleteMessage)


        } catch (error) {
            next(error)
        }

    }

    async getBurgers(request, response, next) {
        try {

            const burgers = await burgersService.getBurger()
            response.send(burgers)

        } catch (error) {
            next(error)
        }
    }

    async createBurger(request, response, next) {
        try {

            const burgerData = request.body
            const burger = await burgersService.createBurger(burgerData)
            response.send(burger)

        } catch (error) {
            next(error)
        }
    }

    async getTest(request, response, next) {
        try {
            response.send('api works')
                ;
        } catch (error) {

        }

    }



}