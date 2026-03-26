"""生成简单的 TabBar PNG 图标（40x40 像素）"""
import base64, struct, zlib, os

def make_png(width, height, pixels_rgba):
    """生成最小 PNG 文件"""
    def chunk(name, data):
        c = struct.pack('>I', len(data)) + name + data
        return c + struct.pack('>I', zlib.crc32(name + data) & 0xffffffff)

    ihdr = struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0)
    # 构建图像数据（RGB，无 alpha）
    raw = b''
    for y in range(height):
        raw += b'\x00'  # filter type
        for x in range(width):
            r, g, b, a = pixels_rgba[y * width + x]
            raw += bytes([r, g, b])

    idat = zlib.compress(raw)
    png = b'\x89PNG\r\n\x1a\n'
    png += chunk(b'IHDR', ihdr)
    png += chunk(b'IDAT', idat)
    png += chunk(b'IEND', b'')
    return png

def draw_icon(size, color, shape):
    """绘制简单图标"""
    pixels = []
    cx, cy = size // 2, size // 2
    r, g, b = color
    for y in range(size):
        for x in range(size):
            dx, dy = x - cx, y - cy
            dist = (dx*dx + dy*dy) ** 0.5
            if shape == 'circle' and dist < size * 0.35:
                pixels.append((r, g, b, 255))
            elif shape == 'square' and abs(dx) < size*0.3 and abs(dy) < size*0.3:
                pixels.append((r, g, b, 255))
            elif shape == 'diamond' and abs(dx) + abs(dy) < size*0.35:
                pixels.append((r, g, b, 255))
            elif shape == 'star':
                # 简单五角星近似
                import math
                angle = math.atan2(dy, dx)
                r2 = dist
                # 五角星：外径 0.38，内径 0.18
                outer = size * 0.38
                inner = size * 0.18
                n = 5
                sector = math.pi * 2 / n
                a = (angle + math.pi/2) % (math.pi * 2)
                s = a % sector
                if s < sector / 2:
                    threshold = outer - (outer - inner) * (s / (sector / 2))
                else:
                    threshold = inner + (outer - inner) * ((s - sector/2) / (sector/2))
                if r2 < threshold:
                    pixels.append((r, g, b, 255))
                else:
                    pixels.append((243, 240, 230, 255))
            else:
                pixels.append((243, 240, 230, 255))  # 背景色
    return pixels

out_dir = r"C:\Users\iMac\.qclaw\workspace\pinyin-miniapp\images"
os.makedirs(out_dir, exist_ok=True)

icons = [
    ('shengmu',   (160, 60, 50),  'circle'),
    ('yunmu',     (44, 95, 138),  'diamond'),
    ('zhengti',   (45, 106, 79),  'square'),
    ('shengdiao', (180, 120, 40), 'star'),
]

for name, color, shape in icons:
    # 普通图标（灰色）
    gray = (140, 130, 110)
    pix_gray = draw_icon(40, gray, shape)
    png_gray = make_png(40, 40, pix_gray)
    with open(os.path.join(out_dir, f'{name}.png'), 'wb') as f:
        f.write(png_gray)

    # 激活图标（彩色）
    pix_color = draw_icon(40, color, shape)
    png_color = make_png(40, 40, pix_color)
    with open(os.path.join(out_dir, f'{name}_active.png'), 'wb') as f:
        f.write(png_color)

print("图标生成完成")
