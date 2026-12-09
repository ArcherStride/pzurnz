# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import os
import sys

pid = os.fork()
if pid == 0:
    os._exit(0)
os.waitpid(pid, 0)
sys.exit(0)
