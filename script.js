const library = [
    // WEB (HTML/CSS) - 10 ta
    { cat: 'web', icon: '🌈', title: "Neon Button", code: "<button style='background:#000; color:#0f0; border:2px solid #0f0; padding:10px 20px; text-shadow:0 0 5px #0f0; cursor:pointer;'>NEON</button>" },
    { cat: 'web', icon: '🖼️', title: "Glass Card", code: "<div style='background:rgba(255,255,255,0.1); backdrop-filter:blur(10px); padding:20px; border-radius:10px; color:white; border:1px solid white;'>Glass Card</div>" },
    // PYTHON - 10 ta
    { cat: 'python', icon: '🐍', title: "Basic AI", code: "name = input('Ism?')\nprint(f'Salom {name}, men suniy intellektman!')" },
    { cat: 'python', icon: '📊', title: "Math Logic", code: "x = 25\ny = 5\nprint(f'Natija: {x * y}')" },
    // CPP/CS - 10 ta
    { cat: 'cpp', icon: '⚙️', title: "C++ Hello", code: "#include <iostream>\nint main() {\n  std::cout << 'Hello World';\n  return 0;\n}" },
    // JAVA - 10 ta
    { cat: 'java', icon: '☕', title: "Java Print", code: "System.out.println('Java is running...');" }
    // Qolgan kodlarni shu tartibda qo'shishda davom eting...
];

function init() {
    renderGrid('all');
    document.addEventListener('mousemove', e => {
        const c = document.querySelector('.cursor');
        c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px';
    });
}

function renderGrid(f) {
    const grid = document.getElementById('emoji-grid');
    grid.innerHTML = '';
    const filtered = f === 'all' ? library : library.filter(i => i.cat === f);
    filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'emoji-card';
        div.innerText = item.icon;
        div.onclick = () => {
            document.getElementById('modal-title').innerText = item.title;
            document.getElementById('modal-code').innerText = item.code;
            document.getElementById('project-modal').style.display = 'flex';
        };
        grid.appendChild(div);
    });
}

function filterBy(cat) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    renderGrid(cat);
}

function sendToSandbox() {
    const code = document.getElementById('modal-code').innerText;
    document.getElementById('code-input').value = code;
    closeModal();
    document.getElementById('sandbox').scrollIntoView({ behavior: 'smooth' });
}

function runCode() {
    const code = document.getElementById('code-input').value;
    const output = document.getElementById('output-display');
    if(code.includes('<')) {
        output.innerHTML = code;
    } else {
        output.innerHTML = `<pre style='color:#4ade80'>> Executing...\n> Output:\n${code.split('\n').join('<br>')}</pre>`;
    }
}

function closeModal() { document.getElementById('project-modal').style.display = 'none'; }
function clearSandbox() { document.getElementById('code-input').value = ''; document.getElementById('output-display').innerHTML = ''; }
window.onload = init;

