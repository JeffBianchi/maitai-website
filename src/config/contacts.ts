import i18next from 'i18next';

export const contactConfig = {
  address: "São Paulo, SP",
  whatsappMessages: {
    default: "Olá! Gostaria de saber mais sobre os serviços da MaitAi.",
    contact: "Olá! Gostaria de entrar em contato com a MaitAi.",
    analysis: "Olá! Gostaria de agendar uma análise gratuita dos meus processos de TI.",
    outsourcing: "Olá! Gostaria de conhecer o serviço de Outsourcing de TI da MaitAi.",
    recrutamento: "Olá! Gostaria de saber mais sobre o serviço de Recrutamento Tech da MaitAi.",
    consultoria: "Olá! Gostaria de saber mais sobre a Consultoria Estratégica da MaitAi.",
    automacao: "Olá! Gostaria de saber mais sobre o serviço de Automação de Processos da MaitAi.",
    convert: "Olá! Gostaria de ver o MaitAI Convert em ação e agendar uma demonstração.",
    seguranca: "Olá! Gostaria de saber mais sobre o serviço de Segurança da Informação da MaitAi.",
    cloud: "Olá! Gostaria de saber mais sobre Cloud Solutions da MaitAi.",
    dados: "Olá! Gostaria de saber mais sobre o serviço de Análise de Dados da MaitAi.",
    sobre: "Olá! Gostaria de conhecer melhor a MaitAi e seus serviços."
  }
};

// Contacts come from the environment, so none of them live in the repository.
const contacts = {
  brazil: {
    phone: import.meta.env.VITE_CONTACT_PHONE_BR ?? '',
    email: import.meta.env.VITE_CONTACT_EMAIL_BR ?? 'contato@example.com',
  },
  international: {
    phone: import.meta.env.VITE_CONTACT_PHONE_INTL ?? '',
    email: import.meta.env.VITE_CONTACT_EMAIL_INTL ?? 'hello@example.com',
  },
};

/** Brazilian Portuguese visitors get the Brazilian contact; everyone else the international one. */
export const getActiveContact = () => {
  const { phone, email } = i18next.language === 'pt-BR' ? contacts.brazil : contacts.international;
  return { display: phone, raw: phone.replace(/\D/g, ''), email };
};

export const getWhatsappUrl = (message: string = contactConfig.whatsappMessages.default) =>
  `https://api.whatsapp.com/send?phone=${getActiveContact().raw}&text=${encodeURIComponent(message)}`;
