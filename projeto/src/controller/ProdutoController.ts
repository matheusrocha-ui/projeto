import { Produto } from "../model/Produto";
import { ProdutoView } from "../view/ProdutoView";

export class ProdutoController {
  private model: Produto;
  private view: ProdutoView;

  constructor(model: Produto, view: ProdutoView) {
    this.model = model;
    this.view = view;
  }

  atualizarView(): void {
    this.view.mostrarProduto(this.model.nome, this.model.preco);
  }
}
