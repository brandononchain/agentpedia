---
name: pin-mux-map
description: >-
  Maps requested functions onto pins from a pinout the user pastes. Use when the
  user asks whether a peripheral set fits the available pins.
license: Apache-2.0
metadata:
  category: hardware-iot
  subshelf: boards
  tags: pin, mux, map, hardware-iot
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Pin mux map

Maps requested functions onto pins from a pinout the user pastes.

## Steps

1. Copy the pinout table they pasted.
2. Assign functions they requested without double-booking pins.
3. List conflicts explicitly.
4. Do not invent alternate functions not in their table.
5. End with fits, conflict, or incomplete pinout.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: Need UART0 TX/RX and I2C0 SDA/SCL. Pinout: 1 TX0, 2 RX0, 3 SDA0, 4 SCL0, 5 GPIO.

Agent: UART0: 1/2. I2C0: 3/4. No conflict. Fits.

## Boundaries

Do not reflash pinmux or change board wiring.
