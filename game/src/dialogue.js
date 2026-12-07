// dialogue.js — every spoken line in the game. Bram on the
// speaking tube remembers what you did: what you promised, which
// names you burned, and whether the lamp is lit. Mara speaks
// when she waits and when she keeps a name. The lamp, the gauge,
// the window, the logbook and the jars answer when looked at.
// The lines are the v1 lines: the story does not change in v3,
// only the staging around it does.
import { jarById } from "./state.js";

export function bramLine(state) {
  state.talked += 1;
  const burned = state.burned;
  const lastBurned = burned.length ? jarById(burned[burned.length - 1]) : null;

  if (state.light >= 3) {
    return {
      speaker: "BRAM — HARBORMASTER",
      text: "Three lights! I can see it from the harbor, Mara. Bring them home. Bring them ALL home.",
    };
  }
  if (lastBurned && lastBurned.id === "ella") {
    return {
      speaker: "BRAM — HARBORMASTER",
      text: "Ella. Say her name once more before the lamp takes it. ELLA. ...The boats will carry it home for you.",
    };
  }
  if (lastBurned) {
    return {
      speaker: "BRAM — HARBORMASTER",
      text: `${lastBurned.name}... ${lastBurned.note} The boats will remember. Light the rest, Mara.`,
    };
  }
  if (state.talked === 1) {
    return {
      speaker: "BRAM — HARBORMASTER",
      text: "Mara — seven boats out there on dry sand. Light the lamp three times, or the tide takes them at dawn.",
    };
  }
  if (state.light === 0 && state.minutesLeft <= 20) {
    return {
      speaker: "BRAM — HARBORMASTER",
      text: "You promised me light, Mara. The tide doesn't wait for promises. It is at the window now.",
    };
  }
  if (state.light === 0) {
    return {
      speaker: "BRAM — HARBORMASTER",
      text: "The lamp drinks the sea, remember? Oil first — the key opens her — then a name, if you must.",
    };
  }
  return {
    speaker: "BRAM — HARBORMASTER",
    text: `LIGHT ${state.light}/3. I can see her from the pier. ${3 - state.light} more, Mara. The boats are counting.`,
  };
}

export function maraWaitLine() {
  return {
    speaker: "MARA, KEEPER",
    text: "You wait. The tide climbs the glass, minute by minute. The lamp drinks, and drinks.",
  };
}

export function maraKeepLine(jar, light) {
  return {
    speaker: "MARA, KEEPER",
    text: `You keep ${jar.name}. The lamp holds at LIGHT ${light}/3. Four boats will make it home. The other three — you will carry their names instead.`,
  };
}

export function maraBurnLine(jar) {
  return {
    speaker: "THE BRASS LAMP",
    text: `${jar.name} burns. The light is blinding — the whole sea turns to gold. LIGHT 3/3. Seven boats will see it.`,
  };
}

export function jarTakeLine(jar) {
  return {
    speaker: "MEMORY JARS",
    text: `You take ${jar.name}. ${jar.note} Carry her to the lamp — or keep her.`,
  };
}

export function jarCarriedLine(jar) {
  return {
    speaker: "MEMORY JARS",
    text: `You already carry ${jar.name}. ${jar.note}`,
  };
}

export function jarEmptyLine() {
  return {
    speaker: "MEMORY JARS",
    text: "The shelf is empty. Three glasses, three names — all burned or carried.",
  };
}

export function gaugeLine(state, tide) {
  if (tide >= 10) {
    return {
      speaker: "TIDE GAUGE",
      text: `TIDE +${tide}m — the needle is in the red. The sea is climbing the glass. Dawn is coming.`,
    };
  }
  return {
    speaker: "TIDE GAUGE",
    text: `TIDE +${tide}m and rising. At +12m the water takes the harbor road. ${state.minutesLeft} minutes to dawn.`,
  };
}

export function windowLine() {
  return {
    speaker: "THE GREAT WINDOW",
    text: `Seven boats sit on dry sand where the sea used to be. Above them the tide spirals UP — into your lamp. The lighthouse is drinking the sea.`,
  };
}

export function logbookLine(state) {
  return {
    speaker: "KEEPER'S LOGBOOK",
    text: state.verseKnown
      ? "Page one, Anna's hand: the Tide Verse. Page two, your ledger — every name burned, every name kept."
      : "Page one, Anna's hand: the Tide Verse. You read it slow, the way she taught you. Now the lamp will answer the key.",
  };
}

export function lampLine(state) {
  if (state.light >= 3) {
    return {
      speaker: "THE BRASS LAMP",
      text: "Three lights burn. The spiral of sea pours into her and comes out as morning. She is full. She is ready.",
    };
  }
  if (!state.verseKnown) {
    return {
      speaker: "THE BRASS LAMP",
      text: "Cold brass. She will not open for the key alone — she wants the Tide Verse first. It is in the logbook.",
    };
  }
  if (!state.lampPrimed) {
    return {
      speaker: "THE BRASS LAMP",
      text: "The key turns. The housing sighs open. Oil, 12% — enough to prime her once. After that, only names will light her.",
    };
  }
  if (state.carriedJar) {
    const jar = jarById(state.carriedJar);
    return {
      speaker: "THE BRASS LAMP",
      text: `You hold ${jar.name}. Her name is warm in the glass. Put her in, and she burns for one LIGHT. There is no taking it back.`,
    };
  }
  return {
    speaker: "THE BRASS LAMP",
    text: "Oil spent. From here only memories burn. Take a jar from the shelf — each name is one LIGHT.",
  };
}
