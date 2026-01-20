const express = require('express');
const os = require('os');
const { exec } = require('child_process');
const router = express.Router();

// Get system IP configuration
router.get('/', (req, res) => {
  try {
    const networkInterfaces = os.networkInterfaces();
    const ipInfo = {};

    // Extract IPv4 and IPv6 addresses
    for (const [name, interfaces] of Object.entries(networkInterfaces)) {
      ipInfo[name] = interfaces.map(iface => ({
        family: iface.family,
        address: iface.address,
        netmask: iface.netmask,
        mac: iface.mac,
        internal: iface.internal
      }));
    }

    res.json({
      success: true,
      message: 'IP configuration retrieved successfully',
      data: ipInfo,
      hostname: os.hostname(),
      platform: os.platform(),
      arch: os.arch()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve IP configuration',
      error: error.message
    });
  }
});

// Get ipconfig command output (Windows only)
router.get('/command', (req, res) => {
  const isWindows = process.platform === 'win32';
  const command = isWindows ? 'ipconfig' : 'ifconfig';

  exec(command, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: `Failed to execute ${command}`,
        error: error.message
      });
    }

    res.json({
      success: true,
      command: command,
      platform: process.platform,
      output: stdout
    });
  });
});

// Get local network addresses
router.get('/local', (req, res) => {
  try {
    const networkInterfaces = os.networkInterfaces();
    const localAddresses = {
      ipv4: [],
      ipv6: []
    };

    for (const [name, interfaces] of Object.entries(networkInterfaces)) {
      interfaces.forEach(iface => {
        if (!iface.internal) {
          if (iface.family === 'IPv4') {
            localAddresses.ipv4.push({
              interface: name,
              address: iface.address
            });
          } else if (iface.family === 'IPv6') {
            localAddresses.ipv6.push({
              interface: name,
              address: iface.address
            });
          }
        }
      });
    }

    res.json({
      success: true,
      message: 'Local network addresses',
      data: localAddresses,
      hostname: os.hostname()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve local addresses',
      error: error.message
    });
  }
});

module.exports = router;
