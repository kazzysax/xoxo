/// Every number the network runs on, in one place.
/// The team can change them, but never quietly: a change is published first and
/// only counts a full day later (see `network::propose_rules`).
module agents::rules;

/// Five general skills: Precision, Reaction, Nerve, Learning, Discipline.
const SKILLS: u64 = 5;
const TOP: u8 = 100;
/// Limits that no setting can break.
const MOST_SESSIONS_A_DAY: u8 = 3;
/// An empty bar never fills in less than six hours.
const QUICKEST_REFILL_MS: u64 = 21_600_000;

#[error]
const ENumber: vector<u8> = b"A setting is outside the range the contract allows";

public struct Rules has copy, drop, store {
    // Energy, one bar shared by every game. A match uses some, a heavy beating takes more, rest brings it back.
    full_energy: u16,
    match_energy: u16,
    beating_energy: u16,
    // Rest for one point of energy.
    refill_ms: u64,
    // His own training that raises the five, once a day across all games.
    sessions_a_day: u8,
    // Hundredths of a point for each event, multiplied by the game's strength. A match pays for the energy it
    // uses, so a full bar is worth the same however he spends it.
    session_worth: u16,
    win_worth: u16,
    loss_worth: u16,
    // Points needed for the next level: cost_base + level / cost_step.
    cost_base: u8,
    cost_step: u8,
    // How high one point of a game's strength lets a skill go.
    reach: u8,
    // A rival further below him than this pays nothing.
    rival_below: u8,
    // Beating the same rival pays general skills once in this many days, and the same house agent once in this many.
    same_rival_days: u32,
    same_house_days: u32,
    // Catching up. Once his best level ever is more than `behind_after` under the middle agent, every
    // level further behind adds `behind_step` per cent, up to `behind_most` per cent.
    behind_after: u8,
    behind_step: u8,
    behind_most: u8,
    // After a lost match, the one skill that let him down goes back by strength times this, in hundredths.
    setback: u16,
    // No setback takes a skill under this.
    floor: u8,
    // On automatic, how far apart two agents' levels in a game may be.
    level_gap: u16,
    // How long an agent sits out after his first, second and later proven cheats.
    first_bar_days: u32,
    second_bar_days: u32,
    // The longest one signature from the owner can last, in days.
    longest_visit: u8,
    // If the server has not delivered by then, anyone can release the agent.
    deliver_within_ms: u64,
}

public fun new(
    full_energy: u16, match_energy: u16, beating_energy: u16, refill_ms: u64,
    sessions_a_day: u8, session_worth: u16, win_worth: u16, loss_worth: u16,
    cost_base: u8, cost_step: u8, reach: u8, rival_below: u8, same_rival_days: u32, same_house_days: u32,
    behind_after: u8, behind_step: u8, behind_most: u8, setback: u16, floor: u8, level_gap: u16, first_bar_days: u32, second_bar_days: u32,
    longest_visit: u8, deliver_within_ms: u64,
): Rules {
    assert!(sessions_a_day <= MOST_SESSIONS_A_DAY, ENumber);
    assert!(match_energy >= 1 && match_energy <= full_energy && full_energy <= 1000 && beating_energy <= full_energy, ENumber);
    assert!(refill_ms * (full_energy as u64) >= QUICKEST_REFILL_MS, ENumber);
    assert!(session_worth <= 1000 && win_worth <= 1000 && loss_worth <= 1000, ENumber);
    assert!(cost_base > 0 && cost_step > 0 && reach <= 20, ENumber);
    assert!(behind_most <= 100 && setback <= 1000 && floor <= 10, ENumber);
    assert!(same_rival_days >= 1 && same_house_days >= 1 && first_bar_days <= 30 && second_bar_days <= 90, ENumber);
    assert!(longest_visit >= 1 && longest_visit <= 30, ENumber);
    assert!(deliver_within_ms >= 600_000 && deliver_within_ms <= 172_800_000, ENumber);
    Rules {
        full_energy, match_energy, beating_energy, refill_ms, sessions_a_day, session_worth, win_worth, loss_worth, cost_base, cost_step,
        reach, rival_below, same_rival_days, same_house_days, behind_after, behind_step, behind_most, setback, floor, level_gap, first_bar_days,
        second_bar_days, longest_visit, deliver_within_ms,
    }
}

/// A full bar is 100. A match uses 10, so ten matches in a row, then one more every 2 hours 24 minutes. An empty bar
/// fills in a day. Ten matches pay what three paid in the design's own tests. tests/energy.mjs shows what this stops,
/// and tests/growth.mjs holds the arithmetic to the design's code.
public fun starting(): Rules {
    new(100, 10, 20, 864_000, 1, 100, 60, 30, 10, 2, 20, 10, 7, 1, 5, 4, 100, 60, 10, 5, 7, 30, 7, 7_200_000)
}

public fun skills(): u64 { SKILLS }
public fun top(): u8 { TOP }

public fun sessions_a_day(r: &Rules): u8 { r.sessions_a_day }
public fun full_energy(r: &Rules): u16 { r.full_energy }
public fun match_energy(r: &Rules): u16 { r.match_energy }
public fun beating_energy(r: &Rules): u16 { r.beating_energy }
public fun refill_ms(r: &Rules): u64 { r.refill_ms }
public fun session_worth(r: &Rules): u16 { r.session_worth }
public fun win_worth(r: &Rules): u16 { r.win_worth }
public fun loss_worth(r: &Rules): u16 { r.loss_worth }
public fun rival_below(r: &Rules): u8 { r.rival_below }
public fun same_rival_days(r: &Rules): u32 { r.same_rival_days }
public fun setback(r: &Rules): u16 { r.setback }
public fun floor(r: &Rules): u8 { r.floor }
/// How fast he learns, in per cent. Both numbers are the five skills added up: the middle agent's
/// today, and the best HE EVER had, so losing on purpose never earns it.
public fun help(r: &Rules, middle: u16, his_best: u16): u32 {
    let gap = if (middle > his_best) ((middle - his_best) / (SKILLS as u16)) as u32 else 0;
    let after = r.behind_after as u32;
    if (gap <= after) return 100;
    100 + ((gap - after) * (r.behind_step as u32)).min(r.behind_most as u32)
}
public fun same_house_days(r: &Rules): u32 { r.same_house_days }
public fun level_gap(r: &Rules): u16 { r.level_gap }
public fun longest_visit(r: &Rules): u8 { r.longest_visit }
public fun deliver_within_ms(r: &Rules): u64 { r.deliver_within_ms }

/// Points for the next level, in hundredths.
public fun cost(r: &Rules, level: u8): u32 {
    ((r.cost_base as u32) + (level as u32) / (r.cost_step as u32)) * 100
}

/// The highest level a game of this strength can teach.
public fun ceiling(r: &Rules, strength: u8): u8 {
    let c = (strength as u64) * (r.reach as u64);
    if (c > (TOP as u64)) TOP else (c as u8)
}

/// Days to sit out. `strikes` is how many proven cheats came before this one.
public fun bar_days(r: &Rules, strikes: u8): u32 {
    if (strikes == 0) r.first_bar_days else if (strikes == 1) r.second_bar_days else forever()
}

public fun forever(): u32 { 4_000_000_000 }
