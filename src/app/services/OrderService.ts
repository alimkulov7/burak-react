import axios from "axios";
import { serverApi } from "../../lib/config";

class OrderServise {
    private readonly path: string;

    constructor () {
        this.path = serverApi;
    }

}

export default OrderServise;