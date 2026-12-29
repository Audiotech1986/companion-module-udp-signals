# UDP Signals

### Custom UDP Signal Lights for Bitfocus Companion

UDP Signals is a Bitfocus Companion feedback module that allows users to
create custom signal lights directly on Companion buttons, controlled by
incoming UDP messages.

Turn messages from external devices, applications and systems into
visual indicators on your Stream Deck.

## Features

- **Custom UDP Signal Lights** -- turn incoming UDP messages into
  visual button indicators.
- **Two-State Feedbacks** -- configure two states independently for
  each signal.
- **Custom Appearance** -- configure button text, background colour
  and text colour for both states.
- **Independent Signals** -- each Companion button maintains its own
  state.
- **Multiple Devices** -- receive messages from multiple devices and
  applications through one UDP listener.
- **Diagnostic Variables** -- monitor the last received message,
  sender IP address and sender port.
- **Automatic Network Detection** -- display the computer's available
  local IPv4 addresses in the connection configuration.
- **Ready-Made Presets** -- get started quickly with common production
  and general-purpose signals.

## Example Applications

UDP Signals can be used in theatre, broadcast, live events, studios, AV
installations and automation systems.

Signal Active message Inactive message

---

On Air `ON_AIR` `OFF_AIR`
Recording `REC_ON` `REC_OFF`
Stage Manager Ready `LED1_ON` `LED1_OFF`
Sound Ready `LED2_ON` `LED2_OFF`
General Purpose `ON` `OFF`

These are examples and can be changed to match the messages sent by your
own equipment.

## How It Works

1.  Add UDP Signals as a connection in Bitfocus Companion.
2.  Configure the UDP listening port.
3.  Add a UDP Signal two-state feedback to a Companion button, or select
    a ready-made preset.
4.  Configure the incoming UDP message for each state.
5.  Set the button text and colours for both states.
6.  Send UDP messages from your external device or application.

When a matching message arrives, the corresponding Companion button
updates automatically and retains its state until another matching
message is received.

## Diagnostic Variables

UDP Signals provides the following Companion variables:

Variable Description

---

`last_udp_message` Most recently received UDP message
`last_udp_sender_ip` IP address of the message sender
`last_udp_sender_port` UDP source port of the message sender

## Installation

UDP Signals is designed for Bitfocus Companion.

Installation instructions and release packages will be provided with the
published release.

## Development

Developed using the official Bitfocus Companion TypeScript module
template.

## Developer

Matt Stephens\
matt@msaudiovisual.co.uk

## Licence

MIT
