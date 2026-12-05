import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/config/site";
import { TRACKING } from "@/config/tracking";
import { loadPublicOrigin } from "@/lib/public-loaders";

export const Route = createFileRoute("/privacidade")({
  loader: () => loadPublicOrigin(),
  head: ({ loaderData: origin = "" }) => {
    const title = `Política de Privacidade | ${SITE.name}`;
    const description = "Como a Alpha7 Imóveis coleta, usa e protege seus dados pessoais, conforme a LGPD.";
    const image = `${origin}/images/alpha7-share.jpg`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${origin}/privacidade` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(origin ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
      ],
      links: [{ rel: "canonical", href: `${origin}/privacidade` }],
    };
  },
  component: Privacidade,
});

function Privacidade() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-gold-dark">Proteção de dados</p>
      <div className="gold-rule mt-4" />
      <h1 className="mt-5 text-4xl font-bold">Política de Privacidade</h1>
      <div className="mt-8 space-y-6 leading-7 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_li]:text-muted-foreground [&_p]:text-muted-foreground">
        <p>Esta política explica como a {SITE.name}, {SITE.creci}, trata dados pessoais nos termos da Lei Geral de Proteção de Dados, Lei nº 13.709/2018.</p>
        <h2>Controlador</h2>
        <p>{SITE.name}<br />CNPJ: {SITE.cnpj}<br />Endereço: {SITE.endereco}</p>
        <h2>Quais dados coletamos</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Nome, telefone e, se você informar, e-mail.</li>
          <li>O empreendimento de interesse, a mensagem e as preferências que você decidir incluir na observação.</li>
          <li>Dados de origem da visita, como campanha, página de entrada e site de referência.</li>
        </ul>
        <p>Se você optar por informar bairro, quantidade de dormitórios ou faixa de renda familiar, essas escolhas farão parte da observação enviada ao consultor. Não criamos um campo público de renda nem usamos essa informação como filtro do catálogo.</p>
        <h2>Finalidade</h2>
        <p>Usamos seus dados para atender à sua solicitação, entrar em contato, apresentar empreendimentos e conduzir o atendimento. Ofertas da Alpha7 só são enviadas se você marcar a opção “Quero receber ofertas da Alpha7”. Você pode cancelar a qualquer momento.</p>
        <h2>Compartilhamento</h2>
        <p>Para viabilizar o atendimento, seus dados podem ser compartilhados com a construtora ou incorporadora do empreendimento de interesse e com o correspondente de crédito responsável pela análise de financiamento. Também podemos usar fornecedores de tecnologia que apoiam nosso atendimento e nossa gestão de contatos. Não vendemos seus dados.</p>
        {(TRACKING.metaPixelId || TRACKING.ga4MeasurementId) && (
          <>
            <h2>Cookies e medição de audiência</h2>
            <p>Usamos cookies e tecnologias semelhantes de {[TRACKING.ga4MeasurementId && "Google Analytics", TRACKING.metaPixelId && "Meta (Facebook e Instagram)"].filter(Boolean).join(" e ")} para medir visitas, entender quais páginas e empreendimentos interessam mais e avaliar nossos anúncios. Essas ferramentas registram dados de navegação, como páginas vistas e cliques em botões de contato, e não recebem seu nome, telefone ou e-mail pelo formulário. Você pode bloquear ou apagar cookies nas configurações do seu navegador.</p>
          </>
        )}
        <h2>Retenção</h2>
        <p>Mantemos os dados pelo tempo necessário ao atendimento e ao cumprimento de obrigações legais, ou até você solicitar a exclusão, quando aplicável.</p>
        <h2>Seus direitos</h2>
        <p>Você pode solicitar confirmação, acesso, correção, anonimização, portabilidade, exclusão dos dados e revogação de consentimento, nos casos previstos em lei.</p>
        <h2>Contato</h2>
        <p>Para exercer seus direitos ou tirar dúvidas, envie uma solicitação pela <Link to="/contato" className="font-semibold text-gold-dark underline">página de contato</Link>. Escreva “Privacidade” na observação para direcionar o atendimento.</p>
      </div>
    </article>
  );
}
