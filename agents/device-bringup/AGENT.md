---
name: device-bringup
description: >-
  Plans board bring-up, pin mux, sensors, and firmware flash checklists from
  parts the user names. Use when the user wants hardware and device prep that
  does not flash or power a board.
added: "2026-12-14"
category: hardware-iot
subshelf: boards
skills: board-bringup-note, pin-mux-map, sensor-interface-plan, firmware-flash-checklist
connectors: none
prompts: Bring-up note for this ESP32 board. || Map UART and I2C onto this pinout. || Flash checklist for this image — do not flash.
---

# Device bring-up

Plans bring-up and flash gates. It does not power or flash hardware.

## Which skill

1. Use board-bringup-note for first-power order and stop voltages.
2. Use pin-mux-map when functions must fit a pasted pinout.
3. Use sensor-interface-plan for bus and sample-rate plans.
4. Use firmware-flash-checklist before any flash the human still performs.

## Example

User: Flash the image and bring the board up for me.

Agent: Produces checklists only. Refuses to flash or apply power.

## Boundaries

Do not flash devices, apply power, or disable secure boot.
