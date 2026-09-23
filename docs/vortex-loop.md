# Fundo animado de vórtices

- Referência preservada: `assets/video/hero-motion.mp4`.
- Animação para web: `assets/video/hero-vortex-loop.mp4`.
- Imagem de fallback: `assets/images/hero-vortex-poster.webp`.
- Exportação: 1280 × 720, 30 fps, 18 segundos, H.264/YUV420p, sem áudio.

O render usa as texturas e cores de um quadro do vídeo original. Dois campos de
coordenadas locais fazem as texturas girarem em torno dos centros escuros. A
geometria assimétrica do disco esquerdo, o formato elíptico do direito e o fundo
externo são preservados com máscaras suaves.

A rotação, o cisalhamento e a pequena deformação radial são periódicos. O gerador
compara os quadros calculados em 0 e 18 segundos antes de exportar. O último quadro
gravado é o de 17,9667 segundos, evitando repetir um quadro na junção do loop.

Para regenerar, instale `numpy`, `opencv-python-headless` e `imageio-ffmpeg` em um
ambiente Python e execute `python scripts/render-vortex.py`. Essas ferramentas são
usadas apenas na exportação; o site reproduz o MP4 com o elemento HTML `video`.

O fundo aparece na abertura e no contato, reproduz automaticamente sem áudio e
pausa fora da área visível. A reprodução não exige um botão. Se o navegador
bloquear o início automático, a primeira interação com a página tenta novamente;
a imagem de fallback permanece disponível enquanto o vídeo não reproduz.
