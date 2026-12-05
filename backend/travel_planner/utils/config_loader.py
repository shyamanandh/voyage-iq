import os
import yaml

_DEFAULT_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "config", "config.yaml")


def load_config(path: str = _DEFAULT_PATH):
    """Read config.yaml and return dictionary (independent of the working directory)."""
    with open(path, "r", encoding="utf-8") as f:
        return yaml.safe_load(f)
