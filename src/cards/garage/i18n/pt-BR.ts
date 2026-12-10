// Garage door card strings: pt-BR. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Abrir",
    "close": "Fechar",
    "confirm": "Toque para confirmar",
    "changed": "Alterado {time}",
    "open_for": "Aberto há {duration}",
    "partly_open": "Parcialmente aberto",
    "camera": "Mostrar câmera",
    "door_view": "Mostrar portão",
    "customize": "Personalizar",
    "details": "Detalhes",
    "remotes_disabled": "Controles remotos desativados",
    "fault": "Falha {codes}",
    "battery": "Bateria reserva",
    "command_failed": "{name} não aceitou o comando.",
    "check": "Verificar agora",
    "checked": "Verificado agora",
    "check_failed": "Não foi possível verificar {name}: {error}",
    "activity": "Atividade recente",
    "no_activity": "Nenhuma alteração nos últimos 7 dias",
    "by": "por {name}",
    "light": "Luz",
    "stop": "Parar",
    "obstructed": "Obstrução",
    "motion": "Movimento",
    "vehicle": "Veículo estacionado",
    "vehicle_arriving": "Veículo chegando",
    "vehicle_leaving": "Veículo saindo",
    "percent_open": "Aberto em {percent}"
  },
  "camera": {
    "live": "Ao vivo",
    "stop_live": "Instantâneo",
    "expand": "Abrir câmera",
    "unavailable": "Câmera indisponível",
    "updated": "Atualizado {time}",
    "loading": "Carregando imagem…",
    "live_failed": "Falha no vídeo ao vivo. Exibindo imagens estáticas.",
    "talk": "Segure para falar",
    "talk_failed": "Não foi possível falar pela câmera.",
    "microphone_blocked": "Permita que este site use o microfone para falar.",
    "microphone_unavailable": "Para falar, abra o Home Assistant via HTTPS."
  },
  "card": {
    "name": "Portão de garagem",
    "description": "Um portão de garagem com controles, status e câmera.",
    "entity": "Portão de garagem",
    "compact": "Layout compacto",
    "choose": "Escolha um portão de garagem.",
    "not_found": "Portão de garagem não encontrado: {entity}",
    "error": "Não foi possível carregar o portão de garagem."
  },
  "customize": {
    "preview": "Pré-visualização",
    "preview_closed": "Fechado",
    "preview_open": "Aberto",
    "preview_light": "Luz",
    "size": "Tamanho",
    "style": "Estilo",
    "color": "Cor",
    "painted": "Pintado",
    "wood": "Amadeirado",
    "custom_color": "Cor personalizada",
    "windows": "Janelas",
    "glass": "Vidro",
    "hardware": "Dobradiças e puxadores decorativos",
    "trim": "Cor da moldura",
    "reset": "Redefinir"
  },
  "settings": {
    "confirm": "Confirmar antes de abrir ou fechar",
    "confirm_help": "Os portões só se movem após um segundo toque, então nunca são acionados por acidente.",
    "open_warning": "Destacar portões deixados abertos",
    "off": "Desligado"
  },
  "width": {
    "single": "Simples",
    "double": "Duplo"
  },
  "style": {
    "traditional": "Almofadado",
    "long_panel": "Almofadado longo",
    "shaker": "Estilo Shaker",
    "carriage": "Estilo cocheira",
    "farmhouse": "Estilo fazenda",
    "modern": "Liso",
    "plank": "Lambri",
    "glass": "Envidraçado"
  },
  "windows": {
    "none": "Nenhuma",
    "plain": "Simples",
    "grid": "Quadriculadas",
    "arched": "Em arco",
    "side": "Laterais"
  },
  "glass": {
    "tinted": "Fumê",
    "clear": "Transparente",
    "frosted": "Jateado"
  },
  "color": {
    "white": "Branco",
    "almond": "Amêndoa",
    "sandstone": "Arenito",
    "clay": "Argila",
    "gray": "Cinza",
    "charcoal": "Grafite",
    "black": "Preto",
    "brown": "Marrom",
    "bronze": "Bronze",
    "green": "Verde-inglês",
    "navy": "Azul-marinho",
    "red": "Vermelho-óxido",
    "aluminum": "Alumínio",
    "light_oak": "Carvalho claro",
    "cedar": "Cedro",
    "walnut": "Nogueira",
    "mahogany": "Mogno",
    "espresso": "Café",
    "driftwood": "Madeira flutuante"
  },
  "editor": {
    "name": "Nome",
    "camera": "Câmera",
    "camera_help": "Se vazio: uma câmera no próprio dispositivo do portão ou a única câmera na área dele.",
    "light_help": "Se vazio: a luz do próprio motor.",
    "talk": "Falar pela câmera",
    "talk_help": "A visualização ao vivo ganha um botão de segurar para falar. Requer uma câmera cuja visualização ao vivo (WebRTC) aceite áudio e o Home Assistant aberto via HTTPS.",
    "open_warning_help": "Minutos até um portão aberto ganhar um contorno âmbar (0 desativa).",
    "demo": "Demonstração (um portão simulado)"
  }
};

export default strings;
