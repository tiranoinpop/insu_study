// 다크 모드 : <html data-theme="dark|light"> 를 정하고, 오른쪽 위에 🌙/☀️ 버튼을 붙인다.
// 처음에는 기기 설정(prefers-color-scheme)을 따르고, 버튼을 누르면 그 선택을 localStorage 에 기억한다.
// 화면이 하얗게 번쩍이지 않도록 <head> 안에서 defer 없이 불러온다. 색은 css/theme.css 에 있다.
(function () {
    var KEY = 'theme';
    var root = document.documentElement;
    var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function saved() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }
    function save(t) {
        try { localStorage.setItem(KEY, t); } catch (e) {}
    }
    function system() {
        return media && media.matches ? 'dark' : 'light';
    }
    function apply(t) {
        root.setAttribute('data-theme', t);
        var btn = document.getElementById('themeToggle');
        if (btn) {
            btn.textContent = t === 'dark' ? '☀️' : '🌙';
            btn.title = t === 'dark' ? '밝은 화면으로' : '어두운 화면으로';
            btn.setAttribute('aria-label', btn.title);
        }
    }

    apply(saved() || system());

    // 직접 고른 적이 없으면 기기 설정이 바뀔 때 따라간다
    if (media) {
        var follow = function () { if (!saved()) apply(system()); };
        if (media.addEventListener) media.addEventListener('change', follow);
        else if (media.addListener) media.addListener(follow);
    }

    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.createElement('button');
        btn.id = 'themeToggle';
        btn.type = 'button';
        btn.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            save(next);
            apply(next);
        });
        document.body.appendChild(btn);
        apply(root.getAttribute('data-theme'));
    });
})();
