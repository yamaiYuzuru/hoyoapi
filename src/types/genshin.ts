export interface DailyNoteResponse {
  retcode: number;
  message: string;
  data: {
    current_resin: number;
    max_resin: number;
    resin_recovery_time: string;
    finished_task_num: number;
    total_task_num: number;
    is_extra_task_reward_received: boolean;
    remain_resin_discount_num: number;
    resin_discount_num_limit: number;
    current_expedition_num: number;
    max_expedition_num: number;
    expeditions: {
      avatar_side_icon: string;
      status: "Finished" | "Ongoing";
      remained_time: string;
    }[];
    current_home_coin: number;
    max_home_coin: number;
    home_coin_recovery_time: string;
  };
}

export interface GenshinUserInfo {
  role: {
    nickname: string;
    region: string;
    level: number;
    world_level: number;
    namecard: string;
    signature: string;
  };
  avatars: {
    id: number;
    name: string;
    element: string;
    level: number;
    rarity: number;
    image: string;
  }[];
  stats: {
    active_day_number: number;
    achievement_number: number;
    anemoculus_number: number;
    geoculus_number: number;
    avatar_number: number;
    way_point_number: number;
    domain_number: number;
  };
  world_explorations: {
    id: number;
    name: string;
    exploration_percentage: number;
    level: number;
  }[];
}
