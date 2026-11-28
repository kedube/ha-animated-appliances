import { demoDevice, type DemoFixture } from '../../shared/demo';
import { findApp } from './apps';

/** Simulated S95B through ollo69/ha-samsungtv-smart (richest of the three integrations). */
export function tvFixture(): DemoFixture {
  const mp = 'media_player.bedroom_tv';
  const sources = ['TV', 'HDMI 1', 'HDMI 2', 'Netflix', 'YouTube', 'Prime Video', 'Disney+', 'Plex', 'Spotify'];
  return {
    platform: 'samsungtv_smart',
    device: demoDevice('demo_s95b', 'Samsung Electronics', 'QN55S95BAFXZA ([TV] Samsung S95BA 55 TV)', 'Bedroom TV', {
      sw_version: 'Tizen',
      identifiers: [['samsungtv_smart', 'demo-uuid']],
    }),
    entities: [
      {
        entity_id: mp,
        state: 'on',
        attributes: {
          friendly_name: 'Bedroom TV',
          device_class: 'tv',
          supported_features: 24509 | 65536 | 131072,
          source_list: sources,
          source: 'Netflix',
          app_id: '3201907018807',
          media_title: 'Netflix',
          media_content_type: 'app',
          volume_level: 0.18,
          is_volume_muted: false,
          sound_mode: 'Standard',
          sound_mode_list: ['Standard', 'Optimized', 'Amplify', 'Adaptive Sound'],
          picture_mode: 'Movie',
          picture_mode_list: ['Dynamic', 'Standard', 'Movie', 'FILMMAKER MODE'],
        },
      },
      { entity_id: 'remote.bedroom_tv', state: 'unknown', attributes: { friendly_name: 'Bedroom TV' } },
    ],
    service(ctx, domain, service, data) {
      const cur = ctx.get(mp);
      if (!cur) return true;
      if (domain === 'media_player') {
        if (service === 'turn_on') ctx.set(mp, 'on');
        else if (service === 'turn_off') ctx.set(mp, 'off');
        else if (service === 'select_source' || (service === 'play_media' && data.media_content_type === 'app')) {
          const src = String(data.source ?? findApp(data.media_content_id)?.name ?? data.media_content_id);
          const app = findApp(src);
          ctx.set(mp, 'on', {
            source: src,
            app_id: app ? app.ids[0] : 'TV/HDMI',
            media_title: app ? app.name : src,
            media_content_type: app ? 'app' : 'video',
          });
        } else if (service === 'volume_set') ctx.set(mp, undefined, { volume_level: Number(data.volume_level), is_volume_muted: false });
        else if (service === 'volume_up') ctx.set(mp, undefined, { volume_level: Math.min(1, Number(cur.attributes.volume_level ?? 0) + 0.01) });
        else if (service === 'volume_down') ctx.set(mp, undefined, { volume_level: Math.max(0, Number(cur.attributes.volume_level ?? 0) - 0.01) });
        else if (service === 'volume_mute') ctx.set(mp, undefined, { is_volume_muted: !!data.is_volume_muted });
        else if (service === 'media_play_pause') ctx.set(mp, cur.state === 'playing' ? 'paused' : 'playing');
        else if (service === 'select_sound_mode') ctx.set(mp, undefined, { sound_mode: data.sound_mode });
      }
      if (domain === 'samsungtv_smart' && service === 'select_picture_mode') ctx.set(mp, undefined, { picture_mode: data.picture_mode });
      return true;
    },
  };
}

/** Simulated S95BD through HA core `samsungtv` ("Samsung Smart TV"). */
export function tvCoreFixture(): DemoFixture {
  const mp = 'media_player.living_room_tv';
  return {
    platform: 'samsungtv',
    device: demoDevice('demo_s95bd_core', 'Samsung Electronics', '', 'Living Room TV (QN65S95BDFXZA)', {
      model: null,
      model_id: 'QN65S95BDFXZA',
      connections: [['mac', 'f4:7b:09:00:00:00']],
      identifiers: [['samsungtv', 'demo-core-uuid']],
    }),
    entities: [
      {
        entity_id: mp,
        state: 'on',
        attributes: {
          friendly_name: 'Living Room TV',
          device_class: 'tv',
          // Includes TURN_ON because a samsungtv.turn_on automation exists.
          supported_features: 24509,
          source_list: ['TV', 'HDMI'],
          volume_level: 0.22,
          is_volume_muted: false,
        },
      },
      { entity_id: 'remote.living_room_tv', state: 'on', attributes: { friendly_name: 'Living Room TV' } },
    ],
    service(ctx, domain, service, data) {
      const cur = ctx.get(mp);
      if (!cur || domain !== 'media_player') return true;
      if (service === 'turn_on') ctx.set(mp, 'on');
      else if (service === 'turn_off') ctx.set(mp, 'off');
      else if (service === 'volume_set') ctx.set(mp, undefined, { volume_level: Number(data.volume_level) });
      else if (service === 'volume_mute') ctx.set(mp, undefined, { is_volume_muted: !cur.attributes.is_volume_muted });
      return true;
    },
  };
}
