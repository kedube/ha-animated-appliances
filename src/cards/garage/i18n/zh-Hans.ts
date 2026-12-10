// Garage door card strings: zh-Hans. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "打开",
    "close": "关闭",
    "confirm": "点击确认",
    "changed": "上次变化：{time}",
    "open_for": "已打开 {duration}",
    "partly_open": "部分打开",
    "camera": "显示摄像头",
    "door_view": "显示车库门",
    "customize": "自定义",
    "details": "详情",
    "remotes_disabled": "遥控器已禁用",
    "fault": "故障 {codes}",
    "battery": "备用电池",
    "command_failed": "{name} 未接受该命令。",
    "check": "立即检查",
    "checked": "刚刚已检查",
    "check_failed": "无法检查{name}：{error}",
    "activity": "最近活动",
    "no_activity": "过去 7 天没有变化",
    "by": "由{name}触发",
    "light": "灯光",
    "stop": "停止",
    "obstructed": "障碍物",
    "motion": "检测到移动",
    "vehicle": "车辆已停放",
    "vehicle_arriving": "车辆驶入中",
    "vehicle_leaving": "车辆驶出中",
    "percent_open": "已打开 {percent}"
  },
  "camera": {
    "live": "实时",
    "stop_live": "快照",
    "expand": "打开摄像头",
    "unavailable": "摄像头不可用",
    "updated": "上次更新：{time}",
    "loading": "正在加载图像…",
    "live_failed": "实时视频播放失败。正在显示快照。",
    "talk": "按住说话",
    "talk_failed": "无法通过摄像头讲话。",
    "microphone_blocked": "请允许此网站使用麦克风以便讲话。",
    "microphone_unavailable": "讲话需要通过 HTTPS 打开 Home Assistant。"
  },
  "card": {
    "name": "车库门",
    "description": "带控制、状态和摄像头的车库门。",
    "entity": "车库门",
    "compact": "紧凑布局",
    "choose": "请选择一个车库门。",
    "not_found": "未找到车库门：{entity}",
    "error": "无法加载车库门。"
  },
  "customize": {
    "preview": "预览",
    "preview_closed": "已关闭",
    "preview_open": "已打开",
    "preview_light": "灯光",
    "size": "尺寸",
    "style": "款式",
    "color": "颜色",
    "painted": "漆面",
    "wood": "仿木纹",
    "custom_color": "自定义颜色",
    "windows": "窗户",
    "glass": "玻璃",
    "hardware": "装饰把手和合页",
    "trim": "门框颜色",
    "reset": "重置"
  },
  "settings": {
    "confirm": "打开或关闭前需确认",
    "confirm_help": "车库门只有在第二次点击后才会移动，因此不会被误操作。",
    "open_warning": "突出显示未关闭的门",
    "off": "关闭"
  },
  "width": {
    "single": "单车位",
    "double": "双车位"
  },
  "style": {
    "traditional": "短方格",
    "long_panel": "长方格",
    "shaker": "夏克风格",
    "carriage": "马车房风格",
    "farmhouse": "农舍风格",
    "modern": "平板",
    "plank": "条板",
    "glass": "全景玻璃"
  },
  "windows": {
    "none": "无",
    "plain": "普通",
    "grid": "格栅",
    "arched": "拱形",
    "side": "侧边"
  },
  "glass": {
    "tinted": "有色",
    "clear": "透明",
    "frosted": "磨砂"
  },
  "color": {
    "white": "白色",
    "almond": "杏仁色",
    "sandstone": "砂岩色",
    "clay": "陶土色",
    "gray": "灰色",
    "charcoal": "炭灰色",
    "black": "黑色",
    "brown": "棕色",
    "bronze": "古铜色",
    "green": "墨绿色",
    "navy": "海军蓝",
    "red": "枣红色",
    "aluminum": "铝银色",
    "light_oak": "浅橡木",
    "cedar": "雪松木",
    "walnut": "胡桃木",
    "mahogany": "桃花心木",
    "espresso": "深咖啡色",
    "driftwood": "浮木"
  },
  "editor": {
    "name": "名称",
    "camera": "摄像头",
    "camera_help": "留空时：使用门所在设备上的摄像头，或其区域内唯一的摄像头。",
    "light_help": "留空时：使用开门器自带的灯。",
    "talk": "通过摄像头讲话",
    "talk_help": "实时画面会出现“按住说话”按钮。需要摄像头的实时画面（WebRTC）能接收声音，并通过 HTTPS 打开 Home Assistant。",
    "open_warning_help": "门打开多少分钟后显示琥珀色边框（0 表示关闭）。",
    "demo": "演示（模拟车库门）"
  }
};

export default strings;
