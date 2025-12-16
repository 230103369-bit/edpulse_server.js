#!/bin/bash

# ============================================
# Конвертация видео в HLS стриминг (оптимизировано)
# ============================================

VIDEO_DIR="$(dirname "$0")/videos"
HLS_DIR="$(dirname "$0")/hls"

mkdir -p "$HLS_DIR"

echo "🎬 Конвертация видео в HLS (с оптимизацией ключевых кадров)..."
echo ""

for video in "$VIDEO_DIR"/*.mp4; do
    if [ -f "$video" ]; then
        filename=$(basename "$video" .mp4)
        output_dir="$HLS_DIR/$filename"
        
        # Чистим предыдущую версию, чтобы не было конфликтов
        rm -rf "$output_dir"
        mkdir -p "$output_dir"
        
        echo "📹 Конвертирую: $filename"
        
        ffmpeg -i "$video" \
            -profile:v baseline \
            -level 3.0 \
            -start_number 0 \
            -hls_time 10 \
            -hls_list_size 0 \
            -force_key_frames "expr:gte(t,n_forced*10)" \
            -sc_threshold 0 \
            -vf "scale=1280:720" \
            -c:v libx264 \
            -pix_fmt yuv420p \
            -c:a aac \
            -b:a 128k \
            -f hls \
            -y \
            -loglevel warning \
            "$output_dir/playlist.m3u8"
        
        echo "   ✅ Готово: $output_dir/playlist.m3u8"
        echo ""
    fi
done

echo "============================================"
echo "🎉 Конвертация завершена!"
echo ""
echo "HLS файлы в: $HLS_DIR"
echo ""
echo "Структура:"
ls -la "$HLS_DIR"
echo "============================================"
