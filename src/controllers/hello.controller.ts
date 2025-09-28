import { JsonController, Get } from "routing-controllers";

@JsonController()
export class HelloController {
  @Get("/")
  hello() {
    return { message: "Hello from Express + TS + Routing-Controllers 🚀" };
  }
}
