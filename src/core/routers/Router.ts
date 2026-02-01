export interface RouterHandler{
  handler(url: string): Promise<void>;
}

export interface IRoute {
  path: RegExp;
  handler: RouterHandler;
}

export class Router {

  private routes: IRoute[] = [];

  constructor() {}

  register(routes: IRoute){
    this.routes.push(routes);
  }

  initialize() {
    const links = document.querySelectorAll("a[data-url]");
    for (const link of links) {
      link.addEventListener("click", () => {
        const path = link.getAttribute("data-url") as string;
        this.navigate(path);
      });
    }
    this.navigate(location.pathname);
  }

  navigate(path: string) {
    history.pushState({}, "", path);
    for (const route of this.routes) {
      const m = path.match(route.path);
      if (m) route.handler.handler(path);
    }
  }
}
