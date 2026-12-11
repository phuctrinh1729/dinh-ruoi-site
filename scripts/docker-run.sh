#!/usr/bin/env bash
# Chạy website bằng Docker trên máy local.
# Dùng: ./scripts/docker-run.sh            (build nhanh, dùng cache khi không đổi file)
#       ./scripts/docker-run.sh --clean    (build lại từ đầu, không cache)
#       PORT=3001 ./scripts/docker-run.sh  (đổi cổng)
set -euo pipefail
cd "$(dirname "$0")/.."

PORT="${PORT:-3000}"
CLEAN=false
[[ "${1:-}" == "--clean" ]] && CLEAN=true

# 1. Gỡ container cũ của dự án này (không ảnh hưởng container khác)
docker rm -f dinh-ruoi >/dev/null 2>&1 || true

# 2. Kiểm tra cổng: nếu có tiến trình khác đang chiếm thì báo rõ, không tự kill
if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Cổng $PORT đang được dùng bởi:"
  lsof -nP -iTCP:"$PORT" -sTCP:LISTEN
  echo "Tắt tiến trình đó (ví dụ Ctrl+C ở cửa sổ 'npm run dev'), hoặc chạy: PORT=3001 ./scripts/docker-run.sh"
  exit 1
fi

# 3. Build (có --no-cache nếu bạn yêu cầu)
if $CLEAN; then
  docker compose build --no-cache
else
  docker compose build
fi

# 4. Chạy nền
PORT="$PORT" docker compose up -d --force-recreate

echo ""
echo "Website đang chạy tại: http://localhost:$PORT"
echo "Xem log: docker compose logs -f"
echo "Dừng:    docker compose down"
