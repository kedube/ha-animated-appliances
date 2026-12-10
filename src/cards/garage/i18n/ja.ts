// Garage door card strings: ja. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "開く",
    "close": "閉じる",
    "confirm": "タップして確認",
    "changed": "状態変化：{time}",
    "open_for": "開いてから {duration}",
    "partly_open": "一部開いています",
    "camera": "カメラを表示",
    "door_view": "ドアを表示",
    "customize": "カスタマイズ",
    "details": "詳細",
    "remotes_disabled": "リモコン無効",
    "fault": "故障 {codes}",
    "battery": "バックアップバッテリー",
    "command_failed": "{name} はコマンドを受け付けませんでした。",
    "check": "今すぐ確認",
    "checked": "たった今確認しました",
    "check_failed": "{name} を確認できませんでした：{error}",
    "activity": "最近のアクティビティ",
    "no_activity": "過去 7 日間に変化はありません",
    "by": "{name} による操作",
    "light": "ライト",
    "stop": "停止",
    "obstructed": "障害物",
    "motion": "動きを検知",
    "vehicle": "駐車中",
    "vehicle_arriving": "車両が到着中",
    "vehicle_leaving": "車両が出発中",
    "percent_open": "{percent} 開いています"
  },
  "camera": {
    "live": "ライブ",
    "stop_live": "静止画",
    "expand": "カメラを開く",
    "unavailable": "カメラを利用できません",
    "updated": "更新：{time}",
    "loading": "画像を読み込んでいます…",
    "live_failed": "ライブ映像を再生できませんでした。静止画を表示しています。",
    "talk": "長押しで話す",
    "talk_failed": "カメラを通して話せませんでした。",
    "microphone_blocked": "話すには、このサイトにマイクの使用を許可してください。",
    "microphone_unavailable": "話すには、Home Assistant を HTTPS で開く必要があります。"
  },
  "card": {
    "name": "ガレージドア",
    "description": "ガレージドアの操作、状態、カメラを表示します。",
    "entity": "ガレージドア",
    "compact": "コンパクトレイアウト",
    "choose": "ガレージドアを選択してください。",
    "not_found": "ガレージドアが見つかりません：{entity}",
    "error": "ガレージドアを読み込めませんでした。"
  },
  "customize": {
    "preview": "プレビュー",
    "preview_closed": "閉",
    "preview_open": "開",
    "preview_light": "ライト",
    "size": "サイズ",
    "style": "スタイル",
    "color": "色",
    "painted": "塗装",
    "wood": "木目調",
    "custom_color": "カスタムカラー",
    "windows": "窓",
    "glass": "ガラス",
    "hardware": "装飾用ハンドルとヒンジ",
    "trim": "枠の色",
    "reset": "リセット"
  },
  "settings": {
    "confirm": "開閉の前に確認する",
    "confirm_help": "ドアは 2 回目のタップで初めて動くため、誤って操作されることはありません。",
    "open_warning": "開いたままのドアを強調表示",
    "off": "オフ"
  },
  "width": {
    "single": "1 台用",
    "double": "2 台用"
  },
  "style": {
    "traditional": "レイズドパネル",
    "long_panel": "ロングパネル",
    "shaker": "シェーカー",
    "carriage": "キャリッジハウス",
    "farmhouse": "ファームハウス",
    "modern": "フラット",
    "plank": "板張り",
    "glass": "全面ガラス"
  },
  "windows": {
    "none": "なし",
    "plain": "シンプル",
    "grid": "格子",
    "arched": "アーチ",
    "side": "片側"
  },
  "glass": {
    "tinted": "スモーク",
    "clear": "透明",
    "frosted": "すりガラス"
  },
  "color": {
    "white": "ホワイト",
    "almond": "アーモンド",
    "sandstone": "サンドストーン",
    "clay": "クレイ",
    "gray": "グレー",
    "charcoal": "チャコール",
    "black": "ブラック",
    "brown": "ブラウン",
    "bronze": "ブロンズ",
    "green": "ハンターグリーン",
    "navy": "ネイビー",
    "red": "バーンレッド",
    "aluminum": "アルミ",
    "light_oak": "ライトオーク",
    "cedar": "シダー",
    "walnut": "ウォールナット",
    "mahogany": "マホガニー",
    "espresso": "エスプレッソ",
    "driftwood": "ドリフトウッド"
  },
  "editor": {
    "name": "名前",
    "camera": "カメラ",
    "camera_help": "空欄の場合：ドアのデバイスにあるカメラ、またはそのエリアにある唯一のカメラ。",
    "light_help": "空欄の場合：開閉装置本体のライト。",
    "talk": "カメラを通して話す",
    "talk_help": "ライブ映像に長押しで話すボタンが表示されます。ライブ映像（WebRTC）で音声を受け付けるカメラと、HTTPS で開いた Home Assistant が必要です。",
    "open_warning_help": "開いたままのドアが琥珀色の枠で囲まれるまでの分数（0 でオフ）。",
    "demo": "デモ（シミュレーションのドア）"
  }
};

export default strings;
