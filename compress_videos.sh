#!/bin/bash

# ============================================
# Скрипт для сжатия всех видео
# ============================================

# Папка с видео
VIDEO_DIR="$(dirname "$0")/videos"
OUTPUT_DIR="$(dirname "$0")/videos_compressed"

# Создаём папку для сжатых видео
mkdir -p "$OUTPUT_DIR"

echo "🎬 Начинаю сжатие видео..."
echo "📁 Исходная папка: $VIDEO_DIR"
echo "📁 Результат: $OUTPUT_DIR"
echo ""

# Счётчик
count=0
total=$(find "$VIDEO_DIR" -maxdepth 1 -name "*.mp4" | wc -l | tr -d ' ')

# Сжимаем каждое видео
for video in "$VIDEO_DIR"/*.mp4; do
    if [ -f "$video" ]; then
        filename=$(basename "$video")
        count=$((count + 1))
        
        echo "[$count/$total] Сжимаю: $filename"
        
        # Получаем размер до
        size_before=$(du -h "$video" | cut -f1)
        
        # Сжимаем
        ffmpeg -i "$video" \
            -vf "scale=1280:720" \
            -crf 28 \
            -preset fast \
            -c:a aac \
            -b:a 128k \
            -y \
            -loglevel warning \
            "$OUTPUT_DIR/$filename"
        
        # Получаем размер после
        size_after=$(du -h "$OUTPUT_DIR/$filename" | cut -f1)
        
        echo "   ✅ Готово: $size_before → $size_after"
        echo ""
    fi
done

echo "============================================"
echo "🎉 Сжатие завершено!"
echo ""
echo "Сжатые видео находятся в: $OUTPUT_DIR"
echo ""
echo "Чтобы заменить оригиналы, выполни:"
echo "  cp $OUTPUT_DIR/*.mp4 $VIDEO_DIR/"
echo ""
echo "Или если хочешь сохранить оригиналы:"
echo "  mv $VIDEO_DIR $VIDEO_DIR_backup"
echo "  mv $OUTPUT_DIR $VIDEO_DIR"
echo "============================================"
