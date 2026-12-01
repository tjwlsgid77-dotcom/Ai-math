// 구글 앱스 스크립트용: 이 파일과 index.html 두 개만 있으면 돼요.
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('사고력이 핵심이다 · AI 수학수업 나눔')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
