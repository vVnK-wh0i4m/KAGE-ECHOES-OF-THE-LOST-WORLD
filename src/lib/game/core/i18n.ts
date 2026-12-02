// KAGE: Echoes of the Lost World - bilingual text (English / Vietnamese)

export type Lang = 'en' | 'vi'

export interface L10n {
  en: string
  vi: string
}

export function L(x: L10n | undefined | null, lang: Lang): string {
  return x ? x[lang] : ''
}

// UI dictionary (flat key -> {en, vi})
const D: Record<string, L10n> = {
  // ---------- common ----------
  begin: { en: 'BEGIN', vi: 'BẮT ĐẦU' },
  close: { en: 'Close', vi: 'Đóng' },
  cancel: { en: 'Cancel', vi: 'Hủy' },
  back: { en: 'Back', vi: 'Quay lại' },
  skip: { en: 'SKIP', vi: 'BỎ QUA' },
  continue_slash: { en: 'CONTINUE', vi: 'TIẾP TỤC' },

  // ---------- main menu ----------
  tagline: { en: 'A THIRD-PERSON OPEN-WORLD TALE', vi: 'HÀNH TRÌNH THẾ GIỚI MỞ - GÓC THỨ BA' },
  subtitle: { en: 'ECHOES OF THE LOST WORLD', vi: 'TIẾNG VANG THẾ GIỚI LẠC' },
  new_journey: { en: 'NEW JOURNEY', vi: 'HÀNH TRÌNH MỚI' },
  saved_game: { en: 'SAVED GAME', vi: 'ĐÃ LƯU' },
  no_save: { en: 'NO SAVE', vi: 'CHƯA CÓ SAVE' },
  settings: { en: 'SETTINGS', vi: 'CÀI ĐẶT' },
  settings_sub: { en: 'GRAPHICS · AUDIO', vi: 'ĐỒ HỌA · ÂM THANH' },
  how_to_play: { en: 'HOW TO PLAY', vi: 'HƯỚNG DẪN CHƠI' },
  controls_sub: { en: 'CONTROLS', vi: 'PHÍM' },
  credits: { en: 'CREDITS', vi: 'ĐÓNG GÓP' },
  about_sub: { en: 'ABOUT', vi: 'GIỚI THIỆU' },

  // ---------- loading ----------
  listening: { en: 'LISTENING TO THE VALLEY...', vi: 'LẮNG NGHE THUNG LŨNG...' },

  // ---------- how to play ----------
  howto_title: { en: 'HOW TO PLAY', vi: 'HƯỚNG DẪN CHƠI' },
  controls: { en: 'CONTROLS', vi: 'CÁC PHÍM' },
  the_valley: { en: 'THE VALLEY', vi: 'THUNG LŨNG' },
  movement: { en: 'Move', vi: 'Di chuyển' },
  look: { en: 'Look (click to capture)', vi: 'Nhìn (nhấp chuột để khóa)' },
  sprint: { en: 'Sprint', vi: 'Chạy nhanh' },
  jump: { en: 'Jump · Double jump in air', vi: 'Nhảy · Nhảy kép khi đang bay' },
  swim: { en: 'Swim (hold SPACE to float up)', vi: 'Bơi (giữ SPACE để nổi lên)' },
  climb: { en: 'Hold direction at cliffs to climb', vi: 'Giữ hướng khi tới vách đá để trèo' },
  interact: { en: 'Interact · Talk · Mine', vi: 'Tương tác · Nói chuyện · Đào' },
  inv_key: { en: 'Inventory', vi: 'Túi đồ' },
  journal_key: { en: 'Quest journal', vi: 'Nhật ký nhiệm vụ' },
  map_key: { en: 'World map', vi: 'Bản đồ' },
  craft_key: { en: 'Crafting', vi: 'Chế tạo' },
  esc_key: { en: 'Pause / Close', vi: 'Tạm dừng / Đóng' },
  tip_valley_1: { en: 'Explore freely: village, forest, river, lake, mountains and ancient ruins.', vi: 'Tự do khám phá: làng, rừng, sông, hồ, núi và tàn tích cổ.' },
  tip_valley_2: { en: 'Walk close to places to discover them — they appear on your map.', vi: 'Đến gần các địa điểm để khám phá — chúng sẽ hiện lên bản đồ.' },
  tip_valley_3: { en: 'Talk to Elder Haruki to begin the quest “The Forgotten Relic”.', vi: 'Nói chuyện với Trưởng Lão Haruki để bắt đầu nhiệm vụ "Thánh Tích Bị Lãng Quên".' },
  tip_valley_4: { en: 'Mine ore veins in the mountains and cliffs, gather wood, and craft tools.', vi: 'Đào quặng trên núi và vách đá, nhặt gỗ, rồi chế tạo công cụ.' },
  tip_valley_5: { en: 'Swim across Lake Seren, and climb the peaks with stamina.', vi: 'Bơi qua Hồ Seren, và trèo lên đỉnh núi bằng thể lực.' },
  tip_valley_6: { en: 'Gather Spirit Embers — 14 drift across the valley.', vi: 'Thu thập Hồn Hỏa — 14 hạt rải rác khắp thung lũng.' },
  tip_valley_7: { en: 'Rest at the village fire to skip to dawn. Days, weather and nights pass on their own.', vi: 'Nghỉ bên lửa trong làng để vượt đến bình minh. Ngày đêm và thời tiết trôi qua tự nhiên.' },
  tip_valley_8: { en: 'The game autosaves; you can also save from the pause menu.', vi: 'Game tự động lưu; bạn cũng có thể lưu từ menu tạm dừng.' },

  // ---------- loading tips ----------
  load_tip_1: { en: 'Spirit Embers hum louder near old stones.', vi: 'Hồn Hỏa ngân vang hơn khi gần đá cổ.' },
  load_tip_2: { en: 'Deep water can now be swum — hold SPACE to rise.', vi: 'Nước sâu giờ có thể bơi — giữ SPACE để nổi lên.' },
  load_tip_3: { en: 'Rest at the village fire to greet the dawn.', vi: 'Nghỉ bên lửa làng để đón bình minh.' },
  load_tip_4: { en: 'A stone pick mines ore three times faster.', vi: 'Cúp đá đào quặng nhanh gấp ba lần tay không.' },
  load_tip_5: { en: 'Cliffs can be climbed — watch your stamina.', vi: 'Vách đá trèo được — nhưng hãy chú ý thể lực.' },
  load_tip_6: { en: 'The temple gate remembers three sigils.', vi: 'Cổng đền nhớ ba ấn ký.' },

  // ---------- HUD ----------
  hints_line1: { en: 'I INVENTORY · J JOURNAL · M MAP · C CRAFT', vi: 'I TÚI ĐỒ · J NHẬT KÝ · M BẢN ĐỒ · C CHẾ TẠO' },
  hints_line2: { en: 'SHIFT SPRINT · SPACE JUMP ×2', vi: 'SHIFT CHẠY · SPACE NHẢY ×2' },
  hints_line3: { en: 'SPACE SWIM UP · CLIMB AT CLIFFS', vi: 'SPACE NỔI · TRÈO TẠI VÁCH ĐÁ' },
  stamina: { en: 'STAMINA', vi: 'THỂ LỰC' },
  day: { en: 'Day', vi: 'Ngày' },
  quest_relic: { en: 'THE FORGOTTEN RELIC', vi: 'THÁNH TÍCH BỊ LÃNG QUÊN' },
  click_to_look: { en: 'CLICK TO LOOK · WASD MOVE · E INTERACT · C CRAFT · ESC MENU', vi: 'NHẤP CHUỘT ĐỂ NHÌN · WASD DI CHUYỂN · E TƯƠNG TÁC · C CHẾ TẠO · ESC MENU' },

  // ---------- compass ----------
  n: { en: 'N', vi: 'B' }, ne: { en: 'NE', vi: 'ĐB' }, e: { en: 'E', vi: 'Đ' }, se: { en: 'SE', vi: 'ĐN' },
  s: { en: 'S', vi: 'N' }, sw: { en: 'SW', vi: 'TN' }, w: { en: 'W', vi: 'T' }, nw: { en: 'NW', vi: 'TB' },

  // ---------- pause ----------
  paused: { en: 'PAUSED', vi: 'TẠM DỪNG' },
  resume: { en: 'RESUME', vi: 'TIẾP TỤC' },
  save_game: { en: 'SAVE GAME', vi: 'LƯU GAME' },
  auto45: { en: 'AUTO 45S', vi: 'TỰ LƯU 45S' },
  now: { en: 'NOW', vi: 'LIỀN' },
  world_map: { en: 'WORLD MAP', vi: 'BẢN ĐỒ' },
  quest_journal: { en: 'QUEST JOURNAL', vi: 'NHẬT KÝ' },
  inventory: { en: 'INVENTORY', vi: 'TÚI ĐỒ' },
  crafting: { en: 'CRAFTING', vi: 'CHẾ TẠO' },
  quit_to_menu: { en: 'QUIT TO MENU', vi: 'THOÁT VỀ MENU' },
  pause_note: { en: 'PROGRESS IS ALSO SAVED ON QUEST EVENTS', vi: 'TIẾN TRÌNH CŨNG ĐƯỢC LƯU KHI CÓ SỰ KIỆN NHIỆM VỤ' },

  // ---------- settings ----------
  graphics: { en: 'GRAPHICS', vi: 'ĐỒ HỌA' },
  audio: { en: 'AUDIO', vi: 'ÂM THANH' },
  controls_iface: { en: 'CONTROLS & INTERFACE', vi: 'ĐIỀU KHIỂN & GIAO DIỆN' },
  language: { en: 'Language', vi: 'Ngôn ngữ' },
  quality_preset: { en: 'Quality preset', vi: 'Cấu hình chất lượng' },
  low_hint: { en: 'LOW suits Intel Iris Xe', vi: 'LOW hợp cho Intel Iris Xe' },
  res_scale: { en: 'Resolution scale', vi: 'Tỉ lệ độ phân giải' },
  render_dist: { en: 'Render distance', vi: 'Tầm hiển thị' },
  shadows: { en: 'Shadows', vi: 'Đổ bóng' },
  off: { en: 'OFF', vi: 'TẮT' }, low: { en: 'LOW', vi: 'THẤP' }, high: { en: 'HIGH', vi: 'CAO' }, med: { en: 'MED', vi: 'VỪA' },
  veg_density: { en: 'Vegetation density', vi: 'Mật độ cây cối' },
  ground_grass: { en: 'Ground grass', vi: 'Cỏ mặt đất' },
  effects_level: { en: 'Effects level', vi: 'Mức hiệu ứng' },
  master_vol: { en: 'Master volume', vi: 'Âm lượng tổng' },
  ambience: { en: 'Ambience', vi: 'Âm môi trường' },
  sfx: { en: 'Effects', vi: 'Hiệu ứng âm' },
  mouse_sens: { en: 'Mouse sensitivity', vi: 'Độ nhạy chuột' },
  invert_y: { en: 'Invert Y axis', vi: 'Đảo trục Y' },
  fps_counter: { en: 'FPS counter', vi: 'Hiển thị FPS' },
  reset_defaults: { en: 'RESET DEFAULTS', vi: 'ĐẶT LẠI MẶC ĐỊNH' },

  // ---------- inventory ----------
  select_item: { en: 'Select an item to read its story.', vi: 'Chọn một vật phẩm để đọc câu chuyện của nó.' },
  spirit_embers_count: { en: 'SPIRIT EMBERS', vi: 'HỒN HỎA' },

  // ---------- journal ----------
  quest_journal_title: { en: 'QUEST JOURNAL', vi: 'NHẬT KÝ NHIỆM VỤ' },
  not_started: { en: 'NOT STARTED', vi: 'CHƯA BẮT ĐẦU' },
  active: { en: 'ACTIVE', vi: 'ĐANG LÀM' },
  completed: { en: 'COMPLETED', vi: 'HOÀN THÀNH' },
  given_by: { en: 'Given by Elder Haruki of Emberhollow Village.', vi: 'Nhận từ Trưởng Lão Haruki của Làng Emberhollow.' },
  speak_to_begin: { en: 'Speak with Elder Haruki by the village fire to begin.', vi: 'Nói chuyện với Trưởng Lão Haruki bên lửa làng để bắt đầu.' },
  stat_embers: { en: 'SPIRIT EMBERS', vi: 'HỒN HỎA' },
  stat_places: { en: 'PLACES DISCOVERED', vi: 'ĐỊA ĐIỂM KHÁM PHÁ' },
  stat_sigils: { en: 'SIGILS AWAKENED', vi: 'ẤN KÝ ĐÁNH THỨC' },
  stat_mined: { en: 'ORE MINED', vi: 'QUẶNG ĐÃ ĐÀO' },

  // ---------- map ----------
  world_map_title: { en: 'WORLD MAP', vi: 'BẢN ĐỒ THẾ GIỚI' },
  discovered: { en: 'DISCOVERED', vi: 'ĐÃ KHÁM PHÁ' },
  quest_target: { en: 'QUEST TARGET', vi: 'MỤC TIÊU NHIỆM VỤ' },
  places_found: { en: 'PLACES FOUND', vi: 'ĐỊA ĐIỂM' },
  m_to_close: { en: 'M TO CLOSE', vi: 'M ĐỂ ĐÓNG' },

  // ---------- crafting ----------
  crafting_title: { en: 'CRAFTING', vi: 'CHẾ TẠO' },
  craft: { en: 'CRAFT', vi: 'CHẾ TẠO' },
  owned: { en: 'OWNED', vi: 'ĐÃ CÓ' },
  missing: { en: 'Missing materials', vi: 'Thiếu nguyên liệu' },
  mine_hint: { en: 'Mine ore in the mountains · gather wood in the forests', vi: 'Đào quặng trên núi · nhặt gỗ trong rừng' },

  // ---------- intro ----------
  intro_skip: { en: 'SKIP', vi: 'BỎ QUA' },
  intro_next_hint: { en: 'SPACE / CLICK TO CONTINUE', vi: 'SPACE / NHẤP CHUỘT ĐỂ TIẾP' },

  // ---------- credits ----------
  credits_engine: { en: 'Engine Three.js · WebGL — world, textures and sounds generated procedurally', vi: 'Engine Three.js · WebGL — thế giới, chất liệu và âm thanh sinh tự động' },
  credits_built: { en: 'Built with Next.js · TypeScript · Web Audio API', vi: 'Xây bằng Next.js · TypeScript · Web Audio API' },
  credits_quote: { en: '“A small world, alive, is worth more than a vast one that exists only in description.”', vi: '“Một thế giới nhỏ nhưng sống động còn đáng giá hơn một thế giới mênh mông chỉ tồn tại trên lời mô tả.”' },
}

export function t(lang: Lang, key: keyof typeof D): string {
  return D[key][lang]
}

// Intro cutscene slides
export const INTRO_SLIDES: { title: L10n; body: L10n }[] = [
  {
    title: { en: 'KAGE', vi: 'KAGE' },
    body: {
      en: 'ECHOES OF THE LOST WORLD — a valley that time forgot.',
      vi: 'TIẾNG VANG THẾ GIỚI LẠC — một thung lũng bị thời gian lãng quên.',
    },
  },
  {
    title: { en: 'A WORLD THAT SANG', vi: 'MỘT THẾ GIỚI TỪNG CA HÁT' },
    body: {
      en: 'Long ago this valley sang. The Temple of Kage kept a relic — the living heart of the land — and the mountains gave their gold, iron and crystal freely.',
      vi: 'Thuở xưa thung lũng này ngân vang. Đền Kage giữ một thánh tích — trái tim sống của vùng đất — còn núi non rộng lòng ban vàng, sắt và pha lê.',
    },
  },
  {
    title: { en: 'THE SILENCE', vi: 'CƠN IM LẶNG' },
    body: {
      en: 'Then the relic was lost, the vault sealed itself, and the echoes faded. The mines emptied. The fires burned lower. The valley grew quiet.',
      vi: 'Rồi thánh tích mất tích, hầm đền tự đóng, tiếng vọng tắt dần. Mỏ quặng trống rỗng. Ngọn lửa nhỏ dần. Thung lũng chìm vào tĩnh lặng.',
    },
  },
  {
    title: { en: 'THE SHADOW-WALKER', vi: 'KẺ DẠO BÓNG' },
    body: {
      en: 'You are a shadow-walker — the last of those who once crossed worlds. Emberhollow Village took you in. Tonight, by the fire, an old man will finally ask for help.',
      vi: 'Bạn là Kẻ Dạo Bóng — người cuối cùng trong dòng dày từng băng qua các thế giới. Làng Emberhollow nhận bạn về. Đêm nay, bên đống lửa, một ông lão sẽ lên tiếng cầu cứu.',
    },
  },
  {
    title: { en: 'YOUR ROAD', vi: 'CON ĐƯỜNG CỦA BẠN' },
    body: {
      en: 'Swim the lake. Climb the cliffs. Mine the bones of the mountain, and craft what you need from them. The forgotten relic waits below.',
      vi: 'Bơi qua hồ. Trèo lên vách đá. Đào xương tủy của núi, và chế tạo những gì bạn cần. Thánh tích bị lãng quên đang chờ bên dưới.',
    },
  },
  {
    title: { en: 'BEGIN', vi: 'BẮT ĐẦU' },
    body: {
      en: 'The valley remembers. It is waiting for you.',
      vi: 'Thung lũng còn nhớ. Nó đang đợi bạn.',
    },
  },
]
