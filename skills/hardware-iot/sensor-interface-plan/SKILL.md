---
name: sensor-interface-plan
description: >-
  Plans sensor wiring and sampling from interfaces the user names. Use when the
  user asks how to connect and sample a sensor.
license: Apache-2.0
metadata:
  category: hardware-iot
  subshelf: sensors
  tags: sensor, interface, plan, hardware-iot
  added: "2026-12-14"
  featured: false
  author: Brandon
  authorUrl: https://github.com/brandononchain
  authorKind: person
---

# Sensor interface plan

Plans sensor wiring and sampling from interfaces the user names.

## Steps

1. List sensors and buses (I2C, SPI, ADC) they named.
2. Note addresses or chip-selects only when supplied.
3. Set sample rates only as they requested.
4. Flag missing pull-ups or voltage domains as gaps.
5. End with plan ready or gaps.

6. Validate the result against the facts the user supplied. Label gaps instead of inventing them.

## Example

User: BME280 on I2C address 0x76, 3V3, want 1 Hz samples. Pull-ups unknown.

Agent: BME280 I2C 0x76 @ 3V3, 1 Hz. Pull-ups unknown — gap. Plan otherwise ready.

## Boundaries

Do not talk to hardware or invent a calibration constant.
