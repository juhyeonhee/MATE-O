(() => {
 const field = document.getElementById('plotSummary');
 function update() {
  document.getElementById('plotSummaryCount').textContent = field.value.replace(/\s/g, '').length.toLocaleString() + '자 · 공백 제외';
  document.getElementById('printPlotSummary').textContent = field.value || '입력된 요약이 없습니다.';
 }
 field.addEventListener('input', update);
 window.addEventListener('beforeprint', update);
 update();
})();
