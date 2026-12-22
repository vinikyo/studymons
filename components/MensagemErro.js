export default function MensagemErro({ children }) {
  return children ? <p className="mensagem-erro" role="alert">{children}</p> : null;
}
