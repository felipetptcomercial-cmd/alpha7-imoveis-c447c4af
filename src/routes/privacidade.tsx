import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/config/site";
import { getOrigin } from "@/lib/imoveis.functions";
import { waLink, waMessage } from "@/lib/whatsapp";

export const Route = createFileRoute("/privacidade")({
  loader: () => getOrigin(),
  head: ({ loaderData: o = "" }) => {
    const title = `Política de Privacidade | ${SITE.name}`;
    const description = "Como a Alpha7 Imóveis coleta, usa e protege seus dados pessoais, conforme a LGPD.";
    const img = `${o}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${o}/privacidade` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(o ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      ],
      links: [{ rel: "canonical", href: `${o}/privacidade` }],
    };
  },
  component: Privacidade,
});

function Privacidade() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 md:py-20">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-dark">Proteção de dados</p>
      <div className="gold-rule mt-4" />
      <h1 className="mt-5 text-4xl font-extrabold">Política de Privacidade</h1>
      <div className="mt-8 space-y-6 leading-relaxed [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_li]:text-muted-foreground [&_p]:text-muted-foreground">
        <p>Esta política explica como a {SITE.name}, {SITE.creci}, trata dados pessoais nos termos da Lei Geral de Proteção de Dados, Lei nº 13.709/2018.</p>
        <h2>Controlador</h2>
        <p>{SITE.name}<br />CNPJ: {SITE.cnpj}<br />Endereço: {SITE.endereco}</p>
        <h2>Quais dados coletamos</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Nome, telefone ou WhatsApp e, se você informar, e-mail.</li>
          <li>O empreendimento de interesse e a mensagem enviada.</li>
          <li>Dados de origem da visita, como campanha, página de entrada e site de referência, além do registro de cliques no botão de WhatsApp.</li>
        </ul>
        <p>Não armazenamos a faixa de renda escolhida no seletor rápido. Ela aparece somente na mensagem que você decide enviar pelo WhatsApp.</p>
        <h2>Finalidade</h2>
        <p>Usamos seus dados para atender à sua solicitação, entrar em contato, apresentar empreendimentos e conduzir o atendimento. Ofertas da Alpha7 só são enviadas se você marcar a opção “Quero receber ofertas da Alpha7”. Você pode cancelar a qualquer momento.</p>
        <h2>Compartilhamento</h2>
        <p>Para viabilizar o atendimento, seus dados podem ser compartilhados com a construtora ou incorporadora do empreendimento de interesse e com o correspondente de crédito responsável pela análise de financiamento. Também podemos usar fornecedores de tecnologia que apoiam nosso atendimento e nossa gestão de contatos. Não vendemos seus dados.</p>
        <h2>Retenção</h2>
        <p>Mantemos os dados pelo tempo necessário ao atendimento e ao cumprimento de obrigações legais, ou até você solicitar a exclusão, quando aplicável.</p>
        <h2>Seus direitos</h2>
        <p>Você pode solicitar confirmação, acesso, correção, anonimização, portabilidade, exclusão dos dados e revogação de consentimento, nos casos previstos em lei.</p>
        <h2>Contato</h2>
        <p>Para exercer seus direitos ou tirar dúvidas, fale pelo <a href={waLink(waMessage({ extra: "Quero falar sobre privacidade e meus dados." }))} target="_blank" rel="noopener" className="font-semibold text-gold-dark underline">WhatsApp {SITE.whatsappDisplay}</a>.</p>
      </div>
    </article>
  );
}
