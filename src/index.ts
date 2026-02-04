import { randomInteger } from "./random-integer"
import { randomFloat } from "./random-float"
import { pickRandom } from "./pick-random"

const random = {
    pick: pickRandom,
    float: randomFloat,
    integer: randomInteger,
}

export default random
