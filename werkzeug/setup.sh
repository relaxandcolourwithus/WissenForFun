#!/bin/sh
# Einmal pro Sitzung: Pakete und Stimmen (Supertonic 3) holen
set -e
cd "$(dirname "$0")"
pip install --break-system-packages -q sherpa-onnx scipy numpy playwright 2>/dev/null
mkdir -p stimme && cd stimme
N=sherpa-onnx-supertonic-3-tts-int8-2026-05-11
[ -d $N ] || { curl -sfL -o s.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$N.tar.bz2 && tar xjf s.tar.bz2 && rm s.tar.bz2; }
echo bereit
