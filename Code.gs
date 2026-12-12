function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('SI-NILAI & LJK ASAS Terpadu - SMP Negeri 1 Gondang')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}