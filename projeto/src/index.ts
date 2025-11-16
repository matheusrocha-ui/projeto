import { Produto } from "./model/Produto";
import { ProdutoView } from "./view/ProdutoView";
import { ProdutoController } from "./controller/ProdutoController";

const produto = new Produto("Mouse Gamer", 99.9);
const view = new ProdutoView();
const controller = new ProdutoController(produto, view);

controller.atualizarView();
