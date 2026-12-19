# Stale VNC Lock Files After CentOS Reboot Preventing Connection

> **Status**: 🟡 draft (compiled from public EDA1024 discussions; confirm permissions and port numbers before modifying system service configurations)
> **Source**: `eda1024.com` forum `thread-9` (Author: IC_Worker [romanized handle], 2026-10-07)

## Symptom and Root Cause

After a Linux server reboot, VNC connections fail with a log message reporting that the display is already in use. The most common root cause is `systemd` shutting down too quickly during power-off/reboot without running `vncserver -kill`, leaving the following stale files behind:

- `/tmp/.X1-lock`
- `/tmp/.X11-unix/X1`
- `~/.vnc/*.pid`

## Permanent Fix

1. **Recommended: Clean up at startup in the systemd unit**
   Edit `/etc/systemd/system/vncserver@.service` and add the following line under the `[Service]` section:
   ```ini
   ExecStartPre=/bin/sh -c 'rm -f /tmp/.X%i-lock /tmp/.X11-unix/X%i; rm -f /root/.vnc/*.pid'
   ```
   Then reload the systemd configuration:
   ```bash
   sudo systemctl daemon-reload
   ```
   *(If running as a regular EDA user, replace `/root/.vnc/*.pid` with that user's `~/.vnc/*.pid`.)*
2. **Alternative**: Add boot-time cleanup logic to `/etc/rc.d/rc.local`.

## Pitfalls and Reminders

- **Do not mix** manual `vncserver :1` launches with a `systemd`-managed service;
- When panning large layouts where latency is critical, also evaluate lower-latency remote desktop alternatives such as NoMachine.
