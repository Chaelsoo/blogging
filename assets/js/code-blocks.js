document.addEventListener('DOMContentLoaded', function() {
document.querySelectorAll('.highlight').forEach(function(block) {
  var code = block.querySelector('code');
  var lang = (code && code.getAttribute('data-lang')) || '';

  var wrapper = document.createElement('div');
  wrapper.className = 'code-block';

  var header = document.createElement('div');
  header.className = 'code-block-header';

  var dots = document.createElement('span');
  dots.className = 'code-block-dots';
  dots.innerHTML = '<span class="dot dot-red"></span><span class="dot dot-yellow"></span><span class="dot dot-green"></span>';

  var copyBtn = document.createElement('button');
  copyBtn.className = 'code-block-copy';
  copyBtn.textContent = 'copy';
  copyBtn.addEventListener('click', function() {
    var text = code ? code.innerText : '';
    navigator.clipboard.writeText(text).then(function() {
      copyBtn.textContent = 'copied!';
      copyBtn.classList.add('copied');
      setTimeout(function() {
        copyBtn.textContent = 'copy';
        copyBtn.classList.remove('copied');
      }, 2000);
    });
  });

  header.appendChild(dots);
  header.appendChild(copyBtn);
  wrapper.appendChild(header);

  block.parentNode.insertBefore(wrapper, block);
  wrapper.appendChild(block);
});
});

/* Shell prompts in plain-text blocks: colour the prompt, dim the output. */
document.addEventListener('DOMContentLoaded', function() {
  var LOCAL  = /^(…\/\S+ \S+ ❯ )/;
  var REMOTE = /^(\*Evil-WinRM\* PS [^>]*> |PS [A-Z]:\\[^>]*> |[\w.-]+@[\w.-]+:[^\s$#]*[$#] |mysql> )/;
  document.querySelectorAll('code[data-lang="text"]').forEach(function(code) {
    var lines = code.querySelectorAll('.line > .cl');
    var hasPrompt = Array.prototype.some.call(lines, function(cl) {
      return LOCAL.test(cl.textContent) || REMOTE.test(cl.textContent);
    });
    if (!hasPrompt) return;
    var continued = false;
    lines.forEach(function(cl) {
      var text = cl.textContent;
      var m = text.match(LOCAL), kind = 'local';
      if (!m) { m = text.match(REMOTE); kind = 'remote'; }
      if (m) {
        cl.textContent = '';
        var p = document.createElement('span');
        p.className = 'prompt prompt-' + kind;
        p.textContent = m[1];
        cl.appendChild(p);
        cl.appendChild(document.createTextNode(text.slice(m[1].length)));
        cl.classList.add('cmd');
      } else if (continued) {
        cl.classList.add('cmd');
      } else if (text.trim() !== '') {
        cl.classList.add('out');
      }
      continued = (m || continued) && /\\\s*$/.test(text);
    });
  });
});
