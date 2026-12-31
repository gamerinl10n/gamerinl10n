# 우기의 하루 1화 · 21판 검수

[전체 보기](preview.png) · [게시 파일](../21-release/) · [검사 코드](verify.mjs)

기준은 b88335cb8f032d78c6bd7090cd543ba32bc4b178의 20-final이다. 05는 바이트 동일. 나머지는 갈색에 인접한 경계의 색 전이를 정돈했다. 09 오른눈은 기존 흰 영역 안에 시선 방향을 따라 동공 일부를 보완했다. 10 위눈의 금색 복원 및 아래 오른쪽 수염 한 줄 삭제, 11 아래와 15 양눈 금색 보완, 12·13 눈 주위 색 정리. 02·16 반사광 유지. 10장 생성 실험은 입선과 식자가 달라져 rejected에 분리했다.

비교 이미지는 왼쪽 기존, 오른쪽 보정 후 200% 부분 확대. 변경 수는 RGB 중 하나 이상이 달라진 픽셀 수다.

|장|변경 수|입력 Git blob|게시 Git blob|
|---|---:|---|---|
|[1](pairs/01.png)|9948|288f7f10d640e5c2850acdb4b49cc4ae51848886|e9c21ecce238dde1f35faf5b4ef266f8b2db2bae|
|[2](pairs/02.png)|11226|3f29f69acc787aa2e37426133d50be833a90ed1a|1d818e2c2a98d5e7fb789b4549538d40226510a1|
|[3](pairs/03.png)|1058|e32b1b62e6b70e70a0e42c0fc01d56eb760c672a|508b243ef39265c5f576aeb9aa1aec2ad2802b30|
|[4](pairs/04.png)|17315|918763a32a946bed9c3e5bc61ab68aa9751e4fb8|2d00af0872eee067035f612909c7311719c06095|
|[5](pairs/05.png)|0|6afba7648e9ca7a2fc9a544ba89fb92926ee87bf|6afba7648e9ca7a2fc9a544ba89fb92926ee87bf|
|[6](pairs/06.png)|11991|341ea08bcf4550bf9fa343c503605c65f7810a83|088c4cb9ed9d03946cde8d3cbf4c23b25e08e363|
|[7](pairs/07.png)|11285|37f758b87f704ce8fd18ab787b6f9de0b392f703|bc05af7bb6a62060171d778411d17a13b1b8291f|
|[8](pairs/08.png)|3956|466ff105b80a0880d27cf70c1b8f40ee4d87d2f7|b381f0aa267cb0ac9b9199802297af24a5b305e5|
|[9](pairs/09.png)|8240|20599bf7453d5e019a497a15b566243b5b7baaf4|c92dcd5cc6cb02bec7e24ef5797b3194e7d7b33b|
|[10](pairs/10.png)|11485|8da78c6d5613126290d38ee046663e0356e7e4f8|5113506d8a0c4380d1765e95adb24c8db67b1b60|
|[11](pairs/11.png)|16596|24e650bd8b8858ab1c6d3d97f331a8eb40c1ad5b|1607646b76b95568e136c3ea2b632fcaeabe07ab|
|[12](pairs/12.png)|9337|fa6d9547769080eda75fd0b8d24d2ae2408b4e92|bf995446b7724697a6232a60a143779b9fbcb711|
|[13](pairs/13.png)|10169|ca909e0f1ded573065f66c5e0faacb306e2e73c5|d0879a28eb0ee102955c11bc4a96283c93c8e648|
|[14](pairs/14.png)|6457|1c28a037c0437c157c5511cb07af40310fe88d2b|5867d9477a3640b36410bfc07c26e5ced75c6d50|
|[15](pairs/15.png)|8606|b2e03a4ebd29fedd8df6b801d79f7cadc3248410|2f062fbe8ee77d7454168287900bd715680938f8|
|[16](pairs/16.png)|11684|d654d140d0631baaadace5bbee8fcddeceed89e7|004aabc536bdf2a1060d3047ad2905fb302af2a7|

이 폴더에서 `node verify.mjs`로 다시 검사할 수 있다. 이번 검사는 JS 런타임에서 PNG를 다시 읽어 16장 크기, 중복, 변경 범위, 원래 R<37인 선 픽셀 보존, 보정 결과 재현, 일부 눈 금색과 수염 단면, ZIP 구성과 CRC 및 바이트 일치를 확인했다. 이전 10·11과 10장 입 주변 1픽셀 변조를 거부했다. Node 파일 입출력은 별도 실행하지 않았다.

기존 래스터를 활용한 보정이다. 고해상도 재작화나 모든 미세 결함의 자동 판별은 아니다. 새 회차에는 원본 목록, 장면별 좌표 및 예외를 다시 정하고 육안 검수해야 한다.
