import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/config/site";
import { getOrigin } from "@/lib/imoveis.functions";

export const Route = createFileRoute("/privacidade")({
  loader: () => getOrigin(),
  head: ({ loaderData: o = "" }) => ({
    meta: [
      { title: `Política de Privacidade — ${SITE.name}` },
      { name: "description", content: "Como a Alpha7 Imóveis coleta, usa e protege seus dados pessoais, conforme a LGPD." },
      { property: "og:title", content: `Política de Privacidade — ${SITE.name}` },
      { property: "og:description", content: "Como tratamos seus dados pessoais, conforme a LGPD." },
      { property: "og:url", content: `${o}/privacidade` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${o}/privacidade` }],
  }),
  component: Privacidade,
});

function Privacidade() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-12 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_p]:text-muted-foreground [&_li]:text-muted-foreground">
      <h1 className="text-3xl font-extrabold">Política de Privacidade</h1>
      <p>Esta política explica como a {SITE.name} ({SITE.creci}) trata dados pessoais, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
      <h2>Controlador</h2>
      <p>Razão social: {SITE.razaoSocial} · CNPJ: {SITE.cnpj} · Endereço: {SITE.endereco}</p>
      <h2>Quais dados coletamos</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Nome, telefone/WhatsApp e, se você informar, e-mail;</li>
        <li>O empreendimento de interesse e a mensagem enviada;</li>
        <li>Dados de origem da visita (campanha, página de entrada e site de referência) e registro de cliques no botão de WhatsApp.</li>
      </ul>
      <p>Não armazenamos a faixa de renda escolhida no seletor rápido: ela vai apenas na mensagem que você mesmo envia pelo WhatsApp.</p>
      <h2>Finalidade</h2>
      <p>Usamos seus dados para atender a sua solicitação: entrar em contato, apresentar empreendimentos e conduzir o atendimento. Ofertas da Alpha7 só são enviadas se você marcar a opção “Quero receber ofertas da Alpha7”, e você pode cancelar a qualquer momento.</p>
      <h2>Compartilhamento</h2>
      <p>Para viabilizar o atendimento, seus dados podem ser compartilhados com a construtora/incorporadora do empreendimento de interesse e com o correspondente de crédito responsável pela análise de financiamento. Não vendemos seus dados.</p>
      <h2>Retenção</h2>
      <p>Mantemos os dados pelo tempo necessário ao atendimento e ao cumprimento de obrigações legais, ou até você solicitar a exclusão.</p>
      <h2>Seus direitos</h2>
      <p>Você pode solicitar confirmação, acesso, correção, anonimização, portabilidade, exclusão dos dados e revogação de consentimento.</p>
      <h2>Contato</h2>
      <p>Para exercer seus direitos ou tirar dúvidas: {SITE.emailContato} ou pelo WhatsApp +{SITE.WHATSAPP_NUMBER}.</p>
    </article>
  );
}
