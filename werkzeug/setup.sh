#!/bin/sh
# Einmal pro Sitzung: Pakete und deutsche Stimme (Thorsten) holen
set -e
cd "$(dirname "$0")"
pip install --break-system-packages -q piper-tts scipy numpy playwright 2>/dev/null
mkdir -p stimme && cd stimme
[ -d vits-piper-de_DE-thorsten-high ] || { curl -sfL -o s.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-de_DE-thorsten-high.tar.bz2 && tar xjf s.tar.bz2 && rm s.tar.bz2; }
echo bereit
