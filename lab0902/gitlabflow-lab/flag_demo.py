import os

if os.getenv("ENABLE_POWER") == "1":
    print(f"Power enabled: 2 ** 3 = {2 ** 3}")
else:
    print("Power disabled")
