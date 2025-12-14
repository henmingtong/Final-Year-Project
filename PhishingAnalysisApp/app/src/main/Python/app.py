from flask import Flask, render_template, render_template_string, request, redirect, url_for, flash, session, jsonify
import time
import hashlib
import sqlite3
import random
import os
from werkzeug.security import generate_password_hash  # 

typing_sentences = [
    "Efficiency is the key to success.",
    "Artificial intelligence is shaping the future.",
    "Cybersecurity protects users from online threats.",
    "Attention to detail improves work quality.",
    "Flask makes backend development easier."
]

# -----------------------------
# Boss Messages (Email / SMS Simulation)
# -----------------------------
boss_messages = [
    {
        "type": "email",
        "subject": "Urgent: Update Your Account",
        "body": "Dear employee, please verify your account immediately by clicking this link: <a href='http://fake-secure-login.com'>http://fake-secure-login.com</a>",
        "is_phishing": True
    },
    {
        "type": "sms",
        "subject": "Salary Adjustment",
        "body": "Your salary update is pending. Confirm here: <a href='http://salary-update.fake'>http://salary-update.fake</a>",
        "is_phishing": True
    },
    {
        "type": "email",
        "subject": "Meeting Reminder",
        "body": "Reminder: Project review meeting at 3 PM. Please prepare the progress report.",
        "is_phishing": False
    },
    {
        "type": "sms",
        "subject": "System Alert",
        "body": "IT Department: Your system password will expire soon. Update now: <a href='http://secure-update.fake'>http://secure-update.fake</a>",
        "is_phishing": True
    },
    {
        "type": "email",
        "subject": "Company Event",
        "body": "You are invited to the company annual dinner this Friday. No action required.",
        "is_phishing": False
    }
]


# 初始化 Flask 应用
app = Flask(__name__)
app.secret_key = 'your_secret_key'

# 数据库路径（适配打包环境）
DB_PATH = os.path.join(app.root_path,  'FYP.db')
os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

# 防缓存，让 HTML 每次都带时间戳
@app.after_request
def add_header(response):
    response.headers['Cache-Control'] = 'no-store, no-cache, must-revalidate, max-age=0'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response


# 初始化数据库
def init_db():
    if not os.path.exists(DB_PATH):
        conn = sqlite3.connect(DB_PATH)
        c = conn.cursor()
        c.execute('''
            CREATE TABLE user (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                email TEXT UNIQUE
            )
        ''')
        conn.commit()
        conn.close()

init_db()

# 数据库连接
def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

@app.route('/logout')
def logout():
    session.pop('username', None)
    flash('You have been logged out.', 'info')
    return redirect(url_for('login_page'))

# 登录页面
@app.route('/login', methods=['GET'])
def login_page():
    return render_template('index.html')

# 处理登录请求
@app.route('/login', methods=['POST'])
def login():
    username = request.form['username']
    password = request.form['password']
    hashed_password = hashlib.sha256(password.encode()).hexdigest()

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM user WHERE username = ? AND password_hash = ?", (username, hashed_password))
    user = cursor.fetchone()
    conn.close()

    if user:
        session['username'] = user['username']
        flash('Login successful!', 'success')
        return redirect(url_for('dashboard'))
    else:
        flash('Incorrect username or password.', 'danger')
        return redirect(url_for('start_page'))

# 登录后的页面
@app.route('/dashboard')
def dashboard():
    if 'username' in session:
        return render_template('dashboard.html', username=session['username'])
    else:
        flash('Please log in first.', 'warning')
        return redirect(url_for('login_page'))

# 注册

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        username = request.form['username']
        email = request.form['email']
        password = generate_password_hash(request.form['password'])

        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute('INSERT INTO user (username, email, password_hash) VALUES (?, ?, ?)',
                           (username, email, password))
            conn.commit()
            conn.close()
            return redirect('/login')
        except sqlite3.IntegrityError:
            flash('Email already registered. Try another.', 'error')
            return redirect('/register')

    return render_template('register.html')


# 模拟功能
@app.route('/start')
def start_page():
    return render_template('start.html')

@app.route('/simulate')
def simulate_page():
    return render_template('simulate.html', timestamp=int(time.time()))

@app.route('/filegame')
def file_page():
    return render_template('file_sorting_game.html', timestamp=int(time.time()))

@app.route("/main_task")
def main_task():
    return render_template("main_task.html")
    
@app.route("/fakeweb")
def fakeweb():
    return render_template("fakeweb.html")


@app.route("/smishing")
def smishing():
    return render_template("smishing.html")

@app.route("/legitaction")
def legitaction():
    return render_template("legitaction.html")


#case2_delivery
@app.route("/case2_delivery")
def case2_delivery():
    return render_template("case2_delivery.html")





#钓鱼邮件制作
@app.route("/phishingemail")
def phishingemail():
    return render_template("phishing_email.html")

@app.route("/case3_prize")
def case3_prize():
    return render_template("case3_prize.html")






#otp骗局制作
@app.route("/otplogin")
def otplogin():
    return render_template("otplogin.html")

@app.route("/get_otp", methods=["GET", "POST"])
def get_otp():
    # 模拟生成OTP
    otp = random.randint(100000, 999999)
    session["otp"] = otp
    return render_template("attacker.html", otp=otp)

@app.route("/submit_choice", methods=["POST"])
def submit_choice():
    choice = request.form.get("choice")
    otp = session.get("otp")

    if choice == "give":
        # 用户被骗
        return render_template("result.html", success=False, otp=otp)
    else:
        # 用户识破攻击
        return render_template("result.html", success=True, otp=otp)







# Log typing result
@app.route('/log_typing', methods=['POST'])
def log_typing():
    data = request.json
    print(f"[LOG] Typing result: {data}")  # Save to DB in the future
    return jsonify({"status": "success"})



# 数据库测试
@app.route('/testdb')
def test_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT id, username, email FROM user")
    users = cursor.fetchall()
    conn.close()
    
    html = '''
    <h2>Users from Database</h2>
    <table border="1">
        <tr><th>ID</th><th>Username</th><th>Email</th></tr>
        {% for user in users %}
        <tr>
            <td>{{ user[0] }}</td>
            <td>{{ user[1] }}</td>
            <td>{{ user[2] }}</td>
        </tr>
        {% endfor %}
    </table>
    '''
    return render_template_string(html, users=users)

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000, debug=True)
