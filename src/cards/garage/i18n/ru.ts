// Garage door card strings: ru. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Открыть",
    "close": "Закрыть",
    "confirm": "Нажмите для подтверждения",
    "changed": "Изменено {time}",
    "open_for": "Открыта {duration}",
    "partly_open": "Частично открыта",
    "camera": "Показать камеру",
    "door_view": "Показать дверь",
    "customize": "Настроить",
    "details": "Подробнее",
    "remotes_disabled": "Пульты отключены",
    "fault": "Неисправность {codes}",
    "battery": "Резервная батарея",
    "command_failed": "{name}: команда не принята.",
    "check": "Проверить сейчас",
    "checked": "Только что проверено",
    "check_failed": "{name}: не удалось проверить состояние: {error}",
    "activity": "Недавние события",
    "no_activity": "За последние 7 дней изменений не было",
    "by": "Инициатор: {name}",
    "light": "Свет",
    "stop": "Остановить",
    "obstructed": "Препятствие",
    "motion": "Движение",
    "vehicle": "Автомобиль припаркован",
    "vehicle_arriving": "Автомобиль заезжает",
    "vehicle_leaving": "Автомобиль выезжает",
    "percent_open": "Открыта на {percent}"
  },
  "camera": {
    "live": "Трансляция",
    "stop_live": "Снимок",
    "expand": "Открыть камеру",
    "unavailable": "Камера недоступна",
    "updated": "Обновлено {time}",
    "loading": "Загрузка изображения…",
    "live_failed": "Не удалось запустить прямую трансляцию. Отображаются снимки.",
    "talk": "Удерживайте, чтобы говорить",
    "talk_failed": "Не удалось говорить через камеру.",
    "microphone_blocked": "Разрешите этому сайту использовать микрофон, чтобы говорить.",
    "microphone_unavailable": "Чтобы говорить, откройте Home Assistant по HTTPS."
  },
  "card": {
    "name": "Гаражная дверь",
    "description": "Гаражная дверь с управлением, состоянием и камерой.",
    "entity": "Гаражная дверь",
    "compact": "Компактный макет",
    "choose": "Выберите гаражную дверь.",
    "not_found": "Гаражная дверь не найдена: {entity}",
    "error": "Не удалось загрузить гаражную дверь."
  },
  "customize": {
    "preview": "Предпросмотр",
    "preview_closed": "Закрыта",
    "preview_open": "Открыта",
    "preview_light": "Свет",
    "size": "Размер",
    "style": "Стиль",
    "color": "Цвет",
    "painted": "Окрашенные",
    "wood": "Под дерево",
    "custom_color": "Свой цвет",
    "windows": "Окна",
    "glass": "Стекло",
    "hardware": "Декоративные ручки и петли",
    "trim": "Цвет обрамления",
    "reset": "Сбросить"
  },
  "settings": {
    "confirm": "Подтверждать открытие и закрытие",
    "confirm_help": "Двери начинают движение только после второго нажатия, поэтому случайное срабатывание исключено.",
    "open_warning": "Выделять двери, оставленные открытыми",
    "off": "Выкл."
  },
  "width": {
    "single": "Одинарная",
    "double": "Двойная"
  },
  "style": {
    "traditional": "Филёнка",
    "long_panel": "Длинная филёнка",
    "shaker": "Стиль шейкер",
    "carriage": "Имитация распашных",
    "farmhouse": "Фермерский стиль",
    "modern": "Гладкая",
    "plank": "Доска",
    "glass": "Панорамная"
  },
  "windows": {
    "none": "Нет",
    "plain": "Простые",
    "grid": "С раскладкой",
    "arched": "Арочные",
    "side": "Боковые"
  },
  "glass": {
    "tinted": "Тонированное",
    "clear": "Прозрачное",
    "frosted": "Матовое"
  },
  "color": {
    "white": "Белый",
    "almond": "Миндальный",
    "sandstone": "Песчаник",
    "clay": "Глина",
    "gray": "Серый",
    "charcoal": "Антрацит",
    "black": "Чёрный",
    "brown": "Коричневый",
    "bronze": "Бронза",
    "green": "Тёмно-зелёный",
    "navy": "Тёмно-синий",
    "red": "Бордовый",
    "aluminum": "Алюминий",
    "light_oak": "Светлый дуб",
    "cedar": "Кедр",
    "walnut": "Орех",
    "mahogany": "Красное дерево",
    "espresso": "Эспрессо",
    "driftwood": "Плавник"
  },
  "editor": {
    "name": "Название",
    "camera": "Камера",
    "camera_help": "Если пусто: камера на устройстве двери или единственная камера в её пространстве.",
    "light_help": "Если пусто: собственный свет привода.",
    "talk": "Говорить через камеру",
    "talk_help": "В прямом эфире появится кнопка «Удерживайте, чтобы говорить». Нужна камера, прямой эфир которой (WebRTC) принимает звук, и Home Assistant, открытый по HTTPS.",
    "open_warning_help": "Через сколько минут открытая дверь выделяется оранжевой рамкой (0 — отключено).",
    "demo": "Демо (имитация ворот)"
  }
};

export default strings;
