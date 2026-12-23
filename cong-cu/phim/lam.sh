#!/bin/bash
# Dựng trọn một phim: bash lam.sh <mã phim…>   → ra/<mã>.mp4
cd "$(dirname "$0")"; mkdir -p ra; L=${LEMO:-/home/user/lemomo-ai/lemo-opuscar}
for m in "$@"; do
  node ev.mjs $m && ${PY:-/home/user/ngoai/venv/bin/python} nhac.py $m >/dev/null || { echo "$m HỎNG"; continue; }
  (cd $L && node core/render/video.mjs "$OLDPWD" --fps 24 --workers 3 --q "ma=$m" --out /tmp/hinh-$m.mp4 >/tmp/hinh-$m.log 2>&1) || { echo "$m hỏng hình"; tail -3 /tmp/hinh-$m.log; continue; }
  ffmpeg -y -loglevel error -i /tmp/hinh-$m.mp4 -i du-lieu/$m/mix.wav -vf scale=1280:-2:flags=lanczos -c:v libx264 -crf 28 -preset slow -g 96 -pix_fmt yuv420p -c:a aac -ac 1 -b:a 96k -af loudnorm=I=-16:TP=-3,alimiter=limit=.7:level=false -ar 48000 -shortest -movflags +faststart ra/$m.mp4
  echo "$m xong $(ffprobe -v error -show_entries format=duration,size -of csv=p=0 ra/$m.mp4)"
done
